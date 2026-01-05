import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Url } from './schemas/url.schema';
import { nanoid } from 'nanoid';

@Injectable()
export class UrlService {
    constructor(@InjectModel(Url.name) private urlModel: Model<Url>) { }

    async shorten(originalUrl: string): Promise<string> {
        const shortcode = nanoid(7);
        const url = await this.urlModel.create({
            originalUrl,
            shortcode,
        });
        return url.shortcode;
    }

    async redirect(shortcode: string): Promise<string | null> {
        const url = await this.urlModel.findOne({
            shortcode,
        });
        if (!url) return null;
        url.count++;
        await url.save();

        return url.originalUrl;
    }
}
