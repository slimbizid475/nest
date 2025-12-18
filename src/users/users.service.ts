import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { ObjectId } from 'mongodb';
import { InjectRepository } from '@nestjs/typeorm';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    const users = await this.userRepository.find();
    if (users.length === 0) {
      throw new NotFoundException('theres no users');
    }
    return users;
  }
  async findOneById(id: ObjectId): Promise<User> {
    const user = await this.userRepository.findOneBy({ _id: id });
    if (!user) {
      throw new NotFoundException("that user doesn't exist");
    }
    return user;
  }
  async findOneByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findOneBy({ email: email });
    if (!user) {
      throw new NotFoundException("that user doesn't exist");
    }
    return user;
  }
  async findActive(): Promise<User[]> {
    const user = await this.userRepository.find({ where: { active: true } });
    if (!user) {
      throw new NotFoundException("that user doesn't exist");
    }
    return user;
  }
  async update(id: ObjectId, attrs: Partial<User>): Promise<string> {
    const user = await this.userRepository.findOneBy({ _id: id });
    if (!user) {
      throw new NotFoundException('user not found');
    }
    Object.assign(user, attrs);
    try {
      await this.userRepository.save(user);
      return 'saved';
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to update the message');
    }
  }
  async remove(id: ObjectId): Promise<string> {
    const user = await this.userRepository.findOneBy({ _id: id });
    if (!user) {
      throw new NotFoundException('user not found');
    }
    try {
      await this.userRepository.delete(id);
      return 'deleted';
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed deletion');
    }
  }
  async ActivateAccount(iUser: User) {
    const user = await this.findOneByEmail(iUser.email);
    console.log(user);
    if (user.active) {
      return 'user already activated';
    } else {
      if (user.password == iUser.password && user._id) {
        console.log(user._id);
        console.log(await this.userRepository.findOneBy({ _id: user._id }));
        this.update(user._id, { active: true });
      }
    }
  }
  async create(user: User) {
    return this.userRepository.save(user);
  }
}
