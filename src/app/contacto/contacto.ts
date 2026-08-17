import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  private fb = inject(FormBuilder);

  suscripcionForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]]
  });

  enviar() {
    if (this.suscripcionForm.valid) {
      alert('¡Suscripción exitosa!');
      this.suscripcionForm.reset();
    } else {
      this.suscripcionForm.markAllAsTouched();
    }
  }
}