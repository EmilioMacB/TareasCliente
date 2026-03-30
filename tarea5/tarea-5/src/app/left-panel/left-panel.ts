import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-left-panel',
  standalone: true,
  templateUrl: './left-panel.html',
  styleUrls: ['./left-panel.scss']
})
export class LeftPanelComponent {
  obras: string[] = [
    'Genji Monogatari',
    'Kojiki',
    'El País de Nieve',
    'Indigno de ser humano',
    'Kokoro'
  ];

  @Input() seleccionActual: string | null = null;
  @Output() elementoClickeado = new EventEmitter<string>();

  seleccionar(obra: string) {
    this.elementoClickeado.emit(obra);
  }
}