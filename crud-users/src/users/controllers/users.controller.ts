import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { UsersService } from "../services/users.service";

@Controller('users')
export class UsersController{
    constructor(private readonly userService: UsersService){}

    @Post()
    create (@Body() body: {name:string; email:string}){
        return this.userService.create(body)
    }

    @Get()
    findAll(){
        return this.userService.findAll()
    }

    @Get(':id')
    finOne(@Param('id') id: number){
        return this.userService.findOne(Number(id));
    }

    @Put(':id')
    update(@Param('id') id:number, @Body() body: {name:string; email:string }){
        return this.userService.update(Number(id), body)
    }

    @Delete(':id')
    remove(@Param('id') id:number){
        return this.userService.remove(Number(id));
    }
}