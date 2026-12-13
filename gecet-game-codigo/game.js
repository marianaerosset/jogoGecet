const categories = [
  {name:'História',color:'#fdc868',questions:[
    ['Em que ano foi proclamada a Independência do Brasil?', ['1808','1822','1888','1889'],1],
    ['Quem foi o primeiro presidente do Brasil?', ['Getúlio Vargas','Floriano Peixoto','Deodoro da Fonseca','Juscelino Kubitschek'],2]]},
  {name:'Entretenimento',color:'#aa90f9',questions:[
    ['Qual personagem da Nintendo é irmão de Luigi?', ['Sonic','Kirby','Link','Mario'],3],
    ['Em qual filme de animação aparece a personagem Elsa?', ['Frozen','Moana','Valente','Encanto'],0]]},
  {name:'Geografia',color:'#a5d9a1',questions:[
    ['Qual é a capital do Amazonas?', ['Belém','Porto Velho','Rio Branco','Manaus'],3],
    ['Em qual continente fica a maior parte do Egito?', ['Europa','África','Oceania','América'],1]]},
  {name:'Esportes',color:'#83c6e3',questions:[
    ['Quantos jogadores de cada equipe começam uma partida de futebol de campo?', ['7','9','11','12'],2],
    ['Em qual esporte se usa uma peteca e uma raquete?', ['Badminton','Tênis','Squash','Vôlei'],0]]},
  {name:'Artes',color:'#ff6f68',questions:[
    ['Quem pintou a Mona Lisa?', ['Michelangelo','Pablo Picasso','Leonardo da Vinci','Claude Monet'],2],
    ['Qual artista brasileira pintou Abaporu?', ['Anita Malfatti','Tarsila do Amaral','Djanira','Tomie Ohtake'],1]]},
  {name:'GECET',color:'#f4a8d5',questions:[
    ['Qual foi a maior invenção de Hedy Lamarr?', ['Radar meteorológico','Salto de frequência','Fibra óptica','Código Morse'],1],
    ['Quem foi a primeira mulher a ganhar um Prêmio Nobel?', ['Marie Curie','Ada Lovelace','Rosalind Franklin','Bertha von Suttner'],0]]},
  {name:'Ciência e Tecnologia',lines:['Ciência e','Tecnologia'],color:'#baf4a8',questions:[
    ['Qual planeta é conhecido como Planeta Vermelho?', ['Vênus','Marte','Júpiter','Saturno'],1],
    ['Que gás as plantas absorvem durante a fotossíntese?', ['Oxigênio','Hélio','Nitrogênio','Dióxido de carbono'],3]]},
  {name:'Matemática',color:'#bd9ce8',questions:[
    ['Quantos lados tem um hexágono?', ['Cinco','Sete','Oito','Seis'],3],
    ['Quanto é 12 × 8?', ['84','96','104','108'],1]]}
];
const $ = id => document.getElementById(id);
const tileWidth = 489;
const stripWidth = tileWidth * categories.length;
const tileCenter = tileWidth / 2;
const tiles = categories.map((category, index) => {
  const lines = category.lines ?? [category.name];
  const text = lines.map((line, row) =>
    '<tspan x="244.5" y="' + (lines.length === 1 ? 190 : 159 + 54 * row) + '">' +
    line.toLocaleUpperCase('pt-BR') + '</tspan>'
  ).join('');
  return '<g transform="translate(' + index * tileWidth + ' 0)">' +
    '<rect x="12" y="21" width="465" height="312" fill="' + category.color + '"/>' +
    '<text text-anchor="middle" fill="#250604" font-family="system-ui,sans-serif" font-size="43" font-weight="900">' +
    text + '</text></g>';
}).join('');
const stripSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + stripWidth + ' 349" preserveAspectRatio="none">' +
  '<rect width="100%" height="100%" fill="#250604"/>' + tiles + '</svg>';
$('strip').style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(stripSvg) + '")';
$('strip').style.setProperty('--strip-width', stripWidth / 19.21 + 'cqw');

const total = 6;
const duration = 30;
let signup = false;
let busy = false;
let player = '';
let played, score, errors, decks, offset, question, clock, answered;

function show(id, focus) {
  for (const screen of document.querySelectorAll('.stage')) screen.hidden = screen.id !== id;
  $(focus).focus();
}

function resetGame() {
  played = score = errors = 0;
  offset = 1921 / 2 - tileCenter;
  decks = categories.map(category => [...category.questions]);
  $('strip').style.transition = 'none';
  $('strip').style.setProperty('--offset', offset / 19.21 + 'cqw');
  showWheel();
}

function showWheel() {
  $('points').textContent = 'PONTOS: ' + score;
  $('errors').textContent = 'ERROS: ' + errors;
  $('round').textContent = 'Rodada ' + (played + 1) + ' de ' + total;
  $('reveal').hidden = true;
  $('spin').disabled = $('exit').disabled = false;
  $('spin').textContent = 'Girar roleta';
  show('wheel','spin');
}

