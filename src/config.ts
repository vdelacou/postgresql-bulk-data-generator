export type DatabaseConfig = {
  user: string;
  host: string;
  database: string;
  password: string;
  port: number;
};

export type TableConfig = {
  name: string;
  columns: Record<string, string>;
  csvColumns: string[];
};

export type AppConfig = {
  itemsCount: number;
  database: DatabaseConfig;
  table: TableConfig;
};

export const config: AppConfig = {
  itemsCount: 1_000_000,
  database: {
    user: 'postgres',
    host: 'localhost',
    database: 'mydb',
    password: 'postgres',
    port: 5432,
  },
  table: {
    name: 'consumers',
    columns: {
      id: 'SERIAL PRIMARY KEY',
      name: 'TEXT NOT NULL',
      email: 'TEXT NOT NULL',
      created_at: 'TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP',
    },
    csvColumns: ['name', 'email'],
  },
};
