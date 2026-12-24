
import { Component, signal, computed } from '@angular/core';
import { EventModel } from '../models/event.model';
import { EventCard } from '../event-card/event-card';
import { EVENTS } from '../models/events.data';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {
events = signal<EventModel[]>(EVENTS);
  
  selectedCategory = signal<string>('Tous');
  filteredEvents = computed(() => {

  const category = this.selectedCategory();

  if (category === 'Tous') {
    return this.events();
  }

  return this.events().filter(
    event => event.category === category
  );

});
  favoriteIds = signal<number[]>([]);

  toggleFavorite(eventId: number) {

    this.favoriteIds.update(ids => {

      if (ids.includes(eventId)) {
        return ids.filter(id => id !== eventId);
      }

      return [...ids, eventId];

    });

  }
onCategoryChange(event: Event) {

  const category = (event.target as HTMLSelectElement).value;

  this.selectedCategory.set(category);

}
}