$('spin').onclick = () => {
  $('spin').disabled = $('exit').disabled = true;
  $('spin').textContent = 'Girando…';
  const available = categories.map((_, index) => index).filter(index => decks[index].length);
  const index = available[Math.floor(Math.random() * available.length)];
  const target = 1921 / 2 - (tileCenter + tileWidth * index);
  const period = stripWidth;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  offset += 3 * period + ((target - offset) % period + period) % period;
  $('strip').style.transition = reduced ? 'none' : '';
  $('strip').style.setProperty('--offset', offset / 19.21 + 'cqw');
  setTimeout(() => {
    const category = categories[index];
    $('category').textContent = category.name.toLocaleUpperCase('pt-BR') + '!';
    $('category').style.color = category.color;
    $('reveal').hidden = false;
    const deck = decks[index];
    question = deck.splice(Math.floor(Math.random() * deck.length), 1)[0];
    setTimeout(openQuestion, 1000);
  }, reduced ? 0 : 2650);
};

function openQuestion() {
  answered = false;
  $('question').textContent = question[0];
  $('feedback').textContent = '';
  $('next').hidden = true;
  $('answers').replaceChildren(...question[1].map((option, index) => {
    const button = document.createElement('button');
    button.textContent = option;
    button.onclick = () => answer(index);
    return button;
  }));
  const end = performance.now() + duration * 1000;
  show('quiz','question');
  function tick() {
    const remaining = Math.max(0, (end - performance.now()) / 1000);
    $('timer').firstElementChild.style.width = 100 * remaining / duration + '%';
    $('timer').setAttribute('aria-valuenow', Math.ceil(remaining));
    if (remaining === 0) answer(-1);
  }
  clock = setInterval(tick, 75);
  tick();
}

function answer(index) {
  if (answered) return;
  answered = true;
  clearInterval(clock);
  const correct = question[2];
  const won = index === correct;
  played++;
  if (won) score += 10;
  else errors++;
  Array.from($('answers').children).forEach((button, i) => {
    button.disabled = true;
    if (i === correct) button.classList.add('correct');
    else if (i === index) button.classList.add('wrong');
  });
  $('feedback').textContent = won ? 'Acertou! +10 pontos.' :
    (index < 0 ? 'Tempo esgotado. ' : 'Errou. ') + 'Resposta correta: ' + question[1][correct] + '.';
  $('next').textContent = played === total ? 'Ver resultado' : 'Continuar';
  $('next').hidden = false;
  $('next').focus();
}

$('next').onclick = () => {
  if (played < total) {
    showWheel();
    return;
  }
  $('summary').textContent = player + ', você fez ' + score + ' pontos e acertou ' + (played - errors) + ' de ' + total + ' perguntas.';
  show('result','result-title');
};
$('again').onclick = resetGame;
function leave() {
  $('form').reset();
  $('auth-error').textContent = '';
  show('auth','email');
}
$('exit').onclick = $('logout').onclick = leave;
$('guest').onclick = () => {
  player = 'Visitante';
  resetGame();
};

$('switch').onclick = () => {
  signup = !signup;
  $('name-field').hidden = $('name').disabled = !signup;
  $('name').required = signup;
  $('form').classList.toggle('signup',signup);
  $('password').autocomplete = signup ? 'new-password' : 'current-password';
  $('auth-title').textContent = signup ? 'CADASTRO' : 'LOGIN';
  $('submit').textContent = signup ? 'Cadastrar' : 'Entrar';
  $('switch').textContent = signup ? 'Já tem uma conta? Entre' : 'Não tem uma conta? Faça seu cadastro';
  $('auth-error').textContent = '';
  $(signup ? 'name' : 'email').focus();
};

async function passwordProof(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const proof = await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:210000,hash:'SHA-256'},key,256);
  return Array.from(new Uint8Array(proof)).join(',');
}

$('form').onsubmit = async event => {
  event.preventDefault();
  if (busy) return;
  busy = true;
  $('submit').disabled = $('switch').disabled = $('guest').disabled = true;
  $('auth-error').textContent = '';
  const email = $('email').value.trim().toLowerCase();
  const key = 'gecet:profile:' + email;
  const password = $('password').value;
  try {
    const existing = JSON.parse(localStorage.getItem(key));
    if (signup) {
      if (existing) {
        $('auth-error').textContent = 'Este e-mail já tem uma conta neste navegador.';
        return;
      }
      const name = $('name').value.trim();
      if (!name) {
        $('auth-error').textContent = 'Informe seu nome.';
        return;
      }
      const salt = crypto.randomUUID();
      localStorage.setItem(key,JSON.stringify({name,salt,proof:await passwordProof(password,salt)}));
      player = name;
    } else {
      if (!existing || existing.proof !== await passwordProof(password,existing.salt)) {
        $('auth-error').textContent = 'E-mail ou senha inválidos.';
        return;
      }
      player = existing.name;
    }
    $('form').reset();
    if (signup) $('switch').onclick();
    resetGame();
  } catch {
    $('auth-error').textContent = 'A conta local está indisponível. Você pode jogar como visitante.';
  } finally {
    busy = false;
    $('submit').disabled = $('switch').disabled = $('guest').disabled = false;
  }
};
