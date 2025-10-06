import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './patient.entity';
import { CreatePatientDto } from './dto/create-patient.dto';
import { Clinic } from '../clinics/clinic.entity';
import { User } from '../users/user.entity';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private patientsRepository: Repository<Patient>,
    @InjectRepository(Clinic)
    private clinicsRepository: Repository<Clinic>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Ֆունկցիա՝ նոր բուժառու ստեղծելու համար
  async create(
    createPatientDto: CreatePatientDto,
    clinicId: number,
  ): Promise<Patient> {
    const clinic = await this.clinicsRepository.findOne({ where: { id: clinicId } });
    if (!clinic) {
      throw new NotFoundException(`Clinic with ID "${clinicId}" not found`);
    }

    let attendingDoctor: User | null = null;
    if (createPatientDto.attendingDoctorId) {
      attendingDoctor = await this.usersRepository.findOne({
        where: { id: createPatientDto.attendingDoctorId, role: 'doctor' },
      });
      if (!attendingDoctor) {
        throw new NotFoundException(`Doctor with ID "${createPatientDto.attendingDoctorId}" not found`);
      }
    }
    
    const newPatient = this.patientsRepository.create({
      ...createPatientDto,
      clinic,
      attendingDoctor,
      registrationDate: new Date(),
    });

    return this.patientsRepository.save(newPatient);
  }

  // ՆՈՐ ՖՈՒՆԿՑԻԱ՝ տվյալ կլինիկայի բոլոր բուժառուներին գտնելու համար
  async findAllForClinic(clinicId: number): Promise<Patient[]> {
    return this.patientsRepository.find({
      where: { clinic: { id: clinicId } },
      relations: ['attendingDoctor'], // Սա թույլ է տալիս ստանալ նաև բուժող բժշկի տվյալները
      order: {
        registrationDate: 'DESC', // Ցուցակը դասավորել ըստ գրանցման ամսաթվի՝ նորերը վերևում
      }
    });
  }
}

