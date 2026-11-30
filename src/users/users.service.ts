import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { PasswordHasher } from '@nestjs/authentication';
import { ChangeRoleDto } from './dtos/users.dto.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasher,
    private readonly jwtService: JwtService
  ) { }

  async register(data: Prisma.UsersCreateInput) {
    data.password = await this.passwordHasher.hash(data.password)
    const user = await this.prisma.users.create({ data })
    const payload = { email: user.email, sub: user.id, name: user.name, role: user.role };
    return {
      access_token: this.jwtService.sign(payload)
    }
  }

  findAll() {
    return this.prisma.users.findMany({ include: { usersRole: true}});
  }

  findAllRole() {
    return this.prisma.usersRole.findMany();
  }

  findOne(where: Prisma.UsersWhereUniqueInput) {
    return this.prisma.users.findUnique({ where });
  }

  async findByEmail(email: string) {
    return this.prisma.users.findFirst({ where: { email: email } })
  }

  async changeRole(changeRoleDto: ChangeRoleDto) {
      const data = await this.prisma.users.findUnique({ where: { id: changeRoleDto.id } })
      if (data == null) {
        return "Data not found"
      }
  
      await this.prisma.users.update({ data: { role: changeRoleDto.role }, where: { id: changeRoleDto.id } })
  
      return { message: "Change Role Success" }
    }

 async remove(where: Prisma.UsersWhereUniqueInput) {
    try {
      const removeUser = this.prisma.users.findUnique({ where });

      if (removeUser == null) {
        throw new Error('Not Found')
      }
      return this.prisma.users.delete({ where });
    } catch (error) {
      throw error
    }
  }
}
