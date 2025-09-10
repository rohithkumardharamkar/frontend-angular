import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-content-1',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule],
  templateUrl: './content-1.component.html',
  styleUrl: './content-1.component.css'
})
export class Content1Component implements OnInit, OnDestroy {

  private subscriptions: Subscription[] = [];

  raiseSteps = [
    {
      icon: 'fas fa-user-plus',
      title: 'Register & Verify',
      description: 'Complete your organization profile with legal documentation and verification to establish credibility and trust with potential donors.'
    },
    {
      icon: 'fas fa-bullhorn',
      title: 'Create Compelling Campaigns',
      description: 'Design impactful fundraising campaigns with detailed project descriptions, transparent budgets, and clear impact goals.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Track & Manage Funds',
      description: 'Monitor donations in real-time, communicate with supporters, and securely withdraw funds with detailed reporting.'
    }
  ];

  contributeSteps = [
    {
      icon: 'fas fa-search',
      title: 'Discover Verified Causes',
      description: 'Browse authenticated campaigns across education, healthcare, environment, and social causes with complete transparency.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Contribute Securely',
      description: 'Make one-time or recurring donations through secure payment gateways with multiple payment options and fraud protection.'
    },
    {
      icon: 'fas fa-eye',
      title: 'Track Your Impact',
      description: 'Receive detailed updates on fund utilization, project progress, and real measurable outcomes from your contributions.'
    }
  ];

