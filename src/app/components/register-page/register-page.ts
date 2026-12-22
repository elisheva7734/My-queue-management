import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-register-page',
  styleUrl: './register-page.css',
  templateUrl: './register-page.html',
})
export class RegisterPage {

  isNewUser: boolean = true;

  newUserData={
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  existingUserData = {
  username: '',
  password: ''
  };

  switchMode(isNewUser: boolean) {
    this.isNewUser = isNewUser;
  }

DeletesDataFromForm(){
  if(this.isNewUser){
    this.newUserData={
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  }}
  else{
  this.existingUserData = {
  username: '',
  password: ''
  }
}
}

  submitForm(formData: NgForm) {
    if (this.isNewUser) {
    console.log('Registering new user:', formData.value);
    this.DeletesDataFromForm();
    }
     else {
      console.log('Logging in existing user:', formData.value);
    this.DeletesDataFromForm();
    }
  }
}
