import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PostalController } from './postal.controller';
import { PostalService } from './postal.service';

@Module({
  imports: [HttpModule],
  controllers: [PostalController],
  providers: [PostalService],
})
export class PostalModule {}
