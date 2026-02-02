import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MultipleDatesComponent } from 'ngx-multiple-dates';

@Component({
  selector: 'app-form-guardias',
  standalone: true,
  imports: [MatButtonModule, ReactiveFormsModule, MatFormFieldModule, MatDatepickerModule, MatNativeDateModule,
    MatInputModule, MultipleDatesComponent, MatDatepickerModule],
  templateUrl: './form-guardias.html',
  styleUrl: './form-guardias.css',
})
export class FormGuardiasComponent {

  form = new FormGroup({
    name: new FormControl<string>('', [Validators.required]),
    numeroGuardias: new FormControl<number>(0, [Validators.required, Validators.min(1)]),
    excludedDates: new FormControl<Date[]>([], [Validators.required])
  });
}
