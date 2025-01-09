# PostgreSQL Bulk Data Generator

A high-performance data generation and bulk import tool built with Bun and PostgreSQL. This tool demonstrates efficient bulk data operations by generating millions of realistic test records and importing them using PostgreSQL's COPY command.

## Features

- 🚀 Fast data generation using Bun's performance capabilities
- 📊 Generates realistic test data using Faker.js
- 📝 Efficient CSV file handling
- 🔄 Uses PostgreSQL's COPY command for optimal bulk imports
- 📈 Progress logging and performance metrics
- 🐳 Docker-ready PostgreSQL setup

## Prerequisites

- [Bun](https://bun.sh) (v1.1.43 or later)
- Docker (for PostgreSQL container)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/vdelacou/postgresql-bulk-data-generator.git
cd postgresql-bulk-data-generator
```

2. Install dependencies:
```bash
bun install
```

3. Start the PostgreSQL container:
```bash
docker run -d \
  --name postgres_bulk_test \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=mydb \
  -p 5432:5432 \
  postgres:15-alpine
```

## Usage

1. Run the data generation and import script:
```bash
bun run src/index.ts
```

The script will:
- Generate 1 million records with realistic user data
- Create a CSV file
- Import the data into PostgreSQL
- Clean up temporary files automatically

## Configuration

You can modify the following settings in `src/index.ts`:

- `itemsCount`: Number of records to generate
- `tableName`: Target table name
- `columns`: Database table schema
- `db`: Database connection settings

## Useful Commands

Check record count:
```bash
docker exec -it postgres_bulk_test psql -U postgres -d mydb -c "SELECT COUNT(*) FROM consumers;"
```

Clear the table:
```bash
docker exec -it postgres_bulk_test psql -U postgres -d mydb -c "DELETE FROM consumers;"
```

## Docker Container Management

Start the container:
```bash
docker start postgres_bulk_test
```

Stop the container:
```bash
docker stop postgres_bulk_test
```

Check container status:
```bash
docker ps
```

## Performance

On a typical development machine, this tool can:
- Generate 1 million records
- Import data using PostgreSQL's COPY command for optimal performance
- Complete the entire process in few seconds

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Bun](https://bun.sh) for the blazing-fast JavaScript runtime
- [Faker.js](https://fakerjs.dev/) for realistic data generation
- [node-postgres](https://node-postgres.com/) for PostgreSQL interaction
