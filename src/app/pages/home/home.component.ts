import { AfterViewChecked, Component, OnDestroy, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  NgForm,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, AfterViewChecked, OnDestroy {
  signUpForm: FormGroup;
  submitSuccess: boolean = false;
  currentStep = 0;

  constructor(private route: Router, private fb: FormBuilder) {
    // this.signUpForm = new FormGroup({
    //   email: new FormControl('', [Validators.required, Validators.email]),
    //   password: new FormControl('', [
    //     Validators.required,
    //     Validators.maxLength(12),
    //     Validators.minLength(6),
    //   ]),
    // });
    this.signUpForm = this.fb.group({
      step1: this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
      }),
      step2: this.fb.group({
        address: ['', Validators.required],
        city: ['', Validators.required],
      }),
      step3: this.fb.group({
        cardNumber: ['', [Validators.required, Validators.minLength(16)]],
        expiry: ['', Validators.required],
      }),
    });
  }
  ngOnDestroy(): void {
    console.log('Exiting from the Home Component');
  }
  ngAfterViewChecked(): void {
    const name = document.getElementById('name');
    if (name) {
      name.style.border = '2px solid blue';
    }
  }

  ngOnInit(): void {
    // this.signUpForm.get('step1')?.patchValue({
    //   name: 'John Doe',
    //   email: 'john@example.com',
    // });
  }

  // goToArticles() {
  //   this.route.navigate(['/home/articles']);
  // }

  // goToFunds() {
  //   this.route.navigate(['/home/funds']);
  // }

  // onSubmit(form: FormGroup) {
  //   console.log(form.get('email')?.value);
  //   console.log(form.get('password')?.value);
  //   if (form?.valid) {
  //     this.submitSuccess = true;
  //   }
  // }
  // showForm(form: FormGroup) {
  //   console.log(this.signUpForm);
  // }
  nextStep(): void {
    if (this.getCurrentStepGroup().valid) {
      this.currentStep++;
    }
  }

  prevStep(): void {
    this.currentStep--;
  }

  getCurrentStepGroup(): FormGroup {
    return this.signUpForm.get(`step${this.currentStep + 1}`) as FormGroup;
  }

  submit(): void {
    console.log(this.signUpForm);
    if (this.signUpForm.valid) {
      console.log('Form submitted:', this.signUpForm.value?.step1?.name);
    }
  }
}
