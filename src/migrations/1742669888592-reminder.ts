import { MigrationInterface, QueryRunner } from "typeorm";

export class Reminder1742669888592 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`CREATE TABLE "reminders" (
			"id" SERIAL NOT NULL,
			"reminder" character varying NOT NULL,
			"task_id" integer NOT NULL,
			"created_at" TIMESTAMP NOT NULL DEFAULT now(),
			"updated_at" TIMESTAMP NOT NULL,
			"delete_at" TIMESTAMP DEFAULT null
		)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`DROP TABLE "reminders"`);
    }

}
