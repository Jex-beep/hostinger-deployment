import { Component, signal, OnInit, inject } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  protected readonly title = signal('mj-quality-cars');

  private router = inject(Router);

  ngOnInit() {
    // 1️⃣ Dynamically add GA script
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-R5W1YYRC92'; // your GA ID
    script.async = true;
    document.head.appendChild(script);

    // 2️⃣ Initialize GA
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).gtag = function(...args: any[]) {
      (window as any).dataLayer.push(args);
    };
    (window as any).gtag('js', new Date());
    (window as any).gtag('config', 'G-R5W1YYRC92');

    // 3️⃣ Track SPA route changes
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        (window as any).gtag('config', 'G-R5W1YYRC92', {
          page_path: event.urlAfterRedirects
        });
        console.log('GA page view:', event.urlAfterRedirects); // debug
      }
    });
  }
}
