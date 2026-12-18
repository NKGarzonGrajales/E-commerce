import { MigrationInterface, QueryRunner } from "typeorm";

export class AddOrderItemFinancialFields1797621515883 implements MigrationInterface {
    name = 'AddOrderItemFinancialFields1797621515883'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order_items" ADD "originalUnitPriceUSD" numeric(12,2) NOT NULL`);
        await queryRunner.query(`CREATE TYPE "public"."order_items_taxcategory_enum" AS ENUM('taxable', 'exempt', 'excluded')`);
        await queryRunner.query(`ALTER TABLE "order_items" ADD "taxCategory" "public"."order_items_taxcategory_enum" NOT NULL`);
        await queryRunner.query(`ALTER TABLE "order_items" ADD "taxRate" numeric(5,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "order_items" ADD "taxAmount" numeric(12,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "order_items" ALTER COLUMN "unitPrice" TYPE numeric(12,2)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order_items" ALTER COLUMN "unitPrice" TYPE numeric(10,2)`);
        await queryRunner.query(`ALTER TABLE "order_items" DROP COLUMN "taxAmount"`);
        await queryRunner.query(`ALTER TABLE "order_items" DROP COLUMN "taxRate"`);
        await queryRunner.query(`ALTER TABLE "order_items" DROP COLUMN "taxCategory"`);
        await queryRunner.query(`DROP TYPE "public"."order_items_taxcategory_enum"`);
        await queryRunner.query(`ALTER TABLE "order_items" DROP COLUMN "originalUnitPriceUSD"`);
    }

}
