import { MigrationInterface, QueryRunner } from "typeorm";

export class Comment1742669890490 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`CREATE TABLE "comments" (
			"id" SERIAL NOT NULL,
			"message" character varying NOT NULL,
			"task_id" integer NULL,
			"user_id" integer NULL,
			"admin_id" integer NULL,
			"created_at" TIMESTAMP NOT NULL DEFAULT now(),
			"updated_at" TIMESTAMP NOT NULL,
			"delete_at" TIMESTAMP DEFAULT null
		)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP TABLE "comments"`);
    }

}
