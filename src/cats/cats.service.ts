import { Injectable, NotFoundException } from '@nestjs/common';
import { Cat } from './cat.entity';
import { CreateCatDto } from './dto/create-cat.dto';

@Injectable()
export class CatsService {
  private cats: Cat[] = [
    { id: 1, name: 'Tom', breed: 'Siamés', age: 3 },
    { id: 2, name: 'Garfield', breed: 'Persa', age: 5 },
  ];

  findAll(): Cat[] {
    return this.cats;
  }

  findOne(id: number): Cat {
    const cat = this.cats.find((c) => c.id === id);
    if (!cat) throw new NotFoundException(`Gato con ID ${id} no encontrado`);
    return cat;
  }

  create(createCatDto: CreateCatDto): Cat {
    const newCat: Cat = {
      id:
        this.cats.length > 0 ? Math.max(...this.cats.map((c) => c.id)) + 1 : 1,
      ...createCatDto,
    };
    this.cats.push(newCat);
    return newCat;
  }

  update(id: number, updateCatDto: Partial<CreateCatDto>): Cat {
    const cat = this.findOne(id);
    Object.assign(cat, updateCatDto);
    return cat;
  }

  remove(id: number): { deleted: boolean } {
    const index = this.cats.findIndex((c) => c.id === id);
    if (index === -1)
      throw new NotFoundException(`Gato con ID ${id} no encontrado`);
    this.cats.splice(index, 1);
    return { deleted: true };
  }
}
