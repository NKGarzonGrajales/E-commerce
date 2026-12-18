import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Order } from "./Order";
import { Product, TaxCategory } from "./Product";


@Entity({ name: "order_items" })
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "int" })
  quantity: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  originalUnitPriceUSD: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  unitPrice: number;

  @Column({
  type: "enum",
  enum: TaxCategory,
  })
  taxCategory: TaxCategory;

  @Column({ type: "decimal", precision: 5, scale: 2 })
  taxRate: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  taxAmount: number;

  @ManyToOne(() => Order, (order) => order.items, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "orderId" })
  order: Order;

  @ManyToOne(() => Product)
  @JoinColumn({ name: "productId" })
  product: Product;
}