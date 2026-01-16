import { Module } from '@nestjs/common';
import { PostalModule } from './postal/postal.module';

@Module({
  imports: [PostalModule],
})
export class AppModule {}
