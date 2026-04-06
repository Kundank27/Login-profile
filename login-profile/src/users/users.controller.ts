import {
    Body,
    Controller,
    Get,
    Headers,
    Post,
    Put,
    UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    private sanitizeUser(user) {
        if (!user) {
            return null;
        }

        const { password, ...safeUser } = user;
        return safeUser;
    }

    private extractToken(authorization?: string) {
        if (!authorization) {
            return null;
        }

        const [scheme, token] = authorization.split(' ');
        if (scheme === 'Bearer' && token) {
            return token;
        }

        return authorization;
    }

    private async requireUser(authorization?: string) {
        const token = this.extractToken(authorization);

        if (!token) {
            throw new UnauthorizedException('Missing authorization token');
        }

        const user = await this.usersService.findBySessionToken(token);

        if (!user) {
            throw new UnauthorizedException('Session expired');
        }

        return user;
    }

    @Get('profile')
    async getProfile(@Headers('authorization') authorization?: string) {
        const user = await this.requireUser(authorization);
        return this.sanitizeUser(user);
    }

    @Put('update')
    async update(
        @Headers('authorization') authorization: string,
        @Body() body,
    ) {
        const user = await this.requireUser(authorization);
        const updated = await this.usersService.updateById(user.id, {
            name: body.name ?? user.name,
            bio: body.bio ?? user.bio,
            profilePic: body.profilePic ?? user.profilePic,
        });

        return this.sanitizeUser(updated);
    }

    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, cb) => {
                    const name = Date.now() + '-' + file.originalname;
                    cb(null, name);
                },
            }),
        }),
    )
    async uploadFile(
        @Headers('authorization') authorization: string,
        @UploadedFile() file: Express.Multer.File,
    ) {
        const user = await this.requireUser(authorization);
        const updated = await this.usersService.updateById(user.id, {
            profilePic: file.filename,
        });

        return {
            message: 'File uploaded successfully',
            filename: file.filename,
            user: this.sanitizeUser(updated),
        };
    }
}
