import { inject, signal } from '@angular/core';
import { User } from '../types/user';
import { Api } from '../services/api';
import { ToastrService } from 'ngx-toastr';

export class UserStore {
  users = signal<User[]>([]);
  toaster = inject(ToastrService);
  api = inject(Api);

  constructor() {
    this.loadUsers();
  }

  loadUsers() {
    this.api.getUsers().subscribe((users) => {
      this.users.set(users);
    });
  }

  addUser(user: User) {
    this.api.addUser(user).subscribe((result) => {
      console.log(result);
      this.users.update((users) => {
        // Return a new array that includes all previous users plus the new one.
        // Ensures Angular’s signal change detection picks it up properly.
        // .. spread operator - create a new array that contains:all the existing users, plus the new user appended at the end.
        user.id = result.id;
        return [...users, user];
      });
      // user.id = (this.users().length + 1).toString();
      this.toaster.success('User Added');
    });
  }

  updateUser(user: User) {
    this.api.updateUser(user).subscribe((result) => {
      this.users.update((users) => {
        return users.map((u) => {
          if (u.id === user.id) {
            return user;
          }
          return u;
        });
      });
      this.toaster.success('User Updated');
    });
  }

  deleteUser(user: User) {
    this.api.deleteUser(user).subscribe(() => {
      this.users.update((users) => {
        return users.filter((u) => u.id != user.id);
      });
      this.toaster.success('User Deleted');
    });
  }
}
