import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ChildEvent } from '../child-event/child-event';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-parent-form',
  standalone: true,
  imports: [ReactiveFormsModule, ChildEvent],
  templateUrl: './parent-form.html',
  styleUrl: './parent-form.scss'
})
export class ParentForm {
  form: FormGroup;
  mensaje: string = '';

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      edad: ['', Validators.required]
    });
  }

  recibirEvento(mensaje: string) {
    this.mensaje = mensaje;
  }
}
