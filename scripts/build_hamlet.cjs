const fs = require('fs');

const raw = fs.readFileSync('scripts/hamlet_raw.txt', 'utf8');

const re = /\n\t(\d+)\n\t/g;
let m;
const matches = [];
while ((m = re.exec(raw)) !== null) {
  matches.push({ num: parseInt(m[1], 10), index: m.index, matchLen: m[0].length });
}

function getGroup(stt) {
  if (stt <= 10) return 1;
  if (stt <= 17) return 2;
  if (stt <= 68) return 3;
  if (stt <= 112) return 4;
  if (stt <= 145) return 5;
  if (stt <= 181) return 6;
  return 7;
}

function getParagraphId(loc, term) {
  const dMatch = loc.match(/dòng\s*(\d+)/i);
  if (!dMatch) return undefined;
  const line = parseInt(dMatch[1], 10);
  if (line <= 25) return 'H-P01';
  if (line <= 47) return 'H-P02';
  if (line <= 68) return 'H-P03';
  if (line <= 89) return 'H-P04';
  if (line <= 99) return 'H-P05';
  if (line <= 104) return 'H-P06';
  if (line <= 110) return 'H-P07';
  if (line <= 117) return 'H-P08';
  if (line <= 123) {
    if (line === 123) {
      if (term.toLowerCase().includes('soft') || loc.toLowerCase().includes('soft')) {
        return 'H-P10';
      }
      return 'H-P09';
    }
    return 'H-P09';
  }
  if (line <= 126) return 'H-P10';
  if (line <= 144) return 'H-P11';
  if (line <= 165) return 'H-P12';
  return 'H-P13';
}

