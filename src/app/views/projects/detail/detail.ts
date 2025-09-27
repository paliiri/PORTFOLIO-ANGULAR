import { Component, OnInit } from '@angular/core';
import { ProjectType } from '../../../../types/ProjectType';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectServer } from '../../../services/project-server';

@Component({
  selector: 'app-detail',
  standalone: false,
  templateUrl: './detail.html',
  styleUrl: './detail.scss'
})
export class Detail implements OnInit {
  projects: ProjectType[] = [];
  project!: ProjectType;

  constructor(
    private _route: ActivatedRoute,
    private _router: Router,
    private _projectServer: ProjectServer
  ) { }

  ngOnInit(): void {
    const id = this._route.snapshot.paramMap.get("id");
    this.projects = this._projectServer.getFullFulms;
    this._initProject(Number(id))
  }

  private _initProject(id: number) {
    const findProject = this.projects.find(project => project.id === id);

    if (findProject) {
      this.project = findProject
    } else {
      this._router.navigate(["/"])
    }
  }
}
