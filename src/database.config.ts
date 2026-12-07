import { DataSourceOptions } from 'typeorm';
import { CustomerEntity } from './users/entities/customer.entity';

export function createDatabaseOptions(
  get: (key: string, def: string) => string,
): DataSourceOptions {
  return {
    type: 'postgres' as const,
    host: get('DB_HOST', 'localhost'),
    port: Number(get('DB_PORT', '5432')),
    username: get('DB_USERNAME', 'postgres'),
    password: get('DB_PASSWORD', 'postgres'),
    database: get('DB_DATABASE', 'users_db'),
    entities: [CustomerEntity],
  };
}
