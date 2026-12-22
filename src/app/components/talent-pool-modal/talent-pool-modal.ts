import { Component, EventEmitter, Output } from '@angular/core';
import { Button } from '../button/button';
import { InputField } from '../input/input';

@Component({
  imports: [Button, InputField],
  selector: 'app-talent-pool-modal',
  styleUrl: './talent-pool-modal.css',
  templateUrl: './talent-pool-modal.html',
})
export class TalentPoolModal {
  firstName = '';
  lastName = '';
  email = '';
  phone = '';

  @Output() closed = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }>();

  close() {
    this.closed.emit();
  }

  submit(event: Event) {
    event.preventDefault();
    this.emitSubmission();
  }

  submitFromButton() {
    this.emitSubmission();
  }

  private emitSubmission() {
    this.submitted.emit({
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      phone: this.phone,
    });
    this.close();
  }
}
