import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';


@Schema()
export class Product {
	@Prop({ required: true })
	id : string;

	@Prop({ required: true })
	name : string;

	@Prop({ required: true })
	description : string;

	@Prop({ required: true })
	category : string;

	@Prop({ required: true })
	image : string;

	@Prop({ required: true, type: MongooseSchema.Types.Mixed })
	price : number | string;

	@Prop()
	quantityAvailable : number;

	@Prop()
	quantityOrdered : number;

	@Prop({ default: false })
	isOutOfStock : boolean;

	@Prop()
	createdAt : Date;
}


export type ProductDocument = Product & Document;

export const ProductSchema = SchemaFactory.createForClass(Product);
