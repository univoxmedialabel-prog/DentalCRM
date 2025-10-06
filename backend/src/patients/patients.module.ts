import { Module } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { PatientsController } from './patients.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './patient.entity';
import { Clinic } from '../clinics/clinic.entity'; // <-- Ներմուծում ենք Clinic մոդելը
import { User } from '../users/user.entity';       // <-- Ներմուծում ենք User մոդելը

@Module({
  // Այստեղ մենք մոդուլին տալիս ենք հասանելիություն բոլոր անհրաժեշտ աղյուսակներին
  imports: [TypeOrmModule.forFeature([Patient, Clinic, User])], 
  controllers: [PatientsController],
  providers: [PatientsService],
})
export class PatientsModule {}

