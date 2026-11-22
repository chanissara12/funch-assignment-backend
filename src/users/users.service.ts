import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasher
  ) { }

  async create(data: Prisma.UsersCreateInput) {
    data.password = await this.passwordHasher.hash(data.password)
    return this.prisma.users.create({ data })
  }

  // findAll() {
  //   return `This action returns all users`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} user`;
  // }

  // async findByUsername(where: Prisma.UsersWhereInput) {
  //   return this.prisma.users.findFirst({ where })
  // }

  async findByEmail(email: string) {
    return this.prisma.users.findFirst({ where: { email: email } })
  }

  // update(id: number, updateUserDto: UpdateUserDto) {
  //   return `This action updates a #${id} user`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} user`;
  // }
}
