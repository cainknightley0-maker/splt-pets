const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("node:path");

let petWindow;

function createPetWindow() {
  const { workArea } = screen.getPrimaryDisplay();
  const width = 360;
  const height = 380;

  petWindow = new BrowserWindow({
    width,
    height,
    x: workArea.x + workArea.width - width - 24,
    y: workArea.y + workArea.height - height - 24,
    frame: false,
    transparent: true,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.cjs")
    }
  });

  petWindow.loadFile(path.join(__dirname, "index.html"));
  petWindow.once("ready-to-show", () => petWindow.show());
}

ipcMain.on("pet:quit", () => app.quit());
ipcMain.on("pet:move", (event, deltaX, deltaY) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window) return;

  const [x, y] = window.getPosition();
  window.setPosition(x + Math.round(deltaX), y + Math.round(deltaY));
});

app.whenReady().then(createPetWindow);

app.on("window-all-closed", () => app.quit());
