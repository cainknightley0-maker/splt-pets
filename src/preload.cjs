const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("petApp", {
  quit: () => ipcRenderer.send("pet:quit"),
  moveBy: (deltaX, deltaY) => ipcRenderer.send("pet:move", deltaX, deltaY)
});
