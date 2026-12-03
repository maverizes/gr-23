import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BaseService } from "../../common/base.service.js";
import { CreateCarDto } from "./dto/create-car.dto.js";
import { UpdateCarDto } from "./dto/update-car.dto.js";
import { Car } from "./entities/car.entity.js";

@Injectable()
export class CarsService
  extends BaseService<CreateCarDto, UpdateCarDto, Car> {
  constructor(@InjectRepository(Car) carRepo: Repository<Car>) {
    super(carRepo);
  }
}
