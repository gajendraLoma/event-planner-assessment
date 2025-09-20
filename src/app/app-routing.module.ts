import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EventListComponent } from './components/event-list/event-list';
import { AddEventComponent } from './components/add-event/add-event';
import { EditEventComponent } from './components/edit-event/edit-event';

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: '<p>Profile Page (Under Construction) - Loaded at {{ timestamp }}</p>',
  styles: ['p { padding: 20px; }']
})
export class ProfileComponent {
  timestamp = new Date().toISOString();
}

export const routes: Routes = [
  { path: 'events', component: EventListComponent, pathMatch: 'full' },
  { path: 'events/new', component: AddEventComponent },
  { path: 'events/:id/edit', component: EditEventComponent },
  { path: 'profile', component: ProfileComponent },
  { path: '', redirectTo: '/events', pathMatch: 'full' },
  { path: '**', redirectTo: '/events' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
  constructor() {
    console.log('AppRoutingModule loaded with routes:', routes);
  }
}