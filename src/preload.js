const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('browserAPI', {
  openExternal: (url) => ipcRenderer.invoke('open-external', url)
});
