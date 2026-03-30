import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-right-panel',
  standalone: true,
  templateUrl: './right-panel.html',
  styleUrls: ['./right-panel.scss']
})
export class RightPanelComponent {
  @Input() elemento: string | null = null;
  @Output() limpiarClickeado = new EventEmitter<void>();

  limpiar() {
    this.limpiarClickeado.emit();
  }
}