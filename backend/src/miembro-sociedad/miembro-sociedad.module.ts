import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { MiembroSociedadController } from './miembro-sociedad.controller';
import { MiembroSociedadService } from './miembro-sociedad.service';

@Module({
  imports: [PrismaModule],
  controllers: [MiembroSociedadController],
  providers: [MiembroSociedadService],
})
export class MiembroSociedadModule {}
