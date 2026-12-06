import { Pool, PoolConfig, QueryResult, QueryResultRow } from 'pg';

let pool: Pool | null = null;

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function buildPoolConfig(): PoolConfig | null {
  const rawUrl = process.env.DATABASE_URL?.trim();

  if (rawUrl) {
    // Parse PostgreSQL URIs safely even when passwords contain unencoded '%' or '@'
    const match = rawUrl.match(
      /^postgres(?:ql)?:\/\/(.+)@([^/@?#]+)\/([^?#]*)(?:\?(.*))?$/i
    );
    if (match) {
      const [, userInfo, hostPort, dbPath, queryStr] = match;
      const colonIdx = userInfo.indexOf(':');
      const rawUser = colonIdx === -1 ? userInfo : userInfo.slice(0, colonIdx);
      const rawPassword = colonIdx === -1 ? '' : userInfo.slice(colonIdx + 1);

      const lastColon = hostPort.lastIndexOf(':');
      const hasPort = lastColon !== -1 && /^\d+$/.test(hostPort.slice(lastColon + 1));
      const host = hasPort ? hostPort.slice(0, lastColon) : hostPort;
      const port = hasPort ? Number(hostPort.slice(lastColon + 1)) : 5432;
      const database = safeDecode(dbPath || 'postgres') || 'postgres';

      const params = new URLSearchParams(queryStr || '');
      const sslMode = params.get('sslmode');

      return {
        user: safeDecode(rawUser),
        password: safeDecode(rawPassword),
        host,
        port,
        database,
        ssl: sslMode === 'disable' ? false : { rejectUnauthorized: false },
        max: 5,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 10000,
      };
    }

    return {
      connectionString: rawUrl,
      ssl: { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    };
  }

  if (process.env.PG_HOST && process.env.PG_PASSWORD) {
    return {
      user: process.env.PG_USER || 'postgres',
      password: process.env.PG_PASSWORD,
      host: process.env.PG_HOST,
      port: Number(process.env.PG_PORT) || 5432,
      database: process.env.PG_DATABASE || 'postgres',
      ssl: { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    };
  }

  return null;
}

export function getDbPool(): Pool | null {
  if (!pool) {
    const config = buildPoolConfig();
    if (!config) {
      return null;
    }

    pool = new Pool(config);

    pool.on('error', (err) => {
      console.warn('Supabase PostgreSQL pool event:', err.message);
    });
  }
  return pool;
}

export function hasDatabaseConfig(): boolean {
  return Boolean(getDbPool());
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
