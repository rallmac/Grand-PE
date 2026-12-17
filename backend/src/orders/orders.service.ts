import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Product, ProductDocument } from '../products/schema/product.schema';
import { Order, OrderDocument } from './schema/order.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,

    @InjectModel(Order.name)
    private orderModel: Model<OrderDocument>,
  ) {}

  create(createOrderDto: CreateOrderDto) {
    return 'This action adds a new order';
  }

  async findAll() {
    return this.orderModel.find().populate('user').sort({ createdAt: -1 }).lean();
  }

  async findOne(id: string) {
    return this.orderModel.findById(id).populate('user').lean();
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }

  async createOrder(userId: string, items: CreateOrderDto['items']) {
    if (!items || !items.length) {
      throw new BadRequestException('Order items are required');
    }

    let total = 0;
    let hasNegotiableItem = false;
    const pricedItems: {
      product?: Types.ObjectId;
      name?: string;
      image?: string;
      quantity: number;
      price: number | string;
    }[] = [];

    for (const item of items) {
      const product = await this.productModel.findById(item.product);

      // Some cart items (static/legacy) may not exist in DB; still record the order.
      if (!product) {
        pricedItems.push({
          product: Types.ObjectId.isValid(item.product) ? new Types.ObjectId(item.product) : undefined,
          quantity: item.quantity,
          price: 'Negotiable',
          name: (item as any).name,
          image: (item as any).image,
        });
        hasNegotiableItem = true;
        continue;
      }

      if (product.quantityAvailable < item.quantity) {
        throw new BadRequestException(`Insufficient stock for ${product.name}`);
      }

      product.quantityAvailable -= item.quantity;
      product.quantityOrdered = (product.quantityOrdered || 0) + item.quantity;

      const itemPrice = product.price;
      if (typeof itemPrice === 'number' && !Number.isNaN(itemPrice)) {
        total += itemPrice * item.quantity;
      } else {
        hasNegotiableItem = true;
      }

      pricedItems.push({
        product: product._id as Types.ObjectId,
        name: product.name,
        image: (product as any).image,
        quantity: item.quantity,
        price: itemPrice,
      });

      await product.save();
    }

    return this.orderModel.create({
      user: new Types.ObjectId(userId),
      items: pricedItems,
      totalAmount: hasNegotiableItem ? 'Negotiable' : total,
      status: 'pending',
    });
  }
}
