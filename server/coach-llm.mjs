import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * Local language model for the coach.
 *
 * A small instruction-tuned model (Qwen2.5 1.5B Instruct, Q4_K_M, Apache-2.0)
 * runs on this computer through node-llama-cpp (llama.cpp). Nothing is sent
 * over the network. The model only rewrites the chess facts into simple
 * sentences; the facts themselves come from the Stockfish analysis and the
 * board, so the coach never has to guess what is on the board.
 */

export const COACH_MODEL_FILE = 'qwen2.5-1.5b-instruct-q4_k_m.gguf';

/** Location of the model file in a development run or a packaged app. */
export function resolveCoachModelPath({ appRoot, resourcesPath } = {}) {
  const candidates = [
    resourcesPath ? path.join(resourcesPath, 'coach', COACH_MODEL_FILE) : null,
    appRoot ? path.join(appRoot, 'resources', 'coach', COACH_MODEL_FILE) : null,
  ].filter(Boolean);
  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isFile()) return candidate;
    } catch {
      /* try the next one */
    }
  }
  return null;
}

let modelPathUsed = null;
let enginePromise = null;
let engineError = null;
let chain = Promise.resolve();

async function loadEngine(modelPath) {
  if (enginePromise && modelPathUsed === modelPath) return enginePromise;
  modelPathUsed = modelPath;
  enginePromise = (async () => {
    // build: "never" keeps node-llama-cpp from trying to compile llama.cpp at
    // run time; if the prebuilt binary is missing we fall back to the
    // rule-based notes instead of hanging.
    const { getLlama, LlamaChatSession } = await import('node-llama-cpp');
    const llama = await getLlama({ gpu: false, build: 'never' });
    const model = await llama.loadModel({ modelPath });
    const cores = os.availableParallelism ? os.availableParallelism() : os.cpus().length;
    const context = await model.createContext({
      contextSize: 2048,
      // Keep two cores free for Stockfish and the interface: the model only
      // writes one short note at a time.
      threads: Math.max(1, Math.min(2, cores - 1)),
    });
    const session = new LlamaChatSession({
      contextSequence: context.getSequence(),
    });
    return { llama, model, context, session, system: null };
  })();
  try {
    return await enginePromise;
  } catch (error) {
    enginePromise = null;
    engineError = error instanceof Error ? error.message : String(error);
    throw error;
  }
}

async function runExplain(request) {
  const system = typeof request?.system === 'string' ? request.system.trim() : '';
  const prompt = typeof request?.prompt === 'string' ? request.prompt.trim() : '';
  if (!system || !prompt) throw new Error('The coach request is empty.');
  const modelPath = resolveCoachModelPath(request.paths ?? {});
  if (!modelPath) throw new Error('The coach model is not installed.');
  const engine = await loadEngine(modelPath);
  // Start every note from the same system prompt, so the model keeps its
  // answers short and the cached prompt prefix can be reused.
  if (engine.system !== system) {
    engine.system = system;
  }
  engine.session.setChatHistory([{ type: 'system', text: system }]);
  const maxTokens = Number.isFinite(request.maxTokens)
    ? Math.max(8, Math.min(160, Math.round(request.maxTokens)))
    : 90;
  const temperature = Number.isFinite(request.temperature)
    ? Math.max(0, Math.min(1, request.temperature))
    : 0.25;
  const text = await engine.session.prompt(prompt, {
    maxTokens,
    temperature,
    topP: 0.9,
  });
  return typeof text === 'string' ? text.trim() : '';
}

/**
 * Ask the local model for one coach note. Requests run one at a time because
 * there is a single model in memory. Resolves with the raw text.
 */
export function explainWithCoach(request) {
  const run = chain.then(() => runExplain(request));
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

/** True when the model finished loading earlier and did not fail. */
export function coachStatus() {
  return {
    loaded: Boolean(enginePromise) && engineError === null,
    error: engineError,
    modelPath: modelPathUsed,
  };
}

/** Free the model, for example when the server shuts down. */
export async function disposeCoach() {
  const pending = enginePromise;
  enginePromise = null;
  modelPathUsed = null;
  if (!pending) return;
  try {
    const engine = await pending;
    await engine.context.dispose();
    await engine.model.dispose();
    await engine.llama.dispose();
  } catch {
    /* nothing to free */
  }
}
