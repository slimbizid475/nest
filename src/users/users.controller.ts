import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { ObjectId } from 'mongodb';

@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}
  @Post()
  createMessage(@Body() body: User) {
    return this.userService.create(body);
  }
  @Get('/activeusers')
  findActiveUsers() {
    return this.userService.findActive();
  } 
  @Put('/activate')
  activateUser(@Body() body: User) {
    return this.userService.ActivateAccount(body);
  }
  @Get('/:id')
  findUserById(@Param('id') id: ObjectId) {
    return this.userService.findOneById(new ObjectId(id));
  }
  @Get('/email/:email')
  findUserByEmail(@Param('email') email: string) {
    return this.userService.findOneByEmail(email);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }
}
