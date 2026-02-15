import {
  MdBolt,
  MdCompost,
  MdNature,
  MdPark,
  MdWater,
  MdWbSunny,
} from 'react-icons/md';
import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Funda Biodegradable para iPhone',
    price: 35.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdwFEXk7t38Je2MB3WqEh3uNkX40WrnG6ro9j89-CgRvx9rWMg9CUF3BF7dcoEYGD5xMTC_VyJNjCGL_xL-MMbB2WBo2gggLCZoUwBok_Q2tzh12gewKAk8iOcjhucu2TZzfWSd7YH90P4IEX7BLr3f4341AdUj5rcZhEvPYPTqhI1IlFs-X7hKBr9E-jgbJSPAaTrRuuIGUzbrKnvye60OB4qba086ylO_EBBCcMa7C2WFqcbDM_u6x76CUY8E1l1N_cGKdLHasPA',
    alt: 'Funda de teléfono biodegradable sostenible moderna en color natural',
    description:
      'Protección duradera hecha de polímeros a base de plantas y fibras de lino natural.',
    icon: MdCompost,
    iconLabel: '100% Biodegradable',
    badge: 'Elección Ecológica',
    badgeColor: 'bg-emerald-500',
  },
  {
    id: 2,
    name: 'Teclado Mecánico de Bambú',
    price: 120.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBUGnLo_zEPWz5TU7GfykoJV7C0nRX56hjWi6LXHh1qRTG7y3KWxrg9xhRruLWOQUT4kyLw_rrvT_10Chl9X3fFWHdAGkhRwKlToTAaH2kqG6K-dY3L9hQvZAaA0GJZuGsmxU_SuZBf7Um-8BVcwRmOc_hj2eMh_OBkXgkguqmeAJGHsakka54gXp75JYcrJd7ym6JTiztWzI6prd73JF2SB6SCNkFValE4-VJwWyv56UpkYeQPq5_NwfwnBhxG3JabAv5P6FS7n1yo',
    alt: 'Teclado mecánico de bambú premium con teclas blancas',
    description:
      'Chasis de bambú hecho a mano con interruptores táctiles para una configuración de escritorio ecológica.',
    icon: MdPark,
    iconLabel: 'Bambú Certificado FSC',
    badge: 'Nueva Llegada',
    badgeColor: 'bg-primary',
  },
  {
    id: 3,
    name: 'Banco de Energía Solar',
    price: 55.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfc_2LroF2pZ3prFVsO10_YK25_LRnYa_22rN3giuSloR4naXu6TvrOXGG3L96Xes-H9HyIjeGRFjNIzT7TsIPQ-lcoaBAU9be9NANoUzmiyMdoga9qV2mUl_Dqh-6ehtcKEBmo5-5T4FeqRgZtnKO0DOREFreKMLMPr8TE2E_Sp9hkA638MyElFpUe43dGcO9v0DZrH3iwSNf6H7B9D-gTIBVYRLnitvLqhdOrYC2ofkbRYQiY8jF-riJiGne_nrOA_WZR6vbe-rs',
    alt: 'Banco de energía portátil con energía solar en elegante negro mate',
    description:
      'Paneles solares de alta eficiencia y capacidad de 10,000mAh para aventuras al aire libre.',
    icon: MdWbSunny,
    iconLabel: 'Energía Solar',
  },
  {
    id: 4,
    name: 'Ratón de Plástico Oceánico',
    price: 45.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA9xs6v-xuNW57CFB_fT33NcOywnn5scdHEr1zFGxRGAwbDYycd5eB7dsOAPG1C4f2_fkCwuOlaQynGEuRzqMnzP5e9rbyJ5tgmYc5oI46XeShjwlSUbsKngpvgcYr60Az7_oOFNLqPomqGgpBAM-QFWa2uNGlEw4SgKhCeQGEKKqO-vbeZjgftXeNydQ6BLuB47S5k3EVWj6grCBqHijJLeKAr34_Bl9hfjvkv_P4bmwXe9Rfyhbe3N-oHQMwHtstv1UX9bd_pmdl4',
    alt: 'Ratón inalámbrico hecho de plástico oceánico reciclado',
    description:
      'Un ratón inalámbrico de alta precisión elaborado con plástico recuperado del océano.',
    icon: MdWater,
    iconLabel: 'Plástico Oceánico Reciclado',
  },
  {
    id: 5,
    name: 'Funda de Portátil de Corcho Natural',
    price: 49.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuACmzFi34NFZtXqYz6YNgkGbk649hbTGggTFCYJyftVTIC6x6enaQ2MAplXRhYohbg1aD17jd3pjmJWhszfoEJn7ikdnGePIJRZTonlvdhESwZC247z5nqz86hRsRmvmJ8EI_B_ksmhMM6cUEwZK3fjatSXqAD30f4lr5u2loMLFzKOIqr3rHx5FPMRXUo8_BlbeE33pOi5a1KW1EEJpXrY7HAe5h2kbW8aaQyDVkBfWAjnqn7mNyi_JImnZboztKARy7Q6u8Rc--N3',
    alt: 'Funda de portátil de corcho sostenible en mesa de madera',
    description:
      'Funda de corcho resistente al agua y absorbente de impactos para portátiles de 13" y 15".',
    icon: MdNature,
    iconLabel: 'Corcho Cosechado Naturalmente',
  },
  {
    id: 6,
    name: 'Cargador Inalámbrico de Madera',
    price: 65.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmUAnXDpjNKZZbFgE-_F4TmlnLDWivG0qzv0qdWhr3-ZiZFyXeCPk1DTSWWRD-bYwPb-_AP3EKGnFPSiSewhB9ykF4MHAE40Mh1F7Eu69TCGkxPKG5F3k0H2e6M2Ts1TctAfILrapwSBD0VxKEfaBHIxLoMBeFKLlGOSZFpvkdKd2Tu7INk8tue6fMSJYuFUid8UaUFKmEDIl9TTlTEj8qTabs5egfTGCSj6QrOdx3Gz_Pi_XUVEPWGot4TnNiS83ruSNJdQiiWkmk',
    alt: 'Almohadilla de carga inalámbrica de madera ecológica',
    description:
      'Cargador de madera de nogal minimalista con tecnología de carga rápida.',
    icon: MdBolt,
    iconLabel: 'Eficiencia Energética',
  },
];
