import { Component, OnInit, ViewChild } from '@angular/core';
import { MediaMatcher } from '@angular/cdk/layout';
import { MatSidenav } from '@angular/material/sidenav';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router'; 
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatMenuModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  mobileQuery: MediaQueryList;

  constructor(media: MediaMatcher, private router: Router) {
    this.mobileQuery = media.matchMedia('(max-width: 768px)');
  }

  ngOnInit() {
    this.mobileQuery.addEventListener('change', () => {
      if (this.mobileQuery.matches) {
        this.sidenav.close();
      } else {
        this.sidenav.open();
      }
    });


    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event: any) => {
      console.log('Navigation successful to:', event.urlAfterRedirects);
    });
  }

  onNavClick(url: string) {
    this.router.navigate([url]).then(success => {
      if (!success) {
        console.error(`Navigation to ${url} failed`);
      }
    }).catch(err => console.error('Navigation error:', err));
  }
}