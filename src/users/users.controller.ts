import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Res, Req } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { ChangeRoleDto } from './dtos/users.dto.js';
import type { Request, Response } from 'express';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post('/register')
  async register(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    console.log(req.user);
    
    const { access_token } = await this.usersService.register(req.body);

    res.cookie('access_token', access_token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 1000,
    })

    return { message: "Login Success" };
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get('role')
  findAllRole() {
    return this.usersService.findAllRole();
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req: Request) {
    return req.user
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne({ id });
  }

  @Patch('role')
  changApprovalStatus(@Body() changeRoleDto: ChangeRoleDto) {
    return this.usersService.changeRole(changeRoleDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove({ id });
  }
}
