import { Body, Controller, Post, Param, Res, Get } from '@nestjs/common';
import { UrlService } from './url.service';
import { CreateUrlDto } from './DTO/url.dto';
import type { Response } from 'express';

@Controller('url')
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Post('shorten')
  async shorten(@Body() dto: CreateUrlDto): Promise<string> {
    return await this.urlService.shorten(dto.originalUrl);
  }

  @Get(':code')
  async redirect(@Param('code') code: string, @Res() res: Response) {
    const url = await this.urlService.redirect(code);
    if (!url) {
      return res.status(404).send('URL not found');
    }
    return res.redirect(url);
  }
}
