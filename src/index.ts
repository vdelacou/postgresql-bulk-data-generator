import { createReadStream } from 'node:fs';
import { unlink } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { Pool, type PoolClient } from 'pg';
import { from } from 'pg-copy-streams';
import { config, type AppConfig } from './config';
import { createTableIfNotExists } from './services/database';
import { generateCsvFile } from './services/dataGenerator';
import { logger } from './utils/logger';

export const FILE_PATH = './data.csv';

const copyCsvToTable = async (client: PoolClient, config: AppConfig): Promise<void> => {
  logger.info(`Copying CSV to table ${config.table.name}`);

  const fileStream = createReadStream(FILE_PATH, {
    highWaterMark: 64 * 1024, // 64KB chunks for better performance
  });
  const pgStream = client.query(from(`COPY ${config.table.name} (${config.table.csvColumns.join(',')}) FROM STDIN WITH (FORMAT csv, HEADER true)`));

  try {
    await pipeline(fileStream, pgStream);
    logger.info('CSV data copy completed successfully');
  } catch (error) {
    logger.error('Error during copy:', error);
    throw error;
  }
};

export const importData = async (config: AppConfig): Promise<void> => {
  const pool = new Pool(config.database);
  const client = await pool.connect();
  const startTime = Date.now();
  logger.info('Import process started');

  try {
    await createTableIfNotExists(client, config);
    await copyCsvToTable(client, config);
  } finally {
    const durationSeconds = ((Date.now() - startTime) / 1000).toFixed(2);
    logger.info(`Import completed in ${durationSeconds} seconds`);
    client.release();
    await pool.end();
  }
};

const main = async (): Promise<void> => {
  try {
    // delete the csv file if it exists
    const csvFile = Bun.file(FILE_PATH);
    if (await csvFile.exists()) await unlink(FILE_PATH);

    await generateCsvFile(config);
    await importData(config);

    // Clean up CSV file
    await unlink(FILE_PATH).catch((err) => logger.warn(`Error deleting file: ${err.message}`));
  } catch (error) {
    logger.error('Application error:', error);
    process.exit(1);
  }
};

main();
