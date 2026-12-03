import { NotFoundException } from '@nestjs/common';
import type { DeepPartial, FindOptionsWhere, Repository } from 'typeorm';

export abstract class BaseService<
  CreateDto extends DeepPartial<Entity>,
  UpdateDto extends DeepPartial<Entity>,
  Entity extends { id: number },
> {
  protected constructor(protected readonly repository: Repository<Entity>) {}

  create(dto: CreateDto): Promise<Entity> {
    const entity = this.repository.create(dto);
    return this.repository.save(entity);
  }

  findAll(): Promise<Entity[]> {
    return this.repository.find();
  }

  async findOne(id: number): Promise<Entity> {
    const entity = await this.repository.findOneBy({
      id,
    } as FindOptionsWhere<Entity>);
    if (!entity) {
      throw new NotFoundException(`Record with id ${id} not found`);
    }
    return entity;
  }

  async update(id: number, dto: UpdateDto): Promise<Entity> {
    const entity = await this.findOne(id);
    this.repository.merge(entity, dto);
    return this.repository.save(entity);
  }

  async remove(id: number): Promise<Entity> {
    const entity = await this.findOne(id);
    await this.repository.remove(entity);
    return entity;
  }
}
