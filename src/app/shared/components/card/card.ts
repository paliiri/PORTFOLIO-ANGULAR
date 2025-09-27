import { Component, Input } from '@angular/core';
import { ProjectType } from '../../../../types/ProjectType';

@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  @Input() project!: ProjectType
}
