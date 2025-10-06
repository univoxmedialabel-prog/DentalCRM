import { IsString, IsNotEmpty, IsOptional, IsDateString, IsEmail, IsNumber } from 'class-validator';

export class CreatePatientDto {
  @IsString({ message: 'Անունը պետք է լինի տեքստ' })
  @IsNotEmpty({ message: 'Անունը պարտադիր է' })
  firstName: string;

  @IsString({ message: 'Ազգանունը պետք է լինի տեքստ' })
  @IsNotEmpty({ message: 'Ազգանունը պարտադիր է' })
  lastName: string;

  @IsString({ message: 'Հեռախոսահամարը պետք է լինի տեքստ' })
  @IsNotEmpty({ message: 'Հեռախոսահամարը պարտադիր է' })
  phone: string;

  @IsEmail({}, { message: 'Էլ. փոստը սխալ ձևաչափի է' })
  @IsOptional()
  email?: string;

  @IsDateString({}, { message: 'Ծննդյան ամսաթիվը պետք է լինի ամսաթիվ' })
  @IsOptional()
  birthDate?: Date;

  @IsString({ message: 'Հասցեն պետք է լինի տեքստ' })
  @IsOptional()
  address?: string;
  
  @IsNumber({}, { message: 'Բժշկի ID-ն պետք է լինի թիվ' })
  @IsOptional()
  attendingDoctorId?: number;
}

