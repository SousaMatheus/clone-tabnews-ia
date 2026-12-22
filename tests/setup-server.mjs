import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';

function loadDevelopmentEnv() {
  const envPath = path.resolve(process.cwd(), '.env.development');
  if (!fs.existsSync(envPath)) {
    return {};
  }

  const envVars = {};
  const content = fs.readFileSync(envPath, 'utf8');

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }
    if (key) {
      envVars[key] = value;
    }
  }

  return envVars;
}

const HOST = '127.0.0.1';
const SERVER_START_TIMEOUT_MS = 30_000;
const SERVER_STOP_TIMEOUT_MS = 5_000;

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, HOST, () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : null;
      server.close((err) => {
        if (err) {
          reject(err);
        } else if (!port) {
          reject(new Error('Não foi possível obter uma porta livre.'));
        } else {
          resolve(port);
        }
      });
    });
  });
}

function hasProcessExited(childProcess) {
  return childProcess.exitCode !== null || childProcess.signalCode !== null;
}

async function waitForServer(url, childProcess, stderrLines) {
  const deadline = Date.now() + SERVER_START_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (hasProcessExited(childProcess)) {
      const reason =
        childProcess.exitCode !== null
          ? `código ${childProcess.exitCode}`
          : `sinal ${childProcess.signalCode}`;
      throw new Error(
        `Servidor Next.js encerrou inesperadamente (${reason}).\n${stderrLines.join('')}`
      );
    }

    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(2_000),
      });
      await response.body?.cancel().catch(() => {});
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `Tempo esgotado aguardando o servidor Next.js em ${url}.\n${stderrLines.join('')}`
  );
}

function stopServer(childProcess) {
  if (!childProcess || hasProcessExited(childProcess) || childProcess.killed) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      if (!hasProcessExited(childProcess)) {
        childProcess.kill('SIGKILL');
      }
    }, SERVER_STOP_TIMEOUT_MS);

    childProcess.once('exit', () => {
      clearTimeout(forceKillTimer);
      resolve();
    });

    childProcess.kill('SIGTERM');
  });
}

export async function setup({ provide }) {
  const port = await getAvailablePort();
  const baseUrl = `http://${HOST}:${port}`;
  const nextBin = path.resolve(
    process.cwd(),
    'node_modules/next/dist/bin/next'
  );

  const stderrLines = [];
  const serverProcess = spawn(
    process.execPath,
    [nextBin, 'start', '-H', HOST, '-p', String(port)],
    {
      env: {
        ...loadDevelopmentEnv(),
        ...process.env,
        NODE_ENV: 'production',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  );

  serverProcess.stderr?.on('data', (chunk) => {
    stderrLines.push(chunk.toString());
  });

  try {
    await waitForServer(baseUrl, serverProcess, stderrLines);
  } catch (error) {
    await stopServer(serverProcess);
    throw error;
  }

  provide('baseUrl', baseUrl);

  return async () => {
    await stopServer(serverProcess);
  };
}
