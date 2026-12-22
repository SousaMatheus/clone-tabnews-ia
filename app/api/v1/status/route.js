import { NextResponse } from 'next/server';
import database from '../../../../infra/database.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  const updatedAt = new Date().toISOString();

  const statusResult = await database.query(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (SELECT count(*)::int FROM pg_stat_activity WHERE datname = current_database()) AS opened_connections;
  `);
  const {
    version: databaseVersionValue,
    max_connections: databaseMaxConnectionsValue,
    opened_connections: databaseOpenedConnectionsValue,
  } = statusResult.rows[0];

  return NextResponse.json(
    {
      updated_at: updatedAt,
      dependencies: {
        database: {
          version: databaseVersionValue,
          max_connections: databaseMaxConnectionsValue,
          opened_connections: databaseOpenedConnectionsValue,
        },
      },
    },
    { status: 200 }
  );
}
