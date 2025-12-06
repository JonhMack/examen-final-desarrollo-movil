import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [IonicModule, ReactiveFormsModule],
  templateUrl: './profile.page.html'
})
export class ProfilePage {
  profileForm = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
    apellido: new FormControl('', [Validators.required]),
    correo: new FormControl('', [Validators.required, Validators.email])
  });

  onSubmit() {
    if (this.profileForm.invalid) {
      console.log('Perfil inválido', this.profileForm.value);
      return;
    }
    console.log('Perfil valores:', this.profileForm.value);
  }
}


