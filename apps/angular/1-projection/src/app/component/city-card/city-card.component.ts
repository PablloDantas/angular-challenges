import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EntityCardComponent } from '../entity-card/entity-card.component';
import { provideCityCard } from './city-card.providers';

@Component({
  selector: 'app-city-card',
  imports: [EntityCardComponent],
  providers: [provideCityCard()],
  template: `
    <app-entity-card />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CityCardComponent {}
