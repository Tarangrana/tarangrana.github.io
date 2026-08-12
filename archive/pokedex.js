/* Pokedex data for "Who's That Pokemon?".
 *
 * Each entry is either:
 *   img : 'assets/pokemon/name.png'   — a real sprite image (preferred), or
 *   px  : [...16 strings...]          — the built-in 16x16 pixel-art fallback
 *
 * TO ADD YOUR OWN SPRITES
 *   1. Drop the files into assets/pokemon/
 *   2. Set `img` on the matching entry, or add a new entry:
 *        { id: 'gyarados', name: 'Gyarados', img: 'assets/pokemon/gyarados.png' }
 *   3. That's it — silhouettes are generated from whatever is there, so
 *      transparent PNGs work best. If an image fails to load the entry falls
 *      back to its pixel art (when it has any) or is skipped.
 *
 * Pixel-art letters: K outline, A primary, B secondary, C accent, W eye, P pupil.
 */
window.POKEDEX = (function () {
  var W = '#ffffff';
  var P = '#33312e';

  function s(id, name, palette, px, img) {
    palette.W = palette.W || W;
    palette.P = palette.P || P;
    return { id: id, name: name, palette: palette, px: px, img: img || null };
  }

  return [
    s('pikachu', 'Pikachu',
      { K: '#b8901f', A: '#f7d02c', B: '#3f3a33', C: '#e35b4d' }, [
      '....K......K....',
      '...KBK....KBK...',
      '...KBK....KBK...',
      '...KAK....KAK...',
      '...KAKKKKKKAK...',
      '..KAAAAAAAAAAK..',
      '.KAAAAAAAAAAAAK.',
      '.KAAWPAAAAWPAAK.',
      '.KAAAAAAAAAAAAK.',
      '.KACCAAAAAACCAK.',
      '.KAAAAKKKKAAAAK.',
      '..KAAAAAAAAAAK..',
      '..KAAAAAAAAAAK..',
      '...KAAKKKKAAK...',
      '....KK....KK....',
      '................'
    ]),

    s('bulbasaur', 'Bulbasaur',
      { K: '#3f7d68', A: '#7fc8a9', B: '#5aa469', C: '#3f7d68' }, [
      '................',
      '......KKKK......',
      '....KKBBBBKK....',
      '...KBBBBBBBBK...',
      '...KBBBBBBBBK...',
      '..KKAAAAAAAAKK..',
      '.KAAAAAAAAAAAAK.',
      '.KAAWPAAAAWPAAK.',
      '.KAAAAAAAAAAAAK.',
      '.KAACAAAAAACAAK.',
      '.KAAAAKKKKAAAAK.',
      '..KAAAAAAAAAAK..',
      '..KAAAAAAAAAAK..',
      '...KAAKKKKAAK...',
      '....KK....KK....',
      '................'
    ]),

    s('charmander', 'Charmander',
      { K: '#c2622a', A: '#f0803c', B: '#f7dba8', C: '#f2b134' }, [
      '.............C..',
      '............CCC.',
      '......KKKK..CCC.',
      '....KKAAAAKK.C..',
      '...KAAAAAAAAK...',
      '..KAAAAAAAAAAK..',
      '..KAAWPAAWPAAK..',
      '..KAAAAAAAAAAK..',
      '..KAAAKKKKAAAK..',
      '..KAABBBBBBAAK..',
      '.KAABBBBBBBBAAK.',
      '.KAABBBBBBBBAAK.',
      '.KAAABBBBBBAAAK.',
      '..KAAKKKKKKAAK..',
      '...KK......KK...',
      '................'
    ]),

    s('squirtle', 'Squirtle',
      { K: '#3f6f99', A: '#8fd0ee', B: '#c98c4a', C: '#f7e2b8' }, [
      '................',
      '.....KKKKKK.....',
      '...KKAAAAAAKK...',
      '..KAAAAAAAAAAK..',
      '..KAAWPAAWPAAK..',
      '..KAAAAAAAAAAK..',
      '..KAAAKKKKAAAK..',
      '...KAAAAAAAAK...',
      '..KKBBBBBBBBKK..',
      '.KBBCCCCCCCCBBK.',
      '.KBCCCCCCCCCCBK.',
      '.KBBCCCCCCCCBBK.',
      '.KABBBBBBBBBBAK.',
      '..KAAKKKKKKAAK..',
      '...KK......KK...',
      '................'
    ]),

    s('eevee', 'Eevee',
      { K: '#7d5330', A: '#c08552', B: '#f0dcae', C: '#8a5a33' }, [
      '..K..........K..',
      '.KAK........KAK.',
      '.KAAK......KAAK.',
      '.KAAAKKKKKKAAAK.',
      '..KAAAAAAAAAAK..',
      '..KAAAAAAAAAAK..',
      '.KAAWPAAAAWPAAK.',
      '.KAAAAAAAAAAAAK.',
      '.KAAAAKKKKAAAAK.',
      '..KBBBBBBBBBBK..',
      '.KBBBBBBBBBBBBK.',
      'KBBBBBBBBBBBBBBK',
      '.KBBBBBBBBBBBBK.',
      '..KBBKKKKKKBBK..',
      '...KK......KK...',
      '................'
    ]),

    s('jigglypuff', 'Jigglypuff',
      { K: '#d1789e', A: '#f7bcd4', B: '#3f3a33', C: '#5ec7e8' }, [
      '.......BB.......',
      '......BAAB......',
      '....KKKAAKK.....',
      '...KAAAAAAAKK...',
      '..KAAAAAAAAAAK..',
      '.KAAAAAAAAAAAAK.',
      '.KAACWAAAACWAAK.',
      '.KAACWPAACWPAAK.',
      '.KAAAWAAAAWAAAK.',
      '.KAAAAKKKKAAAAK.',
      '.KAAAAAAAAAAAAK.',
      '..KAAAAAAAAAAK..',
      '..KAAAAAAAAAAK..',
      '...KAAKKKKAAK...',
      '....KK....KK....',
      '................'
    ]),

    s('snorlax', 'Snorlax',
      { K: '#33475c', A: '#5d7d99', B: '#f0e0c0', C: '#33475c' }, [
      '................',
      '...KKKKKKKKKK...',
      '..KAAAAAAAAAAK..',
      '.KAAAAAAAAAAAAK.',
      '.KACCAAAAAACCAK.',
      '.KAAAAAAAAAAAAK.',
      '.KAAAAKKKKAAAAK.',
      'KAABBBBBBBBBBAAK',
      'KABBBBBBBBBBBBAK',
      'KABBBBBBBBBBBBAK',
      'KABBBBBBBBBBBBAK',
      'KAABBBBBBBBBBAAK',
      '.KAABBBBBBBBAAK.',
      '.KKAAKKKKKKAAKK.',
      '...KK......KK...',
      '................'
    ]),

    s('gengar', 'Gengar',
      { K: '#3f2b54', A: '#7a5a99', B: '#3f2b54', C: '#f0f0f0' }, [
      '..B..........B..',
      '..BB.KKKKKK.BB..',
      '..BKKAAAAAAKKB..',
      '.KAAAAAAAAAAAAK.',
      'KAAAAAAAAAAAAAAK',
      'KAAWPAAAAAAWPAAK',
      'KAAAAAAAAAAAAAAK',
      'KACCCCCCCCCCCCAK',
      'KACKCKCKCKCKCCAK',
      'KAACCCCCCCCCCAAK',
      '.KAAAAAAAAAAAAK.',
      '.KAAAAAAAAAAAAK.',
      '..KAAAAAAAAAAK..',
      '..BKAAKKKKAAKB..',
      '..BB.KK..KK.BB..',
      '................'
    ]),

    s('psyduck', 'Psyduck',
      { K: '#c9a227', A: '#f7d76c', B: '#e8a33d', C: '#3f3a33' }, [
      '.....CCCCCC.....',
      '....KKKKKKKK....',
      '...KAAAAAAAAK...',
      '..KAAAAAAAAAAK..',
      '.KAAAAAAAAAAAAK.',
      '.KAAWPAAAAWPAAK.',
      '.KAAAAAAAAAAAAK.',
      '..KBBBBBBBBBBK..',
      '..KBBBBBBBBBBK..',
      '...KKBBBBBBKK...',
      '.....KAAAAK.....',
      '....KAAAAAAK....',
      '....KAAAAAAK....',
      '....KAKKKKAK....',
      '.....KK..KK.....',
      '................'
    ]),

    s('meowth', 'Meowth',
      { K: '#b8a072', A: '#f0e2c0', B: '#e8b93d', C: '#8a6a3a' }, [
      '..K..........K..',
      '.KAK........KAK.',
      '.KAAK..BB..KAAK.',
      '.KAAAKKBBKKAAAK.',
      '..KAAAABBAAAAK..',
      '.KAAAAAAAAAAAAK.',
      '.KAAWPAAAAWPAAK.',
      '.KAAAAAAAAAAAAK.',
      '.KACAAKKKKAACAK.',
      '.KACAAAAAAAACAK.',
      '..KAAAAAAAAAAK..',
      '..KAAAAAAAAAAK..',
      '...KAAAAAAAAK...',
      '...KAAKKKKAAK...',
      '....KK....KK....',
      '................'
    ])
  ];
})();
