import { Role } from "../users.service";

export class CreateUserDto {
   
        name: string;
        email: string;
        role: Role
    }