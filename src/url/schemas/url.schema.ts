import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
@Schema({ timestamps: true })
export class Url extends Document {
  @Prop({ required: true })
  originalUrl: string;

  @Prop()
  shortcode: string;

  @Prop({ default: 0 })
  count: number;
}

export const urlSchema = SchemaFactory.createForClass(Url);
