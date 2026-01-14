import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { Role, UsersService } from './users.service';

@Controller('users')
export class UsersController {
constructor(
    private usersService: UsersService
){}

    @Get()
    findAll(@Query('role') role?: Role){
        return this.usersService.findAll(role)
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.usersService.findOne(+id)
    }

    @Post()
    createUser(@Body() user:{ name: string; email: string; role: Role }){
        return this.usersService.create(user)
    }

    @Patch(':id')
    updateUser(@Param('id') id: string, @Body() userUpdtae: {name: string; email: string; role: Role}){
        return this.usersService.update(+id, userUpdtae);
    }

    @Delete(':id')
    deleteUser(@Param('id') id: string){
        return this.usersService.delete(+id);
    }
 
}

