import { Pool, QueryResult, QueryResultRow } from 'pg';

let pool: Pool | null = null;

export function getDbPool(): Pool | null {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;

    if (connectionString) {
      pool = new Pool({
        connectionString,
        ssl: {
          rejectUnauthorized: false,
        },
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 10000,
      });
    } else if (process.env.PG_HOST && process.env.PG_PASSWORD) {
      const user = process.env.PG_USER || 'postgres';
      const password = process.env.PG_PASSWORD;
      const host = process.env.PG_HOST;
      const port = Number(process.env.PG_PORT) || 5432;
      const database = process.env.PG_DATABASE || 'postgres';

      pool = new Pool({
        user,
        password,
        host,
        port,
        database,
        ssl: {
          rejectUnauthorized: false,
        },
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 10000,
      });
    } else {
      return null;
    }

    pool.on('error', (err) => {
      console.warn('Supabase PostgreSQL pool event:', err.message);
    });
  }
  return pool;
}

export async function query<T extends QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> {
  const p = getDbPool();
  if (!p) {
    throw new Error('Database connection environment variables are not configured.');
  }
  return p.query<T>(text, params);
}
