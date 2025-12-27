import { inject, Provider } from '@angular/core';
import {
  FakeHttpService,
  randTeacher,
} from '../../data-access/fake-http.service';
import { TeacherStore } from '../../data-access/teacher.store';
import { Teacher } from '../../model/teacher.model';
import { CARD_CONFIG, ENTITY_STORE } from '../../tokens/entity-card.tokens';

export function provideTeacherCard(): Provider[] {
  return [
    // 🏪 Fornece a TeacherStore quando alguém injetar ENTITY_STORE
    {
      provide: ENTITY_STORE,
      useExisting: TeacherStore,
    },
    // ⚙️ Fornece a configuração do card de professores
    {
      provide: CARD_CONFIG,
      useFactory: () => {
        const http = inject(FakeHttpService);
        return {
          imageSrc: 'assets/img/teacher.png',
          imageAlt: 'professor',
          customClass: 'bg-light-red',
          nameExtractor: (teacher: Teacher) => teacher.firstName,
          fetchObservable: http.fetchTeachers$,
          randomGenerator: randTeacher,
        };
      },
    },
  ];
}
