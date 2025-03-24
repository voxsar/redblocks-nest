import { DataSource } from "typeorm";
import { join } from "path";

const PostgresDataSource = new DataSource({
    type: 'postgres',
    host: '127.0.0.1',
    port: 5432,
    username: 'postgres',
    password: '123456',
    database: 'redblocks',
    entities: [join(__dirname, '**', '*.entity.{ts,js}')],
    migrations: [
		join(__dirname, 'migrations', '*.{ts,js}')
	],
    synchronize: true, // Set to false in production
    logging: true,
});

export default PostgresDataSource;