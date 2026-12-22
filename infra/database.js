import { Client } from 'pg';

async function query(queryObject) {
  let client;

  try {
    client = await getNewClient();
    const result = await client.query(queryObject);
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  } finally {
    await client?.end();
  }
}

const CONNECTION_TIMEOUT_MS = 10_000;
const QUERY_TIMEOUT_MS = 10_000;

async function getNewClient() {
  const ssl = getSSLValues();
  const baseConfig = {
    ssl,
    connectionTimeoutMillis: CONNECTION_TIMEOUT_MS,
    query_timeout: QUERY_TIMEOUT_MS,
  };
  const clientConfig = process.env.DATABASE_URL
    ? {
        ...baseConfig,
        connectionString: process.env.DATABASE_URL,
      }
    : {
        ...baseConfig,
        host: process.env.POSTGRES_HOST,
        port: Number(process.env.POSTGRES_PORT),
        user: process.env.POSTGRES_USER,
        database: process.env.POSTGRES_DB,
        password: process.env.POSTGRES_PASSWORD,
      };

  const client = new Client(clientConfig);

  await client.connect();
  return client;
}

function getSSLValues() {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (process.env.POSTGRES_SSL === 'true') {
    return true;
  }

  if (process.env.POSTGRES_SSL === 'false') {
    return false;
  }

  return Boolean(process.env.DATABASE_URL);
}

const database = {
  query,
  getNewClient,
};

export default database;
