import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [CommonModule, IonicModule, ReactiveFormsModule],
})
export class LoginPage {

  errorMsg = '';

  form = this.fb.group({
    email: ['eve.holt@reqres.in', [Validators.required, Validators.email]],
    password: ['cityslicka', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  login() {
    if (this.form.invalid) {
      this.errorMsg = 'Formulario inválido';
      return;
    }

    const email = this.form.get('email')!.value!;
    const password = this.form.get('password')!.value!;

    this.auth.login({ email, password }).subscribe({
      next: () => this.router.navigateByUrl('/home'),
      error: () => this.errorMsg = 'Credenciales incorrectas'
    });
  }
}
