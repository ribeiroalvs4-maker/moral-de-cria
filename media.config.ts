import heroImg from '../assets/images/hero_comunidade_houses_1798216291222.jpg';
import aboutImg from '../assets/images/about_barber_craft_1798216291358.jpg';
import c1 from '../assets/images/corte-1.jpg';
import c2 from '../assets/images/corte-2.jpg';
import c3 from '../assets/images/corte-3.jpg';
import {BrandMediaConfig} from './types';

/**
 * Inventário central de mídia da Moral de Cria.
 * Substitua os caminhos abaixo pelas fotografias reais oficiais da marca quando autorizadas.
 */
export const moralDeCriaMedia: BrandMediaConfig = {
  heroBackground: {
    src: heroImg,
    alt: 'Vista panorâmica de casas de comunidade no Rio de Janeiro ao entardecer com iluminação quente nas janelas e horizonte sereno',
    objectPosition: 'center 42%',
  },
  aboutPortrait: {
    src: aboutImg,
    alt: 'Barbeiro concentrado finalizando um corte disfarçado com máquina em ambiente urbano minimalista de concreto',
    objectPosition: 'center top',
  },
  gallery: [
    {id:'corte-1',category:'cortes',title:'Degradê e barba',subtitle:'Lateral em degradê, barba desenhada.',layoutSpan:'tall',src:c1,alt:'Foto de perfil de corte: Degradê e barba',objectPosition:'center top'},
    {id:'corte-2',category:'cortes',title:'Cacheado com degradê',subtitle:'Textura natural no topo, contorno marcado.',layoutSpan:'tall',src:c2,alt:'Foto de perfil de corte: Cacheado com degradê',objectPosition:'center top'},
    {id:'corte-3',category:'cortes',title:'Crespo alinhado',subtitle:'Degradê baixo e linha frontal definida.',layoutSpan:'tall',src:c3,alt:'Foto de perfil de corte: Crespo alinhado',objectPosition:'center top'},
  ],
};
