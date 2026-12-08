export const PHRASES = [
  {text:'A MAGIC HAT',          icon:'🎩'},
  {text:'FROSTY IS ALIVE',      icon:'✨'},
  {text:'THE SUN IS HOT',       icon:'☀️'},
  {text:'FROSTY CAN DANCE',     icon:'🕺'},
  {text:'IT IS SO COLD',        icon:'🥶'},
  {text:'KIDS PLAY IN THE SNOW',icon:'🧒'},
  {text:'A BIG SNOWMAN',        icon:'⛄'},
  {text:'HE HAS A BROOM',       icon:'🧹'},
  {text:'PLEASE DO NOT MELT',   icon:'💧'},
  {text:'BYE BYE FROSTY',       icon:'👋'},
  {text:'SNOW IS WHITE',        icon:'❄️'},
  {text:'A HAPPY SNOWMAN',      icon:'😄'}
];

export const WHEEL = [{v:1}, {v:2}, {v:3}, {v:1}, {v:2}, {v:3}, {v:'sun'}];

export const MELT_LINES = [null,
  ['It’s hot!', '好熱！'], ['Oh no!', '糟糕！'], ['Help me!', '救救我！'],
  ['Hurry, class!', '快一點！'], ['I’m melting!', '我快融化了！'], ['Nooo!', '不～！']];

export const CHEER_LINES = [['Yes!', '好耶！'], ['Great job!', '做得好！'], ['Thank you!', '謝謝你們！'], ['So cool!', '好涼快！'], ['You did it!', '你們好棒！']];
export const SLOT_COLORS = {1:'#5BC0BE', 2:'#E8467C', 3:'#F2C14E', 5:'#F28C4E', free:'#FBF7F0', freeC:'#CFEDEC', sun:'#1E1B2E', gift:'#A99BF5'};

export const TOUR = [
  {icon:'☃️', en:'Work together!',      zh:'全班一起合作！猜出句子，在 Frosty <b>融化</b>之前救救他！'},
  {icon:'🎡', en:'1. Spin the wheel',   zh:'按「<b>轉轉盤</b>」。轉盤決定每個字母可以得到幾片雪花 ❄️。'},
  {icon:'🔤', en:'2. Say a consonant',  zh:'說出一個<b>子音</b>（不是 A E I O U）。<br>答對：字母每出現一次，就得到雪花！<br>答錯：Frosty 會融化一點。'},
  {icon:'🤔', en:'Which words?',        zh:'看下面的<b>單字</b>。放不進去的單字會<b>變灰色</b>，找到的單字會<b>變綠色</b>！<br>不知道說什麼？看 💡 提示：<b>三個字母裡有兩個是對的</b>！'},
  {icon:'🅰️', en:'3. Buy letters',     zh:'母音 A E I O U：按綠色「<b>買母音</b>」，花 <b>2 片雪花</b>。<br>子音：按紫色「<b>買子音</b>」，花 <b>3 片雪花</b>。'},
  {icon:'☀️', en:'Watch out for the Sun!', zh:'轉盤上有 <b>❄️1</b>、<b>❄️2</b>、<b>❄️3</b> 和 <b>☀️ SUN</b>。<br>轉到太陽：Frosty 會融化！'},
  {icon:'⭐', en:'Save Frosty, get stars', zh:'救回 Frosty 就能得到 <b>1–3 顆星星</b>。<br>最後還有<b>加分回合</b>，打破全班紀錄吧！'}
];

export const RULES = {tileStep:.45, lives:5, vowelPrice:2, consonantPrice:3, bonusSeconds:15, bonusGiven:'RSTLNE', bonusConsonants:3, bonusVowels:1, bonusStars:3};
export const VOWELS = 'AEIOU';
export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const EXTRA_WORDS = ['HE','SHE','IT','WE','IS','ARE','IN','ON','AT','TO','NO','SO','DO','GO','UP','MY','ME','THE','CAN','HAS','SEE','YOU','BYE','RED','BIG','HOT','SAD','FUN','RUN','ICE','DAY','SUN','HAT','DOG','CAT',
  'COLD','SNOW','NOSE','EYES','COAL','PIPE','PLAY','JUMP','SING','SONG','KIDS','TREE','STAR','BLUE','MOON','CAKE','BALL','BOOK','GOOD','MELT','TOWN','STOP','FAST','SLOW','HELP',
  'SCARF','HAPPY','WHITE','SMALL','NIGHT','HELLO','DANCE','MAGIC','BROOM','FUNNY','SUNNY','CANDY',
  'WINTER','FROSTY','ALIVE','PLEASE','FRIEND','SNOWMAN','CHILDREN'];

export const WORD_BANK_SIZE = 12;
export const LETTER_ORDER = {consonant:'TNSRHLDCMWYFGPBVKJXQZ', vowel:'EAOIU'};
