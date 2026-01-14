import { Injectable } from '@nestjs/common';


export enum Role {
  INTERN = 'INTERN',
  ENGINEER = 'ENGINEER',
  ADMIN = 'ADMIN',
}

export interface User{
    name: string;
    email: string;
    role: Role
}
@Injectable()
export class UsersService {
private users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    role: "admin",
  },
  {
    id: 2,
    name: "Brian Smith",
    email: "brian.smith@example.com",
    role: "INTERN",
  },
  {
    id: 3,
    name: "Chantal Mbarga",
    email: "chantal.mbarga@example.com",
    role: "editor",
  },
  {
    id: 4,
    name: "Daniel Nguemo",
    email: "daniel.nguemo@example.com",
    role: "viewer",
  },
  {
    id: 5,
    name: "Estelle Kone",
    email: "estelle.kone@example.com",
    role: "support",
  },
];



findAll( role?: Role){
    if(role){
        return this.users.filter(user => user.role === role)
    }
    return this.users
}
findOne(id:number){
    const user = this .users.find(user=> user.id === id)
    return user
}

create(user: User){
    const usersByHighestId= [...this.users].sort((a,b)=>b.id - a.id)
    const newUser = {
        id: usersByHighestId[0].id + 1,
        ...user
    }
this.users.push(newUser)
return user
}

update(id: number, updatedUser?:User){
    this.users = this.users.map(user => {
        if(user.id === id){
            return {...user, ...(updatedUser || {})}
        }
        return user
    })
    return this.findOne(id)
}
delete(id: number){
    const removedUser = this.findOne(id)
    this.users = this.users.filter(user => user.id !== id)
    return removedUser
}

}
