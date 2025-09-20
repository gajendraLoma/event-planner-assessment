

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EventService } from '../../services/event.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input'; 
import { MatSelectModule } from '@angular/material/select'; 
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core'; 
import { MatButtonModule } from '@angular/material/button'; 
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'; 



@Component({
  selector: 'app-edit-event',
  templateUrl: './edit-event.html',
  styleUrls: ['./edit-event.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule, MatButtonModule]
})
export class EditEventComponent implements OnInit {
  eventForm: FormGroup;
  categories = ['Conference', 'Meetup', 'Workshop'];
  eventId: string;

  constructor(private fb: FormBuilder, private eventService: EventService, private route: ActivatedRoute, private router: Router) {
    this.eventId = this.route.snapshot.paramMap.get('id')!;
    this.eventForm = this.fb.group({
      id: [this.eventId],
      name: ['', Validators.required],
      dateTime: [null, Validators.required],
      location: ['', Validators.required],
      category: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    const event = this.eventService.getEvents().find(e => e.id === this.eventId);
    if (event) {
      this.eventForm.patchValue(event);
    } else {
      this.router.navigate(['/events']); 
    }
  }

  onSubmit() {
    if (this.eventForm.valid) {
      this.eventService.updateEvent(this.eventForm.value);
      this.router.navigate(['/events']);
    }
  }
}