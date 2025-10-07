import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm/dist';
import { Repository } from 'typeorm';
import { Xxx } from './entities/xxx.entity';
import { CreateXxxDto } from './dto/create-xxx.dto';
import { UpdateXxxDto } from './dto/update-xxx.dto';

@Injectable()
export class XxxService {
  constructor(
    @InjectRepository(Xxx)
    private xxxRepository: Repository<Xxx>,
  ){}

  async create(createXxxDto: CreateXxxDto) {
    console.log(createXxxDto)
    const xxx = await this.xxxRepository.create(createXxxDto)
    const toCreate = await this.xxxRepository.insert(xxx)
    return createXxxDto;
  }

  findAll() {
    return this.xxxRepository.find();
  }

  findOne(id: number) {
    return this.xxxRepository.findOneBy({id: id});
  }

  async update(id: number, updateXxxDto: UpdateXxxDto) {
  const xxx = await this.xxxRepository.findOneBy({ id });

  if (!xxx) {
    throw new Error(`Entity with id ${id} not found`);
  }

  Object.assign(xxx, updateXxxDto);  // merge changes into the entity

  return this.xxxRepository.save(xxx);
}

  async remove(id: number) {
    const toDelete = await this.xxxRepository.delete(id)
    return toDelete;
  }
}
