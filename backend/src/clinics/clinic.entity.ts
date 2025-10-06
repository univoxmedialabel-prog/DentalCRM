import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Patient } from '../patients/patient.entity';

@Entity()
export class Clinic {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;
    
    // Ավելացնում ենք բաց թողնված կապը
    // Սա նշանակում է, որ մեկ կլինիկան կարող է ունենալ շատ բուժառուներ
    @OneToMany(() => Patient, patient => patient.clinic)
    patients: Patient[];

    // Սա էլ թույլ կտա իմանալ, թե որ աշխատակիցներն են տվյալ կլինիկայում
    @OneToMany(() => User, user => user.clinic)
    users: User[];
}

