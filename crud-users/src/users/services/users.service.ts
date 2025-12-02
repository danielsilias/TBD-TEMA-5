import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService){}

    // Crear usuario
    async create(data: {name:string; email:string}): Promise<User> {
        return this.prisma.user.create({ data });
    }

    // Listar usuarios
    async findAll(): Promise<User[]> {
        return this.prisma.user.findMany();
    }

    // Obtener usuario por ID
    async findOne(id: number): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id } });
    }

    // Actualizar usuario
    async update(id: number, data: {name:string; email:string}): Promise<User> {
        return this.prisma.user.update({ where: { id }, data });
    }

    // Eliminar usuario
    async remove(id: number): Promise<User> {
        return this.prisma.user.delete({ where: { id } });
    }
}
