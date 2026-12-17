import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types, Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../user/schema/user.schema';

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: User | Types.ObjectId;

  @Prop([
    {
      product: { type: Types.ObjectId, ref: 'Product', required: false },
      name: { type: String },
      image: { type: String },
      quantity: { type: Number, required: true },
      price: { type: MongooseSchema.Types.Mixed },
    },
  ])
  items: {
    product?: Types.ObjectId;
    name?: string;
    image?: string;
    quantity: number;
    price: number | string;
  }[];

  @Prop({ required: true, type: MongooseSchema.Types.Mixed })
  totalAmount: number | string;

  @Prop({ default: 'pending' })
  status: string; // pending | paid | shipped | delivered | cancelled
}

export type OrderDocument = Order & Document;

export const OrderSchema = SchemaFactory.createForClass(Order);
