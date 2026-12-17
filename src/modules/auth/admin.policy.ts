import { Policy } from '@nestjs/authorization';
import { Role, type User } from '../users/entities/user.entity.js';

//DECORATOR
@Policy()
export class AdminPolicy {
  manage(user: User | null) {
    return user?.role === Role.Admin;
  }
}
