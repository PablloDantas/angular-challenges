import { InjectionToken } from '@angular/core';
import { CardConfig } from '../interfaces/card-config.interface';
import { EntityStore } from '../interfaces/entity-store.interface';

// Token para a Store
export const ENTITY_STORE = new InjectionToken<EntityStore<any>>(
  'ENTITY_STORE',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error('ENTITY_STORE deve ser fornecido via providers!');
    },
  },
);

// Token para a Config
export const CARD_CONFIG = new InjectionToken<CardConfig<any>>('CARD_CONFIG', {
  providedIn: 'root',
  factory: () => {
    throw new Error('CARD_CONFIG deve ser fornecido via providers!');
  },
});
