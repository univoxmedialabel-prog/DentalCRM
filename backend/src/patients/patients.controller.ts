import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('patients')
@UseGuards(JwtAuthGuard) // Պաշտպանում ենք բոլոր հասցեները միանգամից
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Post()
  create(@Body() createPatientDto: CreatePatientDto, @Request() req) {
    const clinicId = req.user.clinicId; 
    return this.patientsService.create(createPatientDto, clinicId);
  }

  // ՆՈՐ ՀԱՍՑԵ՝ բուժառուների ցուցակը ստանալու համար
  @Get()
  findAll(@Request() req) {
    const clinicId = req.user.clinicId;
    return this.patientsService.findAllForClinic(clinicId);
  }
}