  features = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Bank-Grade Security',
      description: 'Advanced encryption, secure payment processing, and fraud detection systems protect every transaction and personal data.'
    },
    {
      icon: 'fas fa-chart-pie',
      title: 'Complete Transparency',
      description: 'Real-time fund tracking, detailed expense reports, and impact metrics provide full visibility into how donations are used.'
    },
    {
      icon: 'fas fa-certificate',
      title: 'Verified Organizations',
      description: 'Rigorous verification process including legal documentation, financial audits, and impact assessment reviews.'
    },
    {
      icon: 'fas fa-users',
      title: 'Community Network',
      description: 'Connect with like-minded donors, share experiences, and collaborate on larger community impact initiatives.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile-First Platform',
      description: 'Seamless experience across all devices with intuitive mobile apps for iOS and Android platforms.'
    },
    {
      icon: 'fas fa-headset',
      title: '24/7 Support',
      description: 'Dedicated customer support team available round-the-clock to assist with donations, campaigns, and technical issues.'
    },
    {
      icon: 'fas fa-globe',
      title: 'Global Reach',
      description: 'Support causes worldwide with multi-currency support, international payment processing, and local compliance.'
    },
    {
      icon: 'fas fa-analytics',
      title: 'Impact Analytics',
      description: 'Comprehensive dashboards showing measurable outcomes, beneficiary statistics, and long-term project success metrics.'
    }
  ];

  currentFeatureIndex = 0;
  private autoRotateSubscription?: Subscription;

  // Stats from API
  ngoCount: number = 0;
  campaignCount: number = 0;
  donorCount: number = 0;

  // Loading state
  isLoading: boolean = true;
  statsError: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchStats();
    this.startAutoRotation();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.autoRotateSubscription) {
      this.autoRotateSubscription.unsubscribe();
    }
  }

  /**
   * Fetch statistics from the API
   */
  fetchStats(): void {
    this.isLoading = true;
    this.statsError = false;

    const statsSubscription = this.http.get<any>('http://127.0.0.1:5000/ngos/stats').subscribe({
      next: (data) => {
        console.log(data);
        
        console.log('Fetched Stats:', data);
        this.animateCount('ngoCount', data[0].total_ngos || 0);
        this.animateCount('campaignCount', data[0].total_campaigns);
        this.animateCount('donorCount', data[0].total_donors);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching stats:', error);
        this.statsError = true;
        this.isLoading = false;
        // Use fallback values
        this.animateCount('ngoCount', 0);
        this.animateCount('campaignCount', 0);
        this.animateCount('donorCount', 0);
      }
    });

    this.subscriptions.push(statsSubscription);
  }

  /**
   * Animate counter numbers with easing
   */
  animateCount(property: 'ngoCount' | 'campaignCount' | 'donorCount', target: number): void {
    const duration = 2000; // 2 seconds
    const frameRate = 60; // 60fps
    const totalFrames = Math.round(duration / (1000 / frameRate));
    const easeOutQuad = (t: number): number => t * (2 - t);
    
    let frame = 0;
    const countUp = () => {
      frame++;
      const progress = easeOutQuad(frame / totalFrames);
      const currentCount = Math.round(progress * target);
      
      this[property] = currentCount;
      
      if (frame < totalFrames) {
        requestAnimationFrame(countUp);
      } else {
        this[property] = target;
      }
    };
    
    countUp();
  }

  /**
   * Navigate to next feature in carousel
   */
  nextFeature(): void {
    const maxIndex = Math.max(0, this.features.length - this.getVisibleCount());
    this.currentFeatureIndex = this.currentFeatureIndex >= maxIndex ? 0 : this.currentFeatureIndex + 1;
  }

  /**
   * Navigate to previous feature in carousel
   */
  prevFeature(): void {
    const maxIndex = Math.max(0, this.features.length - this.getVisibleCount());
    this.currentFeatureIndex = this.currentFeatureIndex <= 0 ? maxIndex : this.currentFeatureIndex - 1;
  }

  /**
   * Set specific feature index
   */
  setFeatureIndex(index: number): void {
    const maxIndex = Math.max(0, this.features.length - this.getVisibleCount());
    this.currentFeatureIndex = Math.min(index, maxIndex);
  }

  /**
   * Get visible features based on screen size
   */
  getVisibleFeatures() {
    const visibleCount = this.getVisibleCount();
    const endIndex = Math.min(this.currentFeatureIndex + visibleCount, this.features.length);
    return this.features.slice(this.currentFeatureIndex, endIndex);
  }

  /**
   * Get number of visible features based on viewport
   */
  private getVisibleCount(): number {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }
    return 3; // Default for SSR
  }

  /**
   * Start auto-rotation of features
   */
  private startAutoRotation(): void {
    this.autoRotateSubscription = interval(5000).subscribe(() => {
      this.nextFeature();
    });
  }

  /**
   * Stop auto-rotation (called on user interaction)
   */
  stopAutoRotation(): void {
    if (this.autoRotateSubscription) {
      this.autoRotateSubscription.unsubscribe();
    }
  }

  /**
   * Restart auto-rotation after user interaction
   */
  restartAutoRotation(): void {
    this.stopAutoRotation();
    setTimeout(() => {
      this.startAutoRotation();
    }, 10000); // Restart after 10 seconds
  }

  /**
   * Handle manual navigation clicks
   */
  onManualNavigation(direction: 'next' | 'prev'): void {
    this.stopAutoRotation();
    if (direction === 'next') {
      this.nextFeature();
    } else {
      this.prevFeature();
    }
    this.restartAutoRotation();
  }

  /**
   * Handle indicator clicks
   */
  onIndicatorClick(index: number): void {
    this.stopAutoRotation();
    this.setFeatureIndex(index);
    this.restartAutoRotation();
  }

  /**
   * Check if we can navigate to next
   */
  canNavigateNext(): boolean {
    const maxIndex = Math.max(0, this.features.length - this.getVisibleCount());
    return this.currentFeatureIndex < maxIndex;
  }

  /**
   * Check if we can navigate to previous
   */
  canNavigatePrev(): boolean {
    return this.currentFeatureIndex > 0;
  }

  /**
   * Get progress percentage for loading animations
   */
  getProgressPercentage(current: number, target: number): number {
    return target > 0 ? Math.round((current / target) * 100) : 0;
  }

  /**
   * Retry fetching stats if there was an error
   */
  retryFetchStats(): void {
    this.fetchStats();
  }

  /**
   * Format large numbers with proper suffixes
   */
  formatNumber(num: number): string {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  /**
   * Handle window resize for responsive carousel
   */
  onWindowResize(): void {
    // Adjust current index if needed when screen size changes
    const maxIndex = Math.max(0, this.features.length - this.getVisibleCount());
    if (this.currentFeatureIndex > maxIndex) {
      this.currentFeatureIndex = maxIndex;
    }
  }
}