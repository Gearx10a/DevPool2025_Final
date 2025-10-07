import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm/dist';
import { XxxService } from './xxx.service';
import { XxxController } from './xxx.controller';
import { Xxx } from './entities/xxx.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Xxx])],
  controllers: [XxxController],
  providers: [XxxService],
})
export class XxxModule {}
