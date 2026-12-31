const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('zet', {
  platform: process.platform,
  readText: (relativePath) => ipcRenderer.invoke('app:read-text', relativePath),
  engine: {
    go: (request) => ipcRenderer.invoke('engine:go', request),
    cancel: (id) => ipcRenderer.send('engine:cancel', id),
    review: (request) => ipcRenderer.invoke('engine:review', request),
    cancelReview: (id, lane) => ipcRenderer.send('engine:cancel-review', id, lane),
    onInfo: (listener) => {
      ipcRenderer.on('engine:info', (_event, info) => listener(info));
    },
  },
  coach: {
    explain: (request) => ipcRenderer.invoke('coach:explain', request),
    unload: () => ipcRenderer.send('coach:unload'),
  },
});
