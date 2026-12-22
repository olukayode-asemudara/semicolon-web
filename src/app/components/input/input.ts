import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-input',
  styleUrl: './input.css',
  templateUrl: './input.html',
})
export class InputField {
  @Input() label = '';
  @Input() inputType = 'text';
  @Input() inputPlaceholder = '';
  @Input() inputValue = '';
  @Output() inputValueChange = new EventEmitter<string>();

  write(value: string) {
    this.inputValue = value;
    this.inputValueChange.emit(value);
  }
}
