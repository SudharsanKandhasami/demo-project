import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html'
})

export class LoginComponent {
  userName: string;
  password: string;
  isSubmit = false;

  constructor(private router: Router,
    private spinner: NgxSpinnerService
  ) { }

  logIn(loginForm: NgForm) {
    if (loginForm.invalid) {
      return;
    }
    this.isSubmit = false;
    this.isSubmit = false;
    this.spinner.show();
    if (this.userName == 'Admin' && this.password == 'Admin@321') {
      this.hideSpinner();
      sessionStorage.setItem('UserName', this.userName);
      sessionStorage.setItem('IsLogin', 'Y');
      this.router.navigate(['/app/pages'])
    } else {
      this.hideSpinner();
      this.isSubmit = true;
    }
  }

  hideSpinner() {
    setTimeout(() => {
      this.spinner.hide();
    }, 3000);
  }
}
