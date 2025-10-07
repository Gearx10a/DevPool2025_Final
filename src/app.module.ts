import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Xxx } from './xxx/entities/xxx.entity';
import { XxxModule } from './xxx/xxx.module';
import { User } from './user/entities/user.entity';
import { UserModule } from './user/user.module';
import { Series } from './series/entities/series.entity';
import { SeriesModule } from './series/series.module';
import { TransactionModule } from './transaction/transaction.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql', 
      host: 'gateway01.ap-northeast-1.prod.aws.tidbcloud.com',
      port: 4000,
      username: '2KDQZujQGHW47Wd.root',
      password: 'SC8QkIJAZ1eAYF3S',
      database: 'finalDev2025',
      entities: [Xxx, User, Series],
      ssl: { rejectUnauthorized: true }, //important for TiDB serverless
      autoLoadEntities: true,
      synchronize: true, // set true only in dev
    }),
    XxxModule,
    UserModule,
    SeriesModule,
    TransactionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
}