const singleWordIpa = {
  'tragedy': 'ˈtrædʒ.ə.di',
  'tragic': 'ˈtrædʒ.ɪk',
  'hero': 'ˈhɪr.oʊ',
  'character': 'ˈker.ək.tɚ',
  'conflict': 'ˈkɑːn.flɪkt',
  'internal': 'ɪnˈtɜːr.nəl',
  'dramatic': 'drəˈmæt̬.ɪk',
  'characterisation': 'ˌker.ək.tɚ.aɪˈzeɪ.ʃən',
  'motif': 'moʊˈtiːf',
  'symbol': 'ˈsɪm.bəl',
  'irony': 'ˈaɪ.rə.ni',
  'theme': 'θiːm',
  'enter': 'ˈen.tɚ',
  'players': 'ˈpleɪ.ɚz',
  'exeunt': 'ˈek.si.ənt',
  'exit': 'ˈek.sɪt',
  'aside': 'əˈsaɪd',
  'paradox': 'ˈper.ə.dɑːks',
  're-enter': 'riˈen.tɚ',
  'grating': 'ˈɡreɪ.tɪŋ',
  'so': 'soʊ',
  'harshly': 'ˈhɑːrʃ.li',
  'lash': 'læʃ',
  'plastering': 'ˈplæs.tɚ.ɪŋ',
  'art': 'ɑːrt',
  'painted': 'ˈpeɪn.tɪd',
  'word': 'wɜːrd',
  'slings': 'slɪŋz',
  'and': 'ænd',
  'arrows': 'ˈer.oʊz',
  'outrageous': 'aʊtˈreɪ.dʒəs',
  'fortune': 'ˈfɔːr.tʃuːn',
  'take': 'teɪk',
  'arms': 'ɑːrmz',
  'sea': 'siː',
  'of': 'əv',
  'troubles': 'ˈtrʌb.əlz',
  'heart-ache': 'ˈhɑːrt.eɪk',
  'natural': 'ˈnætʃ.ɚ.əl',
  'shocks': 'ʃɑːks',
  'flesh': 'fleʃ',
  'sleep': 'sliːp',
  'death': 'deθ',
  'mortal': 'ˈmɔːr.təl',
  'coil': 'kɔɪl',
  'whips': 'wɪps',
  'scorns': 'skɔːrnz',
  'time': 'taɪm',
  'oppressor’s': 'əˈpres.ɚz',
  'oppressor\'s': 'əˈpres.ɚz',
  'wrong': 'rɑːŋ',
  'proud': 'praʊd',
  'man’s': 'mænz',
  'man\'s': 'mænz',
  'contumely': 'ˈkɑːn.tjuː.mli',
  'pangs': 'pæŋz',
  'despised': 'dɪˈspaɪzd',
  'love': 'lʌv',
  'law’s': 'lɔːz',
  'law\'s': 'lɔːz',
  'delay': 'dɪˈleɪ',
  'insolence': 'ˈɪn.sə.ləns',
  'office': 'ˈɑː.fɪs',
  'spurns': 'spɜːrnz',
  'patient': 'ˈpeɪ.ʃənt',
  'merit': 'ˈmer.ɪt',
  'unworthy': 'ʌnˈwɜːr.ði',
  'bare': 'ber',
  'bodkin': 'ˈbɑːd.kɪn',
  'fardels': 'ˈfɑːr.dəlz',
  'weary': 'ˈwɪr.i',
  'life': 'laɪf',
  'undiscover\'d': 'ˌʌn.dɪˈskʌv.ɚd',
  'country': 'ˈkʌn.tri',
  'bourn': 'bʊərn',
  'traveller': 'ˈtræv.əl.ɚ',
  'native': 'ˈneɪ.tɪv',
  'hue': 'hjuː',
  'resolution': 'ˌrez.əˈluː.ʃən',
  'sicklied': 'ˈsɪk.lid',
  'o\'er': 'ɔːr',
  'pale': 'peɪl',
  'cast': 'kæst',
  'thought': 'θɔːt',
  'currents': 'ˈkɝː.ənts',
  'remembrances': 'rɪˈmem.brəns.ɪz',
  'words': 'wɜːrdz',
  'sweet': 'swiːt',
  'breath': 'breθ',
  'composed': 'kəmˈpoʊzd',
  'their': 'ðer',
  'perfume': 'ˈpɜːr.fjuːm',
  'lost': 'lɑːst',
  'inoculate': 'ɪˈnɑː.kjə.leɪt',
  'our': 'aʊr',
  'old': 'oʊld',
  'stock': 'stɑːk',
  'crawling': 'ˈkrɑː.lɪŋ',
  'between': 'bɪˈtwiːn',
  'earth': 'ɜːrθ',
  'heaven': 'ˈhev.ən',
  'eye': 'aɪ',
  'tongue': 'tʌŋ',
  'sword': 'sɔːrd',
  'expectancy': 'ɪkˈspek.tən.si',
  'rose': 'roʊz',
  'the': 'ðə',
  'fair': 'fer',
  'state': 'steɪt',
  'glass': 'ɡlæs',
  'fashion': 'ˈfæʃ.ən',
  'mould': 'moʊld',
  'form': 'fɔːrm',
  'honey': 'ˈhʌn.i',
  'his': 'hɪz',
  'music': 'ˈmjuː.zɪk',
  'vows': 'vaʊz',
  'sovereign': 'ˈsɑːv.rən',
  'reason': 'ˈriː.zən',
  'bells': 'belz',
  'jangled': 'ˈdʒæŋ.ɡəld',
  'unmatch\'d': 'ʌnˈmætʃt',
  'feature': 'ˈfiː.tʃɚ',
  'blown': 'bloʊn',
  'youth': 'juːθ',
  'blasted': 'ˈblæs.tɪd',
  'with': 'wɪð',
  'ecstasy': 'ˈek.stə.si',
  'sits': 'sɪts',
  'on': 'ɑːn',
  'brood': 'bruːd',
  'hatch': 'hætʃ',
  'something-settled': 'ˈsʌm.θɪŋ ˈset.əld',
  'matter': 'ˈmæt̬.ɚ',
  'brains': 'breɪnz',
  'still': 'stɪl',
  'beating': 'ˈbiː.tɪŋ',
  'confusion': 'kənˈfjuː.ʒən',
  'turbulent': 'ˈtɝː.bjə.lənt',
  'dangerous': 'ˈdeɪn.dʒɚ.əs',
  'lunacy': 'ˈluː.nə.si',
  'distracted': 'dɪˈstræk.tɪd',
  'crafty': 'ˈkræf.ti',
  'madness': 'ˈmæd.nəs',
  'true': 'truː',
  'forcing': 'ˈfɔːr.sɪŋ',
  'disposition': 'ˌdɪs.pəˈzɪʃ.ən',
  'content': 'kənˈtent',
  'delights': 'dɪˈlaɪts',
  'affliction': 'əˈflɪk.ʃən',
  'wildness': 'ˈwaɪld.nəs',
  'heavy': 'ˈhev.i',
  'burthen': 'ˈbɜːr.ðən',
  'suffer': 'ˈsʌf.ɚ',
  'pause': 'pɔːz',
  'calamity': 'kəˈlæm.ə.t̬i',
  'grunt': 'ɡrʌnt',
  'sweat': 'swet',
  'dread': 'dred',
  'puzzles': 'ˈpʌz.əlz',
  'will': 'wɪl',
  'conscience': 'ˈkɑːn.ʃəns',
  'cowards': 'ˈkaʊ.ɚdz',
  'humbly': 'ˈhʌm.bli',
  'longed': 'lɑːŋd',
  'unkind': 'ʌnˈkaɪnd',
  'deceived': 'dɪˈsiːvd',
  'accuse': 'əˈkjuːz',
  'revengeful': 'rɪˈvendʒ.fəl',
  'ambitious': 'æmˈbɪʃ.əs',
  'plague': 'pleɪɡ',
  'restore': 'rɪˈstɔːr',
  'him': 'hɪm',
  'wantonness': 'ˈwɑːn.tən.nəs',
  'o\'erthrown': 'ˌoʊ.vɚˈθroʊn',
  'deject': 'dɪˈdʒekt',
  'wretched': 'ˈretʃ.ɪd',
  'woe': 'woʊ',
  'is': 'ɪz',
  'me': 'miː',
  'affections': 'əˈfek.ʃənz',
  'melancholy': 'ˈmel.əŋ.kɑː.li',
  'determination': 'dɪˌtɝː.məˈneɪ.ʃən',
  'grief': 'ɡriːf',
  'neglected': 'nɪˈɡlek.tɪd',
  'gentleman': 'ˈdʒen.təl.mən',
  'pastime': 'ˈpæs.taɪm',
  'court': 'kɔːrt',
  'majesties': 'ˈmædʒ.ə.stiz',
  'lawful': 'ˈlɔː.fəl',
  'espials': 'ɪˈspaɪ.əlz',
  'virtues': 'ˈvɝː.tʃuːz',
  'honours': 'ˈɑː.nɚz',
  'gracious': 'ˈɡreɪ.ʃəs',
  'devotion\'s': 'dɪˈvoʊ.ʃənz',
  'visage': 'ˈvɪz.ɪdʒ',
  'pious': 'ˈpaɪ.əs',
  'action': 'ˈæk.ʃən',
  'devil': 'ˈdev.əl',
  'harlot': 'ˈhɑːr.lət',
  'devoutly': 'dɪˈvaʊt.li',
  'nymph': 'nɪmf',
  'thy': 'ðaɪ',
  'orisons': 'ˈɔːr.ɪ.zənz',
  'sins': 'sɪnz',
  'your': 'jʊr',
  'honour': 'ˈɑː.nɚ',
  'noble': 'ˈnoʊ.bəl',
  'mind': 'maɪnd',
  'honesty': 'ˈɑː.nə.sti',
  'beauty': 'ˈbjuː.t̬i',
  'nunnery': 'ˈnʌn.ɚ.i',
  'breeder': 'ˈbriː.dɚ',
  'sinners': 'ˈsɪn.ɚz',
  'offences': 'əˈfen.sɪz',
  'arrant': 'ˈer.ənt',
  'knaves': 'neɪvz',
  'dowry': 'ˈdaʊ.ri',
  'calumny': 'ˈkæl.əm.ni',
  'heavenly': 'ˈhev.ən.li',
  'powers': 'ˈpaʊ.ɚz',
  'courtier\'s': 'ˈkɔːr.t̬i.ɚz',
  'soldier\'s': 'ˈsoʊl.dʒɚz',
  'scholar\'s': 'ˈskɑː.lɚz',
  'tribute': 'ˈtrɪb.juːt',
  'by': 'baɪ',
  'no': 'noʊ',
  'means': 'miːnz',
  'keeps': 'kiːps',
  'aloof': 'əˈluːf',
  'it': 'ɪt',
  'fell': 'fel',
  'out': 'aʊt',
  'all': 'ɔːl',
  'my': 'maɪ',
  'heart': 'hɑːrt',
  'give': 'ɡɪv',
  'further': 'ˈfɝː.ðɚ',
  'edge': 'edʒ',
  'seeing': 'ˈsiː.ɪŋ',
  'unseen': 'ʌnˈsiːn',
  'wonted': 'ˈwoʊn.tɪd',
  'way': 'weɪ',
  'sugar': 'ˈʃʊɡ.ɚ',
  'heir': 'er',
  'to': 'tuː',
  'die': 'daɪ',
  'perchance': 'pɚˈtʃæns',
  'dream': 'driːm',
  'there’s': 'ðerz',
  'there\'s': 'ðerz',
  'rub': 'rʌb',
  'shuffled': 'ˈʃʌf.əld',
  'off': 'ɑːf',
  'this': 'ðɪs',
  'returns': 'rɪˈtɝːnz',
  'bear': 'ber',
  'those': 'ðoʊz',
  'we': 'wiː',
  'have': 'hæv',
  'fly': 'flaɪ',
  'others': 'ˈʌð.ɚz',
  'that': 'ðæt',
  'know': 'noʊ',
  'not': 'nɑːt',
  'make': 'meɪk',
  'us': 'ʌs',
  'turn': 'tɜːrn',
  'awry': 'əˈraɪ',
  'lose': 'luːz',
  'name': 'neɪm',
  'soft': 'sɑːft',
  'now': 'naʊ',
  'well': 'wel',
  'rich': 'rɪtʃ',
  'gifts': 'ɡɪfts',
  'wax': 'wæks',
  'poor': 'pʊr',
  'when': 'wen',
  'givers': 'ˈɡɪv.ɚz',
  'prove': 'pruːv',
  'admit': 'ədˈmɪt',
  'discourse': 'ˈdɪs.kɔːrs',
  'gives': 'ɡɪvz',
  'proof': 'pruːf',
  'at': 'æt',
  'beck': 'bek',
  'play': 'pleɪ',
  'fool': 'fuːl',
  'as': 'æz',
  'chaste': 'tʃeɪst',
  'ice': 'aɪs',
  'pure': 'pjʊr',
  'snow': 'snoʊ',
  'one': 'wʌn',
  'you': 'juː',
  'yourselves': 'jʊrˈselvz',
  'another': 'əˈnʌð.ɚ',
  'but': 'bʌt',
  'observed': 'əbˈzɝːvd',
  'observers': 'əbˈzɝː.vɚz',
  'tune': 'tuːn',
  'from': 'frʌm',
  'himself': 'hɪmˈself',
  'be': 'biː',
  'round': 'raʊnd',
  'in': 'ɪn',
  'ear': 'ɪr',
  'conference': 'ˈkɑːn.fɚ.əns',
  'must': 'mʌst',
  'unwatch\'d': 'ʌnˈwɑːtʃt',
  'go': 'ɡoʊ',
  'drift': 'drɪft',
  'circumstance': 'ˈsɝː.kəm.stæns',
  'puts': 'pʊts',
  'forward': 'ˈfɔːr.wɚd',
  'sounded': 'ˈsaʊn.dɪd',
  'confession': 'kənˈfeʃ.ən',
  'niggard': 'ˈnɪɡ.ɚd',
  'question': 'ˈkwes.tʃən',
  'demands': 'dɪˈmændz',
  'assay': 'əˈseɪ',
  'o\'er-raught': 'ˌoʊ.vɚˈrɔːt',
  'beseech\'d': 'bɪˈsiːtʃt',
  'entreat': 'ɪnˈtriːt',
  'closely': 'ˈkloʊs.li',
  'hither': 'ˈhɪð.ɚ',
  'affront': 'əˈfrʌnt',
  'bestow': 'bɪˈstoʊ',
  'ourselves': 'aʊrˈselvz',
  'encounter': 'ɪnˈkaʊn.t̬ɚ',
  'colour': 'ˈkʌl.ɚ',
  'nobler': 'ˈnoʊ.blɚ',
  'opposing': 'əˈpoʊ.zɪŋ',
  'consummation': 'ˌkɑːn.səˈmeɪ.ʃən',
  'respect': 'rɪˈspekt',
  'quietus': 'kwaɪˈiː.təs',
  'enterprises': 'ˈen.t̬ɚ.praɪ.zɪz',
  'pith': 'pɪθ',
  'moment': 'ˈmoʊ.mənt',
  're-deliver': 'ˌriː.dɪˈlɪv.ɚ',
  'aught': 'ɔːt',
  'honest': 'ˈɑː.nɪst',
  'commerce': 'ˈkɑː.mɝːs',
  'bawd': 'bɔːd',
  'translate': 'trænzˈleɪt',
  'relish': 'ˈrel.ɪʃ',
  'indifferent': 'ɪnˈdɪf.ɚ.ənt',
  'monsters': 'ˈmɑːn.stɚz',
  'paintings': 'ˈpeɪn.t̬ɪŋz',
  'jig': 'dʒɪɡ',
  'amble': 'ˈæm.bəl',
  'lisp': 'lɪsp',
  'nick-name': 'ˈnɪk.neɪm',
  'ignorance': 'ˈɪɡ.nɚ.əns',
  'disclose': 'dɪsˈkloʊz',
  'haply': 'ˈhæp.li',
  'variable': 'ˈver.i.ə.bəl',
  'objects': 'ˈɑːb.dʒekts',
  'expel': 'ɪkˈspel',
  'commencement': 'kəˈmens.mənt',
  'confine': 'kənˈfaɪn'
};

