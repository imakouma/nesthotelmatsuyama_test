#!/usr/bin/env node
/**
 * 開発サーバーが起動しているか確認し、未起動なら next dev を起動します。
 * 使い方: npm run dev:check
 */
import { spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const PORT = Number(process.env.PORT ?? 3000);
const HOST = "127.0.0.1";

function isPortOpen(port, host) {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host });
    socket.once("connect", () => {
      socket.end();
      resolve(true);
    });
    socket.once("error", () => resolve(false));
    setTimeout(() => {
      socket.destroy();
      resolve(false);
    }, 500);
  });
}

const open = await isPortOpen(PORT, HOST);
if (open) {
  console.log(`✓ 開発サーバーは起動中です → http://localhost:${PORT}`);
  process.exit(0);
}

console.log(`開発サーバーを起動します → http://localhost:${PORT}`);
const child = spawn("npm", ["run", "dev"], {
  stdio: "inherit",
  shell: true,
  detached: process.platform !== "win32",
  cwd: rootDir,
});

if (child.pid && process.platform !== "win32") {
  child.unref();
}
