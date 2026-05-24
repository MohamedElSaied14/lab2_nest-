import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { SignUpDto } from './dtos/sign-up.dto';
import { SignInDto } from './dtos/sign-in.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { AdminGuard } from './guards/admin.guard';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('sign-up')
  @ApiOperation({ summary: 'Register a new user (public)' })
  signUp(@Body() dto: SignUpDto) {
    return this.usersService.signUp(dto);
  }

  @Post('sign-in')
  @ApiOperation({ summary: 'Login and receive JWT token (public)' })
  signIn(@Body() dto: SignInDto) {
    return this.usersService.signIn(dto);
  }

  @Get('my-profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get the authenticated user profile (protected)' })
  getMyProfile(@Request() req) {
    return this.usersService.getProfile(req.user);
  }

  @Get('all')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List all users except authenticated user (admin only)' })
  getAllUsers(@Request() req) {
    return this.usersService.getAllExcept(req.user._id.toString());
  }
}
