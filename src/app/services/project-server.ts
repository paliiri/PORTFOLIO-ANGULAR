import { Injectable } from '@angular/core';
import { ProjectType } from '../../types/ProjectType';
import { PROJECT } from '../constants/PROJECT';

@Injectable({
  providedIn: 'root'
})
export class ProjectServer {

  private _projectType: ProjectType[] = PROJECT;

  constructor() {

  }
  get getFullFulms(): ProjectType[] {
    return this._projectType;
  }
}
