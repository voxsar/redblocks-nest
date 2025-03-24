import { MigrationInterface, QueryRunner } from "typeorm";

export class Task1742669872264 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`CREATE TABLE "task" (
			"id" SERIAL NOT NULL,
			"taskName" character varying NOT NULL,
			"priority" character varying NOT NULL,
			"status" character varying NOT NULL DEFAULT 'pending',
			"duedate_at" TIMESTAMP NOT NULL,
			"created_at" TIMESTAMP NOT NULL DEFAULT now(),
			"updated_at" TIMESTAMP NOT NULL,
			"delete_at" TIMESTAMP DEFAULT null,
			"user_id" integer NULL,
			"admin_id" integer NULL
		)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP TABLE "task"`);
    }

}
