import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Event } from '../models/event.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private eventsKey = 'events'; 
  private eventsSubject = new BehaviorSubject<Event[]>(this.loadFromLocalStorage());

  events$ = this.eventsSubject.asObservable();

  private loadFromLocalStorage(): Event[] {
  
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(this.eventsKey);
      return stored ? JSON.parse(stored).map((e: any) => ({ ...e, dateTime: new Date(e.dateTime) })) : [];
    }
    return []; 
  }

  private saveToLocalStorage(events: Event[]) {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(this.eventsKey, JSON.stringify(events));
    }
  }

  getEvents(): Event[] {
    return this.eventsSubject.value;
  }

  addEvent(event: Event) {
    const newEvent = { ...event, id: uuidv4() };
    const updated = [...this.eventsSubject.value, newEvent];
    this.eventsSubject.next(updated);
    this.saveToLocalStorage(updated);
  }

  updateEvent(updatedEvent: Event) {
    const updated = this.eventsSubject.value.map(e => e.id === updatedEvent.id ? updatedEvent : e);
    this.eventsSubject.next(updated);
    this.saveToLocalStorage(updated);
  }

  deleteEvent(id: string) {
    const updated = this.eventsSubject.value.filter(e => e.id !== id);
    this.eventsSubject.next(updated);
    this.saveToLocalStorage(updated);
  }
}