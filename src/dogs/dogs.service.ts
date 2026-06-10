import { Injectable, NotFoundException } from '@nestjs/common';
import { Dog } from './dog.entity';
import { CreateDogDto } from './dto/create-dog.dto';

@Injectable()
export class DogsService {
  private dogs: Dog[] = [
    { id: 1, name: 'Rex', breed: 'Pastor Alemán', age: 4 },
    { id: 2, name: 'Max', breed: 'Golden Retriever', age: 2 },
  ];

  findAll(): Dog[] {
    return this.dogs;
  }

  findOne(id: number): Dog {
    const dog = this.dogs.find((d) => d.id === id);
    if (!dog) throw new NotFoundException(`Perro con ID ${id} no encontrado`);
    return dog;
  }

  create(createDogDto: CreateDogDto): Dog {
    const newDog: Dog = {
      id:
        this.dogs.length > 0 ? Math.max(...this.dogs.map((d) => d.id)) + 1 : 1,
      ...createDogDto,
    };
    this.dogs.push(newDog);
    return newDog;
  }

  update(id: number, updateDogDto: Partial<CreateDogDto>): Dog {
    const dog = this.findOne(id);
    Object.assign(dog, updateDogDto);
    return dog;
  }

  remove(id: number): { deleted: boolean } {
    const index = this.dogs.findIndex((d) => d.id === id);
    if (index === -1)
      throw new NotFoundException(`Perro con ID ${id} no encontrado`);
    this.dogs.splice(index, 1);
    return { deleted: true };
  }
}
