import { Injectable } from '@nestjs/common';
import { CreateRendorsegDto } from './dto/create-rendorseg.dto.js';
import { UpdateRendorsegDto } from './dto/update-rendorseg.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class RendorsegService {
  constructor(private readonly db: PrismaService){}

  create(createRendorsegDto: CreateRendorsegDto) {
    return this.db.rendorseg.create({data: createRendorsegDto})
  }

  findAll() {
    return `This action returns all rendorseg`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rendorseg`;
  }

  update(id: number, updateRendorsegDto: UpdateRendorsegDto) {
    return this.db.rendorseg.update({
      data: updateRendorsegDto,
      where: { id }
    })
  }

  remove(id: number) {
    return `This action removes a #${id} rendorseg`;
  }
}
