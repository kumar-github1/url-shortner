import { Module } from '@nestjs/common';
import { UrlService } from './url.service';
import { UrlController } from './url.controller';
import { Url, urlSchema } from './schemas/url.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  controllers: [UrlController],
  providers: [UrlService],
  imports: [MongooseModule.forFeature([{ name: Url.name, schema: urlSchema }])],
})
export class UrlModule {}
