
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';

import { EVENTS } from '../models/events.data';

@Component({
  selector: 'app-event-details',
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails {

  private route = inject(ActivatedRoute);

  // Récupérer l'identifiant depuis l'URL
  eventId = Number(this.route.snapshot.paramMap.get('id'));

  // Rechercher l'événement correspondant
  event = EVENTS.find(e => e.id === this.eventId);

}
