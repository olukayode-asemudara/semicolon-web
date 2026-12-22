import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
})
export class Button {
  @Input() text = 'button text';
  @Input() buttonClass = '';
  @Input() href = '';
  @Output() pressed = new EventEmitter<void>();
}
