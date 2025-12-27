import { Observable } from 'rxjs';

export interface CardConfig<T> {
  // 🖼️ Configurações visuais
  imageSrc: string; // Caminho da imagem
  imageAlt: string; // Texto alternativo
  customClass: string; // Classe CSS (bg-light-red, bg-light-green)

  // 🔧 Configurações funcionais
  nameExtractor: (item: T) => string; // Como extrair o nome do item
  fetchObservable: Observable<T[]>; // Observable para buscar dados
  randomGenerator: () => T; // Função para gerar item aleatório
}
