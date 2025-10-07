import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm/dist';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ){}

  async create(createUserDto: CreateUserDto) {
    console.log(createUserDto)
    const user = await this.userRepository.create(createUserDto)
    const toCreate = await this.userRepository.insert(user)
    return createUserDto;
  }

  findAll() {
    return this.userRepository.find();
  }

  findOne(id_user: number) {
    return this.userRepository.findOneBy({id_user: id_user});
  }

  async update(id_user: number, updateUserDto: UpdateUserDto) {
  const user = await this.userRepository.findOneBy({ id_user });

  if (!user) {
    throw new Error(`Entity with id_user ${id_user} not found`);
  }

  Object.assign(user, updateUserDto);  // merge changes into the entity

  return this.userRepository.save(user);
}

  async remove(id_user: number) {
    const toDelete = await this.userRepository.delete(id_user)
    return toDelete;
  }
}

