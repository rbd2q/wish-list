import { once } from 'node:events';
import { createConnection } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';

const API_PORT = 8000;
const API_HOST = '127.0.0.1';
const STARTUP_TIMEOUT_MS = 25_000;
const CHECK_INTERVAL_MS = 250;

const isApiListening = async () => {
  const socket = createConnection({ port: API_PORT, host: API_HOST });

  try {
    await once(socket, 'connect', { signal: AbortSignal.timeout(CHECK_INTERVAL_MS) });

    return true;
  } catch (error) {
    if (error.code !== 'ECONNREFUSED' && error.name !== 'AbortError') throw error;

    return false;
  } finally {
    socket.destroy();
  }
};

const checkPort = async () => {
  if (await isApiListening()) {
    throw new Error(
      `Port ${API_PORT} is already in use. Stop the process listening on that port before starting the application.`,
    );
  }
};

const waitForApi = async () => {
  const deadline = performance.now() + STARTUP_TIMEOUT_MS;
  console.log(`Waiting for the API on ${API_HOST}:${API_PORT}...`);

  while (performance.now() < deadline) {
    if (await isApiListening()) return;

    await delay(CHECK_INTERVAL_MS);
  }

  throw new Error(`The API did not start within ${STARTUP_TIMEOUT_MS / 1000}s. Check the API logs above.`);
};

try {
  if (process.argv.includes('--check-port')) {
    await checkPort();
  } else {
    await waitForApi();
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
