import { Injectable, HttpException, HttpStatus, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from '../users/user.entity';
import { Clinic } from '../clinics/clinic.entity';
import { RegisterClinicDto } from './dto/register-clinic.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Clinic)
    private clinicsRepository: Repository<Clinic>,
    private jwtService: JwtService,
  ) {}

  async registerClinic(registerClinicDto: RegisterClinicDto): Promise<Partial<User>> {
    const { clinicName, adminName, email, password } = registerClinicDto;

    const existingUser = await this.usersRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Այս էլ. փոստով օգտատեր արդեն գոյություն ունի');
    }

    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, salt);

    const newClinic = this.clinicsRepository.create({ name: clinicName });
    const savedClinic = await this.clinicsRepository.save(newClinic);

    const newUser = this.usersRepository.create({
      firstName: adminName.split(' ')[0],
      lastName: adminName.split(' ').slice(1).join(' ') || '',
      email,
      passwordHash,
      role: 'admin',
      clinic: savedClinic,
      isEmailVerified: true, // Օգտատերը միանգամից համարվում է հաստատված
    });
    
    const savedUser = await this.usersRepository.save(newUser);
    
    // Պարզեցված պատասխան՝ առանց վերիֆիկացիայի դաշտերի
    const { passwordHash: removedPass, emailVerificationCode, isEmailVerified, ...userResponse } = savedUser;
    return userResponse;
  }

  async login(loginDto: LoginDto): Promise<{ access_token: string }> {
    const { email, password } = loginDto;
    const user = await this.usersRepository.findOne({ where: { email }, relations: ['clinic'] });

    if (!user || !user.clinic) {
      throw new HttpException('Սխալ էլ. փոստ կամ գաղտնաբառ', HttpStatus.UNAUTHORIZED);
    }
    
    const isPasswordMatching = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordMatching) {
      throw new HttpException('Սխալ էլ. փոստ կամ գաղտնաբառ', HttpStatus.UNAUTHORIZED);
    }

    const payload = { 
        email: user.email, 
        sub: user.id, 
        role: user.role, 
        clinicId: user.clinic.id 
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}

