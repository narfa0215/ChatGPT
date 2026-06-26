const { app, BrowserWindow, session } = require('electron');

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
    app.quit();
} else {
    app.on('second-instance', async () => {
        await createWindow();
    });

    app.whenReady().then(async () => {
        await createWindow();
    });
}

async function createWindow() {

    // 设置代理
    await session.defaultSession.setProxy({
        proxyRules: 'http=127.0.0.1:10809;https=127.0.0.1:10809'
    });

    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: __dirname + '/assets/icon.ico',
        webPreferences: {
        }
    });

    await win.loadURL('https://chatgpt.com');
}
