import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-demo.html',
  styleUrl: './template-demo.css'
})
export class TemplateDemo {
  title = 'Template Driven Demo';
  username = '';
  email = '';
  password = '';
  role = '';
  gender = '';
  status = '';
  comments = '';
  submitted = false;
  showSuccess = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.submitted = true;
      this.showSuccess = true;

      setTimeout(() => {
        this.showSuccess = false;
      }, 5000);

      console.log('Template Form Submitted:', form.value);
    }
  }
}
