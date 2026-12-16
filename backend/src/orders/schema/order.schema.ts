import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import { Types, Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../user/schema/user.schema';

@Schema({timestamps: true})
export class Order {
	@Prop({type: Types.ObjectId, ref: 'User', required: true})
	user: User | Types.ObjectId;

	@Prop([
		{
			product: { type: Types.ObjectId, ref: 'Product'},
			quantity: Number,
			price: { type: MongooseSchema.Types.Mixed },
		},
	])
	items: {
		product: Types.ObjectId;
		quantity: number;
		price: number | string;
	}[];

	@Prop({ required: true, type: MongooseSchema.Types.Mixed })
	totalAmount: number | string;

	@Prop({default: 'pending'})
	status: string; // Pending | Paid | Shipped | Delivered | Cancelled
}

export type OrderDocument = Order & Document;

export const OrderSchema = SchemaFactory.createForClass(Order);
