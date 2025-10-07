import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm/dist';
import { Repository } from 'typeorm';
import { Series } from './entities/series.entity';
import { CreateSeriesDto } from './dto/create-series.dto';
import { UpdateSeriesDto } from './dto/update-series.dto';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Series)
    private seriesRepository: Repository<Series>,
  ){}

  async create(createSeriesDto: CreateSeriesDto) {
    //console.log(createSeriesDto)
    const series = await this.seriesRepository.create(createSeriesDto)
    const toCreate = await this.seriesRepository.insert(series)
    return createSeriesDto;
  }

  findAll() {
    return this.seriesRepository.find();
  }

  findOne(id_series: number) {
    return this.seriesRepository.findOneBy({id_series: id_series});
  }

  async update(id_series: number, updateSeriesDto: UpdateSeriesDto) {
    const series = await this.seriesRepository.findOneBy({ id_series });
    if (!series) {
      throw new Error(`Entity with id_series ${id_series} not found`);
    }
    Object.assign(series, updateSeriesDto);  // merge changes into the entity
    return this.seriesRepository.save(series);
  }

  async remove(id_series: number) {
    const toDelete = await this.seriesRepository.delete(id_series)
    return toDelete;
  }
}
