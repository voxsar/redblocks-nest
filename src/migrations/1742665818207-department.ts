import { MigrationInterface, QueryRunner } from "typeorm";

export class Department1742669818207 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`CREATE TABLE "department" (
			"id" SERIAL NOT NULL,
			"name" character varying NOT NULL,
			"isActive" boolean NOT NULL DEFAULT true,
			"created_at" TIMESTAMP NOT NULL DEFAULT now(),
			"updated_at" TIMESTAMP NOT NULL,
			"delete_at" TIMESTAMP DEFAULT null
		)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP TABLE "department"`);
    }

}
