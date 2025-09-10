import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ngo-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ngo-chat.component.html',
  styleUrls: ['./ngo-chat.component.css']
})
export class NgoChatComponent {
  currentUser = 'donor123';
  newMessage = '';
  messages: any[] = [
    { sender: 'ngo456', text: 'Hello! How can we assist you?', timestamp: new Date() },
    { sender: 'donor123', text: 'I want to contribute to your campaign.', timestamp: new Date() }
  ];

  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.messages.push({
      sender: this.currentUser,
      text: this.newMessage,
      timestamp: new Date()
    });

    this.newMessage = '';
  }
}
