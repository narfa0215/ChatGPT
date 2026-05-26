const { app, BrowserWindow, session } = require('electron');

app.whenReady().then(async () => {

    // 设置代理
    await session.defaultSession.setProxy({
        proxyRules: 'http=127.0.0.1:10809;https=127.0.0.1:10809'
    });

    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: __dirname + '/assets/icon.ico',
        webPreferences: {
            webSecurity: false  // 👈 只关闭这一项
        }
    });

    await win.loadURL('https://chatgpt.com');
});