function getTermIpa(term) {
  // If exact match
  const tClean = term.toLowerCase().trim();
  if (singleWordIpa[tClean]) {
    return '/' + singleWordIpa[tClean] + '/';
  }
  // If multi-word, split words
  const words = tClean.split(/[\s,–—;:]+/).filter(Boolean);
  const ipaParts = words.map(w => {
    // strip punctuation
    const cleanW = w.replace(/[’']/g, "'").replace(/[^a-z'-]/g, '');
    return singleWordIpa[cleanW] || cleanW;
  });
  return '/' + ipaParts.join(' ') + '/';
}

const items = [];
for (let i = 0; i < matches.length; i++) {
  const start = matches[i].index + matches[i].matchLen;
  const end = i + 1 < matches.length ? matches[i + 1].index : raw.length;
  let block = raw.substring(start, end).trim();
  block = block.replace(/\n\t?Nhóm\s*\d+[\s\S]*?Chú giải và nguồn/gi, '').trim();

  const cols = block.split('\t').map(c => c.trim());
  const stt = matches[i].num;

  const col0Lines = cols[0].split('\n').map(l => l.trim()).filter(Boolean);
  const term = col0Lines[0];
  const location = col0Lines.slice(1).join(' · ');

  const wordType = cols[1];
  const basicMeaning = cols[2];
  const contextMeaning = cols[3];
  const sgkTranslation = cols[4];
  const notesAndSources = cols[5];

  const pId = getParagraphId(location, term);
  const ipa = getTermIpa(term);

  items.push({
    id: 'HAM-' + stt,
    term,
    ipa,
    location,
    wordType,
    basicMeaning,
    contextMeaning,
    sgkTranslation,
    notesAndSources,
    literaryAnalysis: notesAndSources,
    groupId: getGroup(stt),
    isSupplementaryTerm: stt <= 10,
    paragraphId: pId
  });
}

console.log('Processed all 234 items. Writing test JSON...');
fs.writeFileSync('scripts/parsed_hamlet_234.json', JSON.stringify(items, null, 2));
console.log('Done!');
