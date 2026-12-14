import { spawn } from "node:child_process";

const PORT = 3010;
const BASE_URL = `http://localhost:${PORT}`;

// Sobe o build de produção (feito antes pelo script "test") numa porta
// própria, para não colidir com o "npm run dev" na 3000.
export default async function setup(project) {
  // O "next start" só lê os .env de produção; o banco local está no .env.development.
  process.loadEnvFile(".env.development");

  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: "inherit",
    detached: true,
  });

  await waitForServer(server);
  project.provide("baseUrl", BASE_URL);

  return () => {
    // detached cria um grupo de processos: o sinal mata o npx e o Next juntos.
    process.kill(-server.pid, "SIGTERM");
  };
}

async function waitForServer(server, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  process.kill(-server.pid, "SIGTERM");
  throw new Error(`O servidor não respondeu em ${timeoutMs / 1000}s.`);
}
