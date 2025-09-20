export interface Event {
    id: string; 
    name: string;
    dateTime: Date;
    location: string;
    category: 'Conference' | 'Meetup' | 'Workshop'; 
    description?: string;
  }