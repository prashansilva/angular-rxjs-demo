import { Component } from '@angular/core';
import {AbstractControl, AsyncValidatorFn, FormBuilder, ValidationErrors, Validators} from "@angular/forms";
import {ApiService} from "../../../core/api.service";
import {map, Observable} from "rxjs";

@Component({
  selector: 'app-async-form-demo',
  templateUrl: './async-form-demo.component.html',
  styleUrls: ['./async-form-demo.component.scss']
})
export class AsyncFormDemoComponent {
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email], [this.emailTakenValidator()]]
  });

  constructor(private fb: FormBuilder, private api: ApiService) {}

  emailTakenValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      return this.api.isEmailTaken(control.value || '').pipe(
        map(taken => (taken ? { emailTaken: true } : null))
      );
    };
  }

  submit() { if (this.form.valid) alert('Form valid! ' + JSON.stringify(this.form.value))};
}
