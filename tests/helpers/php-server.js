import { spawn } from "node:child_process";
import net from "node:net";

const waitForPort = (port, host, timeoutMs = 10000) =>
  new Promise((resolve, reject) => {
    const start = Date.now();

    const tryConnect = () => {
      const socket = net.connect(port, host);
      socket.once("connect", () => {
        socket.end();
        resolve();
      });
      socket.once("error", () => {
        socket.destroy();
        if (Date.now() - start >= timeoutMs) {
          reject(new Error(`Timed out waiting for ${host}:${port}`));
          return;
        }
        setTimeout(tryConnect, 150);
      });
    };

    tryConnect();
  });

export const startPhpServer = async ({ port, host = "127.0.0.1", root }) => {
  const child = spawn("php", ["-S", `${host}:${port}`, "-t", root], {
    stdio: "ignore",
    windowsHide: true
  });

  const exitPromise = new Promise((_, reject) => {
    child.once("exit", (code) => {
      reject(new Error(`PHP server exited early with code ${code ?? "unknown"}.`));
    });
  });

  await Promise.race([waitForPort(port, host, 15000), exitPromise]);

  return {
    baseUrl: `http://${host}:${port}`,
    stop: () => {
      if (!child.killed) {
        child.kill();
      }
    }
  };
};
