import { Controller, Get, Post, Body, Patch, Param, Delete, Request, UseGuards, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Public } from '@nestjs/authentication';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { HttpAdapterHost } from '@nestjs/core';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, 
    private readonly adapterHost: HttpAdapterHost,) {}

  @UseGuards(LocalAuthGuard)
  @Public()
  @Post('login')
  async login(@Request() req: any, @Res({ passthrough: true }) res: unknown,) {
    const { access_token } = await this.authService.login(req.user)
    this.adapterHost.httpAdapter.setCookie(res, 'access_token', access_token, {
      httpOnly: true,
      secure: true,
      maxAge: 60 * 60,
    });
    return { message: "Login Success" };
  }
}
