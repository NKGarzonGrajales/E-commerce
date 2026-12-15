import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProductTaxCategory1797298747890 implements MigrationInterface {
    name = 'AddProductTaxCategory1797298747890'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."products_taxcategory_enum" AS ENUM('taxable', 'exempt', 'excluded')`);
        await queryRunner.query(`ALTER TABLE "products" ADD "taxCategory" "public"."products_taxcategory_enum" NOT NULL DEFAULT 'taxable'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "taxCategory"`);
        await queryRunner.query(`DROP TYPE "public"."products_taxcategory_enum"`);
    }

}
