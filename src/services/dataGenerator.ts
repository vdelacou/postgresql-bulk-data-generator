import { faker } from '@faker-js/faker';
import type { AppConfig } from '../config';
import { FILE_PATH } from '../index';
import { logger } from '../utils/logger';

const generateRow = (): [string, string] => [faker.person.fullName(), faker.internet.email()];

export const generateCsvFile = async (config: AppConfig): Promise<void> => {
  const csvFile = Bun.file(FILE_PATH);

  const writer = csvFile.writer();
  writer.write(`${config.table.csvColumns.join(',')}\n`);

  for (let i = 0; i < config.itemsCount; i++) {
    const row = generateRow();
    writer.write(`${row.join(',')}\n`);

    if (i % 100_000 === 0) {
      logger.info(`Generated ${i} rows`);
    }
  }

  writer.end();
  logger.info(`CSV file generated at ${FILE_PATH}`);
};
