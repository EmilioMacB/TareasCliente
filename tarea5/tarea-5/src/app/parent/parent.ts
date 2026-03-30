import { Component } from '@angular/core';
// Importamos apuntando a los nombres exactos de tus archivos .ts (sin la extensión)
import { LeftPanelComponent } from '../left-panel/left-panel';
import { RightPanelComponent } from '../right-panel/right-panel';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [LeftPanelComponent, RightPanelComponent],
  templateUrl: './parent.html',
  styleUrls: ['./parent.scss']
})
export class ParentComponent {
  elementoSeleccionado: string | null = null;

  alSeleccionarElemento(elemento: string) {
    this.elementoSeleccionado = elemento;
  }

  alLimpiarSeleccion() {
    this.elementoSeleccionado = null;
  }
}