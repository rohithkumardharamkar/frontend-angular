import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Content1Component } from '../main-page-2/content-1.component';
import { TestimonialsComponent } from '../testimonials/testimonials.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [Content1Component, TestimonialsComponent, CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  subscriptionMessage: string = '';
  errorMessage: string = '';
  showThankYouModal: boolean = false;
  faqs: FaqItem[] = [
  {
    question: 'How do I register my NGO on Altrusys?',
    answer: 'You can register your NGO by creating an account on Altrusys and submitting the required verification documents like registration certificates and identity proofs. Our team reviews your application to verify your nonprofit status before you can start fundraising.',
    isOpen: false
  },
  {
    question: 'What documents are required for NGO verification?',
    answer: 'Commonly required documents include your NGO registration certificate, PAN/TAN details, bank account information, and identity proof of authorized signatories. Additional documents may be requested to ensure full compliance.',
    isOpen: false
  },
  {
    question: 'How can my NGO create a fundraising campaign?',
    answer: 'Once verified, log in to your dashboard and click on "Create Campaign." Fill in the details about your cause, upload supporting documents, add images or videos, and set a fundraising goal. Submit it for review, and once approved, your campaign will go live.',
    isOpen: false
  },
  {
    question: 'Are there any fees for NGOs using Altrusys?',
    answer: 'Altrusys maintains transparency regarding any platform fees or transaction charges. These are clearly communicated during campaign setup. We strive to keep costs minimal to maximize funds for your cause.',
    isOpen: false
  },

  {
    question: 'What compliance and legal standards does Altrusys follow?',
    answer: 'Altrusys complies with relevant financial regulations, data protection laws, and payment security standards (such as PCI DSS). NGO activities on the platform are monitored to ensure ethical fundraising and proper use of funds.',
    isOpen: false
  }
];


  constructor(private http: HttpClient) {}

  onSubscribe(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    this.subscriptionMessage = '';
    this.errorMessage = '';
    this.showThankYouModal = false;

    if (name && email) {
      const payload = { name, email };

      this.http.post('http://127.0.0.1:4000/news-letter/', payload).subscribe({
        next: () => {
          this.subscriptionMessage = 'Thank you for subscribing to our newsletter!';
          this.showThankYouModal = true;
          form.reset();
        },
        error: (err) => {
          if (err.status === 409) {
            this.errorMessage = 'This email is already subscribed.';
          } else {
            this.errorMessage = 'Subscription failed. Please try again.';
          }
        }
      });
    } else {
      this.errorMessage = 'Please enter both name and email.';
    }
  }

  closeModal() {
    this.showThankYouModal = false;
  }

 
  toggleFaq(index: number): void {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
    
   
  }

  // Method to open all FAQs
  openAll(): void {
    this.faqs.forEach(faq => faq.isOpen = true);
  }

  // Method to close all FAQs
  closeAll(): void {
    this.faqs.forEach(faq => faq.isOpen = false);
  }

  
  
}
