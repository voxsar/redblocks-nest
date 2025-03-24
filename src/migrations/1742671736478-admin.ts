import { MigrationInterface, QueryRunner } from "typeorm";

export class Admin1742671736478 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`CREATE TABLE "admin" (
			"id" SERIAL NOT NULL,
			"firstName" character varying NOT NULL,
			"lastName" character varying NOT NULL,
			"username" character varying NOT NULL,
			"password" character varying NOT NULL,
			"isActive" boolean NOT NULL DEFAULT true,
			"department_id" integer NOT NULL,
			"created_at" TIMESTAMP NOT NULL DEFAULT now(),
			"updated_at" TIMESTAMP NOT NULL,
			"delete_at" TIMESTAMP DEFAULT null
		)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP TABLE "admin"`);
    }

}
