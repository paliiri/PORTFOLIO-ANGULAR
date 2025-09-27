import { Component, Input, OnInit } from '@angular/core';
import { ProjectType } from '../../../../types/ProjectType';
import { PROJECT } from '../../../constants/PROJECT';

@Component({
  selector: 'app-catalog',
  standalone: false,
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss'
})


export class Catalog implements OnInit {
  @Input() projects: ProjectType[] = [];

  ngOnInit(): void {
    this.projects = PROJECT;
  }
}
