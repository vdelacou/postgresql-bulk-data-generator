import { type PoolClient } from 'pg';
import type { AppConfig } from '../config';

export const createTableIfNotExists = async (client: PoolClient, config: AppConfig): Promise<void> => {
  const columnDefinitions = Object.entries(config.table.columns)
    .map(([name, type]) => `${name} ${type}`)
    .join(', ');

  await client.query(`CREATE TABLE IF NOT EXISTS ${config.table.name} (${columnDefinitions})`);
};
