import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EntityCardComponent } from '../entity-card/entity-card.component';
import { provideStudentCard } from './student-card.providers';

@Component({
  selector: 'app-student-card',
  template: `
    <app-entity-card />
  `,
  imports: [EntityCardComponent],
  providers: [provideStudentCard()],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentCardComponent {}
