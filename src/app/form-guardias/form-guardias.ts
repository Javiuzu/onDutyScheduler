import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MultipleDatesComponent } from 'ngx-multiple-dates';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-form-guardias',
  standalone: true,
  imports: [ MatButtonModule, ReactiveFormsModule, MatFormFieldModule, MatDatepickerModule, MatNativeDateModule,
    MatInputModule, MultipleDatesComponent, MatDatepickerModule, MatSelectModule],
  templateUrl: './form-guardias.html',
  styleUrl: './form-guardias.css',
})
export class FormGuardiasComponent {

  options = [
    { value: 'January', viewValue: 'Enero' },
    { value: 'February', viewValue: 'Febrero' },
    { value: 'March', viewValue: 'Marzo' },
    { value: 'April', viewValue: 'Abril' },
    { value: 'May', viewValue: 'Mayo' },
    { value: 'June', viewValue: 'Junio' },
    { value: 'July', viewValue: 'Julio' },
    { value: 'August', viewValue: 'Agosto' },
    { value: 'September', viewValue: 'Septiembre' },
    { value: 'October', viewValue: 'Octubre' },
    { value: 'November', viewValue: 'Noviembre' },
    { value: 'December', viewValue: 'Diciembre' }
  ];

  form = new FormGroup({
    name: new FormControl<string>('', [Validators.required]),
    month: new FormControl<string>('', [Validators.required]),
    numeroGuardias: new FormControl<number>(0, [Validators.required, Validators.min(1)]),
    excludedDates: new FormControl<Date[]>([], [Validators.required])
  });
}
