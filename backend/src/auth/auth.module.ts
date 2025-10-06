import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { Clinic } from '../clinics/clinic.entity';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Clinic]),
    PassportModule,
    JwtModule.register({
      secret: 'your_super_secret_key_that_is_long', // Խորհուրդ է տրվում սա փոխարինել ավելի ապահով բանալիով
      signOptions: { expiresIn: '1d' }, // Տոկենի կյանքի տևողությունը՝ 1 օր
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [JwtStrategy, PassportModule],
})
export class AuthModule {}

