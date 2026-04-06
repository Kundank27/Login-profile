import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';


@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private repo: Repository<User>,
    ) { }

    async create(user) {
        return await this.repo.save(user);
    }

    async findByEmail(email) {
        return await this.repo.findOne({ where: { email } });
    }

    async findById(id: number) {
        return await this.repo.findOne({ where: { id } });
    }

    async findBySessionToken(sessionToken: string) {
        return await this.repo.findOne({ where: { sessionToken } });
    }

    async update(email, data) {
        await this.repo.update({ email }, data);
        return await this.findByEmail(email); // return updated user
    }

    async updateById(id: number, data) {
        await this.repo.update({ id }, data);
        return await this.findById(id);
    }

    async updateSessionToken(id: number, sessionToken: string) {
        await this.repo.update({ id }, { sessionToken });
        return await this.findById(id);
    }
}
