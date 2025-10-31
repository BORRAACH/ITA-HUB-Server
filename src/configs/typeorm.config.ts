import { TypeOrmModule, TypeOrmModuleOptions } from "@nestjs/typeorm";

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: 'database/main.db',
  entities: [__dirname + '/../**/*.entity.{ts,js}'],
  synchronize: true
}
