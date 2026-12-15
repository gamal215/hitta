/* حِتّة — أنواع الأرض والقواعد اللي بتحوّل البلاطة لحاجة تانية حسب جيرانها.
   القواعد بالترتيب: أول قاعدة تنطبق هي اللي بتفوز. © جمال أيمن ٢٠٢٦ */

export const KINDS = {
  w: 'مية',
  s: 'رمل',
  t: 'تراب',
  f: 'زرع',
  r: 'طريق',
  h: 'بيت',
  p: 'نخل',
};

export const BRUSHES = [
  { key: 'h', name: 'بيت' },
  { key: 'r', name: 'طريق' },
  { key: 'f', name: 'زرع' },
  { key: 'p', name: 'نخل' },
  { key: 'w', name: 'مية' },
  { key: 's', name: 'رمل' },
  { key: 't', name: 'تراب' },
  { key: '.', name: 'ممحاة' },
];

export const RULES = [
  { id: 'bridge', tile: 'r', around: { w: { min: 2 } }, then: 'bridge' },
  { id: 'mosque', tile: 'h', around: { h: { min: 6 } }, then: 'mosque' },
  { id: 'saqiya', tile: 'h', around: { w: { min: 2 } }, then: 'saqiya' },
  { id: 'mill', tile: 'h', around: { f: { min: 4 } }, then: 'mill' },
  { id: 'market', tile: 'h', around: { r: { min: 3 } }, then: 'market' },
  { id: 'shop', tile: 'h', around: { r: { min: 2 } }, then: 'shop' },
  { id: 'dock', tile: 'h', around: { w: { min: 1 } }, then: 'dock' },
  { id: 'oven', tile: 'h', around: { f: { min: 2 } }, then: 'oven' },
  { id: 'tower', tile: 'h', around: { h: { min: 4 }, p: { min: 2 } }, then: 'tower' },
  { id: 'tent', tile: 'h', around: { h: { max: 1 }, s: { min: 4 } }, then: 'tent' },
  { id: 'palms', tile: 'f', around: { w: { min: 1 } }, then: 'palms' },
  { id: 'grove', tile: 'p', around: { p: { min: 2 } }, then: 'grove' },
  { id: 'shore', tile: 's', around: { w: { min: 2 } }, then: 'shore' },
];

export const RULE_NOTES = {
  bridge: 'طريق على ميتين يبقى كوبري',
  mosque: 'بيت حواليه ٦ بيوت أو أكتر يبقى جامع',
  saqiya: 'بيت على ميتين يبقى ساقية',
  mill: 'بيت وسط ٤ حقول يبقى طاحونة',
  market: 'بيت على ٣ طرق يبقى سوق',
  shop: 'بيت على طريقين يبقى دكان',
  dock: 'بيت على حافة المية يبقى مرسى',
  oven: 'بيت وسط حقلين يطلع جنبه فرن',
  tower: 'بيت وسط بيوت ونخل يبقى برج حمام',
  tent: 'بيت لوحده في الرمل يبقى بيت شعر',
  palms: 'زرع جنب المية ينبت فيه نخل',
  grove: 'نخل جنب نخل يبقى عِزبة',
  shore: 'رمل على حافة المية يطلع عليه قصب',
};

// أول تشغيل: جزيرة شبه فاضية — اللاعب هو اللي يبني القرية
export const FIRST_MAP = [
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
  'wwsttthhhrtttttttt',
  'wwstttttrrrrtttttt',
  'wwstpttttttttttttt',
  'wwsttttttttthhtttt',
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
  'wwsttttttttttttttt',
];

export const DEFAULT_MAP = [
  'wwsttttttttttttttt',
  'wwstttttrttttttttt',
  'wwspttttrtttttffpt',
  'wwspthhhrthhhtffft',
  'wwspthhhrthhhttttt',
  'wwspthhhrtfffffftt',
  'wwspttttrttttttttt',
  'wwstrrrrrrrrrrrrtt',
  'wwwwstptrttttttttt',
  'wwwwffptrtfffffftt',
  'wwwwffftrtfhhhfftt',
  'wwsthtttrtthhhtptt',
  'wwsthhhtrttttfffft',
  'wwstthhttttttfffft',
];
