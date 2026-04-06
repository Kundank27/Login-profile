import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  private sanitizeUser(user) {
    if (!user) {
      return null;
    }

    const { password, ...safeUser } = user;
    return safeUser;
  }

  private normalizeBody(body) {
    return {
      ...body,
      email: (body.email ?? '').trim().toLowerCase(),
      name: (body.name ?? '').trim(),
      password: (body.password ?? '').trim(),
    };
  }

  async register(body) {
    const payload = this.normalizeBody(body);
    const existingUser = await this.usersService.findByEmail(payload.email);

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const createdUser = await this.usersService.create({
      ...payload,
      password: hashedPassword,
      profilePic: payload.profilePic ?? null,
      bio: payload.bio ?? '',
      sessionToken: null,
    });

    const sessionToken = randomUUID();
    const user = await this.usersService.updateSessionToken(
      createdUser.id,
      sessionToken,
    );

    return {
      message: 'Registration success',
      user: this.sanitizeUser(user),
      token: sessionToken,
    };
  }

  async login(body) {
    const payload = this.normalizeBody(body);
    const user = await this.usersService.findByEmail(payload.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(payload.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const sessionToken = randomUUID();
    const updatedUser = await this.usersService.updateSessionToken(
      user.id,
      sessionToken,
    );

    return {
      message: 'Login success',
      user: this.sanitizeUser(updatedUser),
      token: sessionToken,
    };
  }
}
