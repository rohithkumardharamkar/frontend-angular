import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      image: 'assets/user1.jpg',
      text: "Ketto's commitment to innovation sets it apart from other crowdfunding platforms. The transparency and user-friendly interface make fundraising effortless.",
      rating: 5
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      image: 'assets/user2.jpg',
      text: "What I love most about Ketto is its sense of community. It's inspiring to see how people come together to support meaningful causes and make a real difference.",
      rating: 5
    },
    {
      id: 3,
      name: 'Anita Desai',
      image: 'user.png',
      text: "Ketto's platform is not just about raising funds; it's about storytelling. I was able to share my cause effectively and connect with donors on a personal level.",
      rating: 5
    },
    {
      id: 4,
      name: 'Vikram Singh',
      image: 'user.png',
      text: "The customer support team at Ketto is exceptional. They guided me through every step of my fundraising journey and helped me reach my goal successfully.",
      rating: 5
    },
    {
      id: 5,
      name: 'Meera Patel',
      image: 'logo.png',
      text: "I've used multiple crowdfunding platforms, but Ketto stands out with its robust features, security, and genuine commitment to social causes.",
      rating: 5
    },
    {
      id: 6,
      name: 'Arjun Reddy',
      image: 'assets/user6.jpg',
      text: "The analytics and reporting features on Ketto helped me track my campaign performance and engage with my supporters more effectively.",
      rating: 5
    }
  ];

  currentSlide = 0;
  autoSlideInterval: any;
  autoSlideDelay = 2000; // 10 seconds

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, this.autoSlideDelay);
  }

  stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }

  pauseAutoSlide(): void {
    this.stopAutoSlide();
  }

  resumeAutoSlide(): void {
    this.startAutoSlide();
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.testimonials.length;
  }

  getVisibleTestimonials(): any[] {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (this.currentSlide + i) % this.testimonials.length;
      visible.push(this.testimonials[index]);
    }
    return visible;
  }

  getStarArray(rating: number): number[] {
    return Array(rating).fill(0).map((_, i) => i);
  }

   showThankYouModal = false;

  // Called after successful newsletter subscription
  onSubscribeSuccess() {
    this.showThankYouModal = true;

    // Optional: Auto-close after 4 seconds
    setTimeout(() => this.showThankYouModal = false, 4000);
  }

  closeThankYouModal() {
    this.showThankYouModal = false;
  }
}
