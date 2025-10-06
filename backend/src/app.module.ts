import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { Clinic } from './clinics/clinic.entity';
import { User } from './users/user.entity';
import { PatientsModule } from './patients/patients.module'; // <-- Ներմուծում ենք նոր մոդուլը
import { Patient } from './patients/patient.entity';       // <-- Ներմուծում ենք նոր մոդելը
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'crm_user',
      password: 'Zurinam4569', // Ձեր գաղտնաբառը
      database: 'dental_crm',
      entities: [Clinic, User, Patient], // <-- Ավելացնում ենք Patient-ը այստեղ
      synchronize: true,
    }),
    AuthModule,
    PatientsModule,
    UsersModule, // <-- Ավելացնում ենք PatientsModule-ը այստեղ
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}