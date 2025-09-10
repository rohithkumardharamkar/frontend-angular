import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Form, FormGroup, FormGroupName, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-send-message',
  imports: [FormsModule,CommonModule],
  templateUrl: './send-message.component.html',
  styleUrl: './send-message.component.css'
})
export class SendMessageComponent {

}
