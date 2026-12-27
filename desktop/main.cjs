const { app, BrowserWindow, dialog, Menu, protocol } = require("electron");
const { randomBytes } = require("node:crypto");
const { readFile } = require("node:fs/promises");
const path = require("node:path");

const appUrl = "plm://desktop/";

protocol.registerSchemesAsPrivileged([
  { scheme: "plm", privileges: { standard: true, secure: true } },
]);

async function start() {
  app.setAppUserModelId("io.github.alanbobljc.smartplm");
  Menu.setApplicationMenu(null);

  const html = await readFile(path.join(app.getAppPath(), "智造产品协同云枢.html"), "utf8");

  protocol.handle("plm", ({ url }) => {
    if (url !== appUrl) return new Response(null, { status: 404 });

    const nonce = randomBytes(16).toString("base64");
    // Authorize the bundled script while keeping the source usable as a standalone HTML file.
    return new Response(html.replace("<script>", `<script nonce="${nonce}">`), {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      },
    });
  });

  const window = new BrowserWindow({
    width: 1240,
    height: 820,
    minWidth: 760,
    minHeight: 540,
    backgroundColor: "#f4f6f9",
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  window.webContents.on("will-navigate", event => event.preventDefault());
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.once("ready-to-show", () => window.show());

  app.on("second-instance", () => {
    if (window.isMinimized()) window.restore();
    window.focus();
  });

  await window.loadURL(appUrl);
}

if (app.requestSingleInstanceLock()) {
  app.on("window-all-closed", () => app.quit());
  app.whenReady().then(start).catch(error => {
    dialog.showErrorBox("智造产品协同云枢启动失败", error.message);
    app.quit();
  });
} else {
  app.quit();
}
