// Grocery illustrations. Every drawing uses the same 132 x 96 canvas.
const shade = (rx, y = 86) => `<ellipse cx="66" cy="${y}" rx="${rx}" ry="5" fill="#E4E9E5"/>`;
const at = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;

const mark = {
  oat: '<path d="M0 12V-2" stroke="#8A6A2F" stroke-width="2.5" stroke-linecap="round"/><path d="M0-12c4 4 4 8 0 11-4-3-4-7 0-11ZM2 2c1-5 4-7 9-7 0 5-4 8-9 7ZM-2 2c-1-5-4-7-9-7 0 5 4 8 9 7Z" fill="#D9A441"/>',
  drop: '<path d="M0-12c6 8 9 12 9 16A9 9 0 0 1-9 4c0-4 3-8 9-16Z" fill="#4F8FCB"/>',
  coconut: '<circle r="11" fill="#7A4E2D"/><circle r="8" fill="#fff"/><circle r="4" fill="#E3EEF0"/>',
  peanut: '<path d="M-5-9c5-4 10 0 9 5-1 3 2 4 3 7 2 6-4 11-9 8-4-2-3-6-5-9-2-4-2-8 2-11Z" fill="#D9A05B"/><path d="M-3-4 1-5M0 6l4-1" stroke="#A8713A" stroke-width="2" stroke-linecap="round"/>',
  almond: '<path d="M0-12c7 6 9 13 5 19-2 4-8 4-10 0-4-6-2-13 5-19Z" fill="#B5733A"/><path d="M0-5v11M-3-1v5M3-1v5" stroke="#8C5427" stroke-width="1.5" stroke-linecap="round"/>',
  tomato: '<circle cy="2" r="10" fill="#D9412F"/><path d="M0-6-5-9M0-6l5-3M0-6v-5" stroke="#3F8A4F" stroke-width="2.5" stroke-linecap="round"/>',
  rice: '<path d="M-7 4c-2-4 0-7 3-8 2 4 0 7-3 8ZM1-2c-2-4 0-7 3-8 2 4 0 7-3 8ZM3 9C1 5 3 2 6 1c2 4 0 7-3 8Z" fill="#fff"/>',
  pasta: '<path d="M-9-7c3-3 5 3 8 0s5 3 9 0M-9 0c3-3 5 3 8 0s5 3 9 0M-9 7c3-3 5 3 8 0s5 3 9 0" stroke="#F4CF7A" stroke-width="3" stroke-linecap="round" fill="none"/>',
  berry: '<path d="M-9-2c0-5 4-7 9-5 5-2 9 0 9 5 0 6-5 11-9 13-4-2-9-7-9-13Z" fill="#D9412F"/><path d="M-5-7 0-4l5-3M0-4v-6" stroke="#3F8A4F" stroke-width="2.5" stroke-linecap="round" fill="none"/>',
  scoop: '<path d="M-9 1a9 9 0 0 1 18 0Z" fill="#EFA9B7"/><path d="M-8 3H8L0 14Z" fill="#D9A05B"/>'
};
const carton = (c, d, m) => shade(32) + `<path d="M42 36h36v49H42z" fill="#fff"/><path d="M42 36h36v49H42z" fill="${c}" fill-opacity=".18"/><path d="m78 36 14-4v47l-14 6V36Z" fill="${d}"/><path d="m42 36 6-15h34l-4 15H42Z" fill="${c}"/><path d="m78 36 4-15 10 11-14 4Z" fill="${d}"/><path d="M48 13h34v8H48z" fill="${c}"/><path d="M42 74h36v11H42z" fill="${c}"/>` + at(60, 56, m);
const jar = (f, lid, m) => shade(32) + `<rect x="40" y="22" width="52" height="63" rx="11" fill="${f}"/><rect x="45" y="11" width="42" height="12" rx="3" fill="${lid}"/><path d="M40 39h52v31H40z" fill="#FFF8EA"/>` + at(66, 54, m) + '<path d="M47 29v5" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>';
const box = (c, d, m) => shade(36) + `<path d="M36 12h48v73H36z" fill="${c}"/><path d="m84 12 13 5v63l-13 5V12Z" fill="${d}"/><circle cx="60" cy="54" r="18" fill="#FFF8EA"/><path d="M44 22h32M50 29h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + at(60, 54, m);
const bag = (c, d, m) => shade(34) + `<path d="M38 12h56l-3 9c4 18 4 37 0 55l3 9H38l3-9c-4-18-4-37 0-55l-3-9Z" fill="${c}"/><path d="M38 12h56l-3 9H41l-3-9ZM41 76h50l3 9H38l3-9Z" fill="${d}"/>` + at(66, 49, `<circle r="18" fill="${d}"/>` + m);
const tub = (c, lid, m) => shade(34) + `<path d="M36 34h60l-7 51H43l-7-51Z" fill="${c}"/><rect x="32" y="25" width="68" height="10" rx="4" fill="${lid}"/>` + at(66, 58, '<circle r="17" fill="#FFF8EA"/>' + m);

const ART = {
  eggs: '<ellipse cx="66" cy="86" rx="54" ry="5" fill="#E4E9E5"/><path d="M22 46c0-13 7-24 15-24s15 11 15 24v10H22V46Z" fill="#E9B98C"/><path d="M51 46c0-13 7-24 15-24s15 11 15 24v10H51V46Z" fill="#F6DDC3"/><path d="M80 46c0-13 7-24 15-24s15 11 15 24v10H80V46Z" fill="#E9B98C"/><path d="M29 40c1-6 3-10 6-12M58 40c1-6 3-10 6-12M87 40c1-6 3-10 6-12" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/><path d="M12 50h108l-7 30a7 7 0 0 1-7 5H26a7 7 0 0 1-7-5l-7-30Z" fill="#9AA8A0"/><path d="M12 50h108l-1.6 7H13.6L12 50Z" fill="#7F8F86"/><path d="M41 64v12M66 64v12M91 64v12" stroke="#7F8F86" stroke-width="4" stroke-linecap="round"/>',
  bread: shade(54) + '<path d="M14 58c0-22 22-36 52-36s52 14 52 36c0 18-10 27-24 27H38c-14 0-24-9-24-27Z" fill="#C67B3C"/><path d="M20 55c2-17 21-27 46-27s44 10 46 27c-8-9-24-14-46-14s-38 5-46 14Z" fill="#DC9A58"/><path d="M42 36c-5 8-6 17-4 26M66 33c-4 9-5 19-3 29M90 36c-2 8-3 17 0 26" stroke="#F7DEB8" stroke-width="7" stroke-linecap="round"/>',
  gfbread: shade(46) + '<path d="M24 40c-6-14 6-22 18-20h48c12-2 24 6 18 20v40a5 5 0 0 1-5 5H29a5 5 0 0 1-5-5V40Z" fill="#C98A4B"/><path d="M31 42c-7-9 1-16 11-15h48c10-1 18 6 11 15v34a3 3 0 0 1-3 3H34a3 3 0 0 1-3-3V42Z" fill="#F6E0B8"/><path d="M46 42h.01M60 54h.01M78 44h.01M88 60h.01M48 66h.01M70 68h.01" stroke="#D9B27A" stroke-width="5" stroke-linecap="round"/>',
  bananas: shade(46, 87) + '<path d="M92 16c4 26-14 48-44 49-10 0-18-2-25-6-3-2-5 1-4 4 8 17 26 24 44 22 28-3 45-30 38-67l-9-2Z" fill="#E9B416"/><path d="M90 16c0 24-19 39-43 37-9-1-16-4-22-9-3-2-6 0-5 4 5 15 21 24 39 23 27-2 45-24 41-54l-10-1Z" fill="#FBCF3B"/><path d="M30 56c24 11 53 1 63-28" stroke="#E9B416" stroke-width="2.5" stroke-linecap="round"/><path d="M88 8c4-2 9-2 13 0l1 12c-4 2-9 2-13 0L88 8Z" fill="#7C6326"/><path d="M20 44c2-1 4-1 6 1l-3 6-4-3 1-4Z" fill="#7C6326"/>',
  ramen: shade(38, 87) + '<path d="M112 10 74 44M120 18 80 47" stroke="#8C5A33" stroke-width="4" stroke-linecap="round"/><path d="M22 48c0-16 12-24 23-20 5-9 22-10 28-1 12-5 28 3 36 21H22Z" fill="#F4CF7A"/><path d="M30 47c0-9 7-14 14-11M42 47c1-12 12-17 21-11M56 47c2-9 12-13 20-7M72 47c2-7 11-9 18-3" stroke="#D9A441" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="35" r="3" fill="#3F9A5F"/><circle cx="68" cy="31" r="3" fill="#3F9A5F"/><circle cx="87" cy="38" r="3" fill="#3F9A5F"/><path d="M14 47h104c0 21-14 38-35 38H49C28 85 14 68 14 47Z" fill="#D9533B"/><path d="M14 47h104c0 3 0 5-1 8H15c-1-3-1-5-1-8Z" fill="#B93F2A"/><path d="M30 65c4 7 9 11 16 13" stroke="#F0917D" stroke-width="4" stroke-linecap="round"/>',
  ricenoodles: bag('#3E8E9E', '#2B6C7A', mark.pasta),
  gfpasta: bag('#E0A02F', '#A86F12', mark.pasta),
  spaghetti: bag('#3D62A8', '#2A4680', mark.pasta),
  rice: bag('#C9553E', '#9C3C28', mark.rice),
  tomatoes: shade(48) + '<circle cx="42" cy="58" r="26" fill="#D9412F"/><circle cx="90" cy="60" r="25" fill="#C53524"/><circle cx="66" cy="45" r="25" fill="#E5523F"/><path d="M66 24 54 19M66 24l12-5M66 24l-7 9M66 24l8 8M66 24v-9" stroke="#3F8A4F" stroke-width="4" stroke-linecap="round"/><path d="M49 44c0-6 3-10 7-12" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>',
  oatmilk: carton('#D9A441', '#B9842A', mark.oat),
  lfmilk: carton('#4F8FCB', '#35709F', mark.drop),
  milk: carton('#D9533B', '#AE3C27', mark.drop),
  yogurt: tub('#5C8FD0', '#3D6CAB', mark.berry),
  cocoyogurt: tub('#4BA08A', '#2F7D69', mark.coconut),
  cheddar: shade(48) + '<path d="M18 52 96 20c12 4 19 15 19 32v31H18V52Z" fill="#F2B33D"/><path d="M18 52 96 20c12 4 19 15 19 32H18Z" fill="#FBD06A"/><circle cx="44" cy="68" r="6" fill="#D9932A"/><circle cx="78" cy="72" r="5" fill="#D9932A"/><circle cx="98" cy="62" r="4" fill="#D9932A"/>',
  chicken: shade(48) + '<path d="M18 28h96a6 6 0 0 1 6 6v44a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7V34a6 6 0 0 1 6-6Z" fill="#E7ECE8"/><path d="M30 59c-2-14 10-23 26-20 10 2 14 9 12 18-3 13-13 19-24 18-8-1-13-7-14-16Z" fill="#F2B7A0"/><path d="M66 60c-2-14 9-22 23-20 11 2 16 10 13 19-4 12-13 17-23 16-7-1-12-7-13-15Z" fill="#EDA58B"/><path d="M42 52c5-5 11-6 17-4M77 53c5-5 10-6 15-4" stroke="#FAD9CB" stroke-width="4" stroke-linecap="round"/>',
  potatoes: shade(48) + '<ellipse cx="42" cy="62" rx="27" ry="22" fill="#B98A54"/><ellipse cx="90" cy="62" rx="27" ry="21" fill="#A97A45"/><ellipse cx="66" cy="45" rx="28" ry="21" fill="#CDA06A"/><path d="M54 40h.01M66 50h.01M78 40h.01M36 66h.01M96 68h.01M88 58h.01" stroke="#8A6233" stroke-width="4.5" stroke-linecap="round"/>',
  carrots: shade(46) + '<path d="M32 26c-2-8-8-10-14-9M32 26c0-8-2-13-7-16M32 26c4-6 4-12 1-17" stroke="#3F9A5F" stroke-width="5" stroke-linecap="round"/><path d="M26 32c5-9 15-10 21-3l64 45c4 4 1 8-4 7L34 48c-9-3-12-9-8-16Z" fill="#EE8434"/><path d="M22 48c3-9 12-12 19-7l56 34c5 4 2 9-3 8l-65-18c-7-3-10-10-7-17Z" fill="#DE6F20"/><path d="m52 40 5-5M70 53l5-5M50 58l3-6M68 65l3-6" stroke="#B95613" stroke-width="3" stroke-linecap="round"/>',
  spinach: shade(42) + '<path d="M66 84C60 62 40 60 26 40c14-10 34-3 40 18 6-21 26-28 40-18-14 20-34 22-40 44Z" fill="#3A8B4E"/><path d="M66 84c-10-24-8-52 0-70 10 18 12 46 0 70Z" fill="#55A866"/><path d="M66 82V30M64 72C56 60 46 54 36 46M68 72c8-12 18-18 28-26" stroke="#A9D8B2" stroke-width="2.5" stroke-linecap="round"/>',
  apples: shade(46) + '<path d="M66 34c10-8 32-5 34 17 1 20-13 36-24 34-4-1-6-1-10-1s-6 0-10 1c-11 2-25-14-24-34 2-22 24-25 34-17Z" fill="#D2402E"/><path d="M66 34c-1-8 1-14 7-19" stroke="#6E4A2A" stroke-width="4" stroke-linecap="round"/><path d="M74 22c5-9 14-11 22-8-3 9-13 13-22 8Z" fill="#4E9E5D"/><path d="M43 52c0-7 4-11 9-12" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>',
  avocado: shade(38) + '<path d="M66 10c12 0 14 16 21 28 11 18 5 47-21 47S34 56 45 38c7-12 9-28 21-28Z" fill="#3F6B35"/><path d="M66 17c8 0 10 14 16 26 8 16 3 35-16 35S42 59 50 43c6-12 8-26 16-26Z" fill="#D8E48A"/><circle cx="66" cy="59" r="13" fill="#8A5A34"/><path d="M59 56c1-3 3-5 6-6" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>',
  peanutbutter: jar('#B9793C', '#D9533B', mark.peanut),
  sauce: jar('#C93F2B', '#2F6B45', mark.tomato),
  granola: box('#8C5FB0', '#6B4490', mark.almond),
  cereal: box('#EE8434', '#C4631B', mark.almond),
  potpie: shade(50) + '<path d="M18 52h96l-10 28a8 8 0 0 1-7 5H35a8 8 0 0 1-7-5L18 52Z" fill="#B9C4BD"/><path d="M12 50c4-20 26-31 54-31s50 11 54 31c1 5-3 7-8 7H20c-5 0-9-2-8-7Z" fill="#DC9A58"/><path d="M24 44c8-10 22-15 42-15" stroke="#F2C48D" stroke-width="5" stroke-linecap="round"/><path d="M66 28v14M52 32l4 11M80 32l-4 11" stroke="#A9652A" stroke-width="4" stroke-linecap="round"/>',
  dfpotpie: shade(50) + '<path d="M18 52h96l-10 28a8 8 0 0 1-7 5H35a8 8 0 0 1-7-5L18 52Z" fill="#4BA08A"/><path d="M12 50c4-20 26-31 54-31s50 11 54 31c1 5-3 7-8 7H20c-5 0-9-2-8-7Z" fill="#DC9A58"/><path d="M24 44c8-10 22-15 42-15" stroke="#F2C48D" stroke-width="5" stroke-linecap="round"/><path d="M66 28v14M52 32l4 11M80 32l-4 11" stroke="#A9652A" stroke-width="4" stroke-linecap="round"/>',
  icecream: tub('#F0B9C4', '#D98A9A', mark.scoop),
  dficecream: tub('#E8CF9A', '#B9842A', mark.scoop),
  cookies: shade(46) + '<circle cx="46" cy="56" r="28" fill="#B9793C"/><circle cx="86" cy="54" r="30" fill="#CF9350"/><path d="M76 42h.01M94 40h.01M86 56h.01M72 62h.01M100 60h.01M88 72h.01M34 50h.01M44 66h.01" stroke="#4F2F1A" stroke-width="8" stroke-linecap="round"/>',
  brownies: shade(48) + '<path d="m16 48 48-20 52 14-46 24L16 48Z" fill="#7A4A2B"/><path d="m16 48 54 18v20L16 66V48Z" fill="#4F2F1A"/><path d="m70 66 46-24v20L70 86V66Z" fill="#603820"/><path d="m44 46 10-4M66 38l10 3M62 54l12-6M86 46l8-4" stroke="#A97448" stroke-width="4" stroke-linecap="round"/>'
};
const artSvg = id => `<svg viewBox="0 0 132 96" fill="none" aria-hidden="true">${ART[id]}</svg>`;
if (typeof module !== 'undefined') module.exports = { ART };
