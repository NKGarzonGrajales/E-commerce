import { MigrationInterface, QueryRunner } from "typeorm";

export class AddOrderCurrencyAndFinancialFields1797615485207 implements MigrationInterface {
    name = 'AddOrderCurrencyAndFinancialFields1797615485207'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."orders_currency_enum" AS ENUM('USD', 'COP')`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "currency" "public"."orders_currency_enum" NOT NULL`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "exchangeRate" numeric(12,4) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "subtotalUSD" numeric(12,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "subtotal" numeric(12,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "taxTotal" numeric(12,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "shippingCost" numeric(12,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "orders" ADD "total" numeric(12,2) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "total"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "shippingCost"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "taxTotal"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "subtotal"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "subtotalUSD"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "exchangeRate"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "currency"`);
        await queryRunner.query(`DROP TYPE "public"."orders_currency_enum"`);
    }

}
