import { AppController } from './app.controller';
import { AppService } from './app.service';

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TaskModule } from './task/task.module';
import { UserModule } from './user/user.module';
import { AdminModule } from './admin/admin.module';
import { CommentModule } from './comment/comment.module';
import { DepartmentModule } from './department/department.module';
import { ReminderModule } from './reminder/reminder.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
		type: 'postgres',
		host: 'localhost',
		port: 5432,
		username: 'postgres',
		password: '123456',
		database: 'redblocks',
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get('DB_SYNC', true),
      }),
    }),
    TaskModule,
    UserModule,
    AdminModule,
    CommentModule,
    DepartmentModule,
    ReminderModule,
	AuthModule
  ],
})
export class AppModule {}