import { Component, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UserStore } from './app/store/user-store';
import { User } from './app/types/user';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr, ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app/app.html',
})
export class App {
  name = 'Angular';
  formBuilder = inject(FormBuilder);
  toaster = inject(ToastrService);
  userForm!: FormGroup;
  userStore: UserStore;
  selectedUser!: User | null;

  constructor() {
    this.userForm = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      age: ['', Validators.required],
      gender: ['', Validators.required],
    });
    this.userStore = new UserStore();
  }

  save() {
    if (this.userForm.invalid) {
      this.toaster.error('Provide all required field');
      return;
    }
    let formValues = this.userForm.value;
    console.log(formValues);
    if (this.selectedUser) {
      // Update
      formValues.id = this.selectedUser.id;
      this.userStore.updateUser(formValues);
    } else {
      this.userStore.addUser(formValues);
    }
    this.clearForm();
  }

  clearForm() {
    this.userForm.reset();
    this.selectedUser = null;
  }

  editUser(user: User) {
    this.userForm.patchValue(user);
    this.selectedUser = user;
  }

  deleteUser(user: User) {
    this.userStore.deleteUser(user);
  }
}

bootstrapApplication(App, {
  providers: [provideHttpClient(), provideToastr(), provideAnimations()],
});
