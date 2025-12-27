import { Component } from '@angular/core';
import { EntityCardComponent } from '../entity-card/entity-card.component';
import { provideTeacherCard } from './teacher-card.providers';

@Component({
  selector: 'app-teacher-card',
  imports: [EntityCardComponent],
  providers: [provideTeacherCard()],
  template: `
    <app-entity-card />
  `,
})
export class TeacherCardComponent {}
