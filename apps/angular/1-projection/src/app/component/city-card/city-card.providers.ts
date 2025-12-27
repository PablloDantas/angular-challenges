import { inject, Provider } from '@angular/core';
import { CityStore } from '../../data-access/city.store';
import {
  FakeHttpService,
  randomCity,
} from '../../data-access/fake-http.service';
import { City } from '../../model/city.model';
import { CARD_CONFIG, ENTITY_STORE } from '../../tokens/entity-card.tokens';

export function provideCityCard(): Provider[] {
  return [
    // 🏪 Fornece a CityStore quando alguém injetar ENTITY_STORE
    {
      provide: ENTITY_STORE,
      useExisting: CityStore,
    },
    // ⚙️ Fornece a configuração do card de cidades
    {
      provide: CARD_CONFIG,
      useFactory: () => {
        const http = inject(FakeHttpService);
        return {
          imageSrc: 'assets/img/city.png',
          imageAlt: 'cidade',
          customClass: 'bg-light-yellow',
          nameExtractor: (city: City) => city.name,
          fetchObservable: http.fetchCities$,
          randomGenerator: randomCity,
        };
      },
    },
  ];
}
