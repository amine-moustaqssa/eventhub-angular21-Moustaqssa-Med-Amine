
import { Component, input, output } from '@angular/core';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { EventModel } from '../models/event.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-card',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css'
})
export class EventCard {

  // Recevoir un événement depuis EventList
  event = input.required<EventModel>();

  // Recevoir l'état du favori
  isFavorite = input(false);

  // Envoyer l'identifiant au parent lorsqu'on clique
  favoriteToggle = output<number>();

  toggleFavorite() {
    this.favoriteToggle.emit(this.event().id);
  }
}
