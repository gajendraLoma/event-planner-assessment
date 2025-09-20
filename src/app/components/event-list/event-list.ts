import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog';
import { debounceTime } from 'rxjs/operators';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.html', 
  styleUrls: ['./event-list.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    ReactiveFormsModule,
    RouterLink
  ]
})
export class EventListComponent implements OnInit {
  events: Event[] = [];
  filteredEvents: Event[] = [];
  categoryFilter = new FormControl('');
  dateFrom = new FormControl<Date | null>(null);
  dateTo = new FormControl<Date | null>(null);
  searchTerm = new FormControl('');
  categories = ['Conference', 'Meetup', 'Workshop'];
  displayedColumns = ['name', 'dateTime', 'location', 'category', 'description', 'actions']; 

  constructor(private eventService: EventService, private dialog: MatDialog) {}

  ngOnInit() {
    this.eventService.events$.subscribe(events => {
      this.events = events;
      this.applyFilters();
    });
    this.categoryFilter.valueChanges.pipe(debounceTime(300)).subscribe(() => this.applyFilters());
    this.dateFrom.valueChanges.pipe(debounceTime(300)).subscribe(() => this.applyFilters());
    this.dateTo.valueChanges.pipe(debounceTime(300)).subscribe(() => this.applyFilters());
    this.searchTerm.valueChanges.pipe(debounceTime(300)).subscribe(() => this.applyFilters());
  }

  applyFilters() {
    let filtered = this.events;
    if (this.categoryFilter.value) {
      filtered = filtered.filter(e => e.category === this.categoryFilter.value);
    }
    if (this.dateFrom.value) {
      filtered = filtered.filter(e => new Date(e.dateTime) >= this.dateFrom.value!);
    }
    if (this.dateTo.value) {
      filtered = filtered.filter(e => new Date(e.dateTime) <= this.dateTo.value!);
    }
    if (this.searchTerm.value) {
      const term = this.searchTerm.value.toLowerCase();
      filtered = filtered.filter(e => e.name.toLowerCase().includes(term) || e.location.toLowerCase().includes(term));
    }
    this.filteredEvents = filtered;
  }

  deleteEvent(id: string) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { message: 'Are you sure you want to delete this event?' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.eventService.deleteEvent(id);
      }
    });
  }
}