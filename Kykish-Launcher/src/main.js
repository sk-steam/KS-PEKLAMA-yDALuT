const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

class KykishLauncher {
    constructor() {
        this.mainWindow = null;
        this.createWindow = this.createWindow.bind(this);
        this.initialize();
    }

    initialize() {
        app.whenReady().then(this.createWindow);
        
        app.on('window-all-closed', () => {
            if (process.platform !== 'darwin') {
                app.quit();
            }
        });
    }

    createWindow() {
        this.mainWindow = new BrowserWindow({
            width: 1200,
            height: 800,
            webPreferences: {
                nodeIntegration: true,
                contextIsolation: false
            }
        });

        this.mainWindow.loadFile('index.html');
        this.setupIPCHandlers();
    }

    setupIPCHandlers() {
        ipcMain.on('launch-minecraft', async (event, version) => {
            // Implement Minecraft launch logic here
            console.log(`Launching Minecraft version: ${version}`);
        });
    }
}

new KykishLauncher();
