import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Clinic } from '../clinics/clinic.entity';
import { Patient } from '../patients/patient.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column()
  role: string; // 'admin', 'doctor', 'assistant'

  @Column({ nullable: true })
  emailVerificationCode: string;

  @Column({ default: false })
  isEmailVerified: boolean;

  // Relation to Clinic
  @ManyToOne(() => Clinic, clinic => clinic.users)
  clinic: Clinic;

  // Ավելացնում ենք բաց թողնված կապը
  // Սա նշանակում է, որ մեկ բժիշկը կարող է ունենալ շատ բուժառուներ
  @OneToMany(() => Patient, patient => patient.attendingDoctor)
  patients: Patient[];
}

