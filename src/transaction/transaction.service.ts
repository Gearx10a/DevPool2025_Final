import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm/dist';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

@Injectable()
export class TransactionService {
  constructor(
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
  ){}

  async create(createTransactionDto: CreateTransactionDto) {
    console.log(createTransactionDto)
    const transaction = await this.transactionRepository.create(createTransactionDto)
    const toCreate = await this.transactionRepository.insert(transaction)
    return createTransactionDto;
  }

  findAll() {
    return this.transactionRepository.find();
  }

  findOne(id_trans: number) {
    return this.transactionRepository.findOneBy({id_trans: id_trans});
  }

  async update(id_trans: number, updateTransactionDto: UpdateTransactionDto) {
  const transaction = await this.transactionRepository.findOneBy({ id_trans });

  if (!transaction) {
    throw new Error(`Entity with id_trans ${id_trans} not found`);
  }

  Object.assign(transaction, updateTransactionDto);  // merge changes into the entity

  return this.transactionRepository.save(transaction);
}

  async remove(id_trans: number) {
    const toDelete = await this.transactionRepository.delete(id_trans)
    return toDelete;
  }
}
