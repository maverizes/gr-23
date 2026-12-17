import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module.js';
import { ProductsModule } from './modules/products/products.module.js';
import { TypeOrmModule } from '@nestjs/typeorm'
import { config } from './config/config.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { CarsModule } from './modules/cars/cars.module.js';


@Module({
  imports: [ConfigModule.forRoot(({ isGlobal: true, load: [config] })),
  TypeOrmModule.forRootAsync({
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => ({
      type: 'postgres',
      host: configService.get<string>('database.host'),
      port: configService.get<number>('database.port'),
      username: configService.get<string>('database.username'),
      password: configService.get<string>('database.password'),
      database: configService.get<string>('database.name'),
      autoLoadEntities: true,
      synchronize: true,
    }),
  }),
    AuthModule, UsersModule, ProductsModule, CarsModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
