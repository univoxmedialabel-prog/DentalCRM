import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Clinic } from '../clinics/clinic.entity';
import { User } from '../users/user.entity';

@Entity()
export class Patient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ type: 'date', nullable: true })
  birthDate?: Date;

  @Column({ nullable: true })
  address?: string;

  @CreateDateColumn()
  registrationDate: Date;

  // Relation to the Clinic
  @ManyToOne(() => Clinic, clinic => clinic.patients)
  clinic: Clinic;

  // Relation to the Doctor (User)
  // Ավելացնում ենք nullable: true, որպեսզի այս դաշտը պարտադիր չլինի
  @ManyToOne(() => User, user => user.patients, { nullable: true })
  attendingDoctor: User | null; // <-- ՇԱՏ ԿԱՐԵՎՈՐ Է: Ավելացնում ենք | null
}

