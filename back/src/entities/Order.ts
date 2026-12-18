import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";
import { OrderItem } from "./OrderItem";
// status: pending, approved, rejected etc...
export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
}

export enum OrderCurrency {
  USD = "USD",
  COP = "COP",
}

@Entity({ name: "orders" })
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
  type: "enum",
  enum: OrderStatus,
  default: OrderStatus.PENDING,
})
  status: OrderStatus;

  @Column()
  date: Date;

    @Column({
    type: "enum",
    enum: OrderCurrency,
  })
  currency: OrderCurrency;

  @Column({ type: "decimal", precision: 12, scale: 4 })
  exchangeRate: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  subtotalUSD: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  subtotal: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  taxTotal: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  shippingCost: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  total: number;

  @ManyToOne(() => User, (user) => user.orders)
  @JoinColumn({ name: "userId" })
  user: User;

  @OneToMany(() => OrderItem, (item) => item.order)
  items: OrderItem[];
}
