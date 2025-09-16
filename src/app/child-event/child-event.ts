import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child-event',
  standalone: true,
  templateUrl: './child-event.html',
  styleUrl: './child-event.scss'
})
export class ChildEvent {
  @Output() eventoPersonalizado = new EventEmitter<string>();

  emitirEvento() {
    this.eventoPersonalizado.emit('¡Evento emitido desde el componente hijo!');
  }
}
