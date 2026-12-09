/* حِتّة — أنواع الأرض والقواعد اللي بتحوّل البلاطة لحاجة تانية حسب جيرانها.
   القواعد بالترتيب: أول قاعدة تنطبق هي اللي بتفوز. © جمال أيمن */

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
  { id: 'mosque', tile: 'h', around: { h: { min: 6 } }, then: 'mosque' },
  { id: 'mill', tile: 'h', around: { f: { min: 4 } }, then: 'mill' },
  { id: 'shop', tile: 'h', around: { r: { min: 2 } }, then: 'shop' },
  { id: 'dock', tile: 'h', around: { w: { min: 1 } }, then: 'dock' },
  { id: 'palms', tile: 'f', around: { w: { min: 1 } }, then: 'palms' },
  { id: 'grove', tile: 'p', around: { p: { min: 2 } }, then: 'grove' },
  { id: 'shore', tile: 's', around: { w: { min: 2 } }, then: 'shore' },
];

export const RULE_NOTES = {
  mosque: 'بيت حواليه ٦ بيوت أو أكتر يبقى جامع',
  mill: 'بيت وسط ٤ حقول يبقى طاحونة',
  shop: 'بيت على طريقين يبقى دكان',
  dock: 'بيت على حافة المية يبقى مرسى',
  palms: 'زرع جنب المية ينبت فيه نخل',
  grove: 'نخل جنب نخل يبقى عِزبة',
  shore: 'رمل على حافة المية يطلع عليه قصب',
};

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
