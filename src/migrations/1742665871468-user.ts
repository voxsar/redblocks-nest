import { MigrationInterface, QueryRunner } from "typeorm";

export class User1742665871468 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create the "user" table
        await queryRunner.query(`
            CREATE TABLE "user" (
                "id" SERIAL NOT NULL,
                "email" character varying NOT NULL,
                "firstName" character varying NOT NULL,
                "lastName" character varying NOT NULL,
                "username" character varying NOT NULL,
                "password" character varying NOT NULL,
                "isActive" boolean NOT NULL DEFAULT true,
                "department_id" integer NULL,
				"created_at" TIMESTAMP NOT NULL DEFAULT now(),
				"updated_at" TIMESTAMP NOT NULL,
				"delete_at" TIMESTAMP DEFAULT null
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop the "user" table
        await queryRunner.query(`DROP TABLE "user"`);
    }
}