const categories = [
  { name: 'História', color: '#fdc868' },
  { name: 'Entretenimento', color: '#aa90f9' },
  { name: 'Geografia', color: '#a5d9a1' },
  { name: 'Esportes', color: '#83c6e3' },
  { name: 'Artes', color: '#ff6f68' },
  { name: 'GECET', color: '#f4a8d5' },
  {
    name: 'Ciência e Tecnologia',
    color: '#baf4a8',
    lines: ['Ciência e', 'Tecnologia']
  },
  { name: 'Matemática', color: '#bd9ce8' }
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

const maxErrors = 2;
const duration = 30;
let signup = false;
let busy = false;
let player = '';
let user = null;
let played, score, errors, decks, offset, question, clock, answered;
let gameSessionId = null;

function show(id, focus) {
  for (const screen of document.querySelectorAll('.stage')) screen.hidden = screen.id !== id;
  $(focus).focus();
}

async function resetGame() {
  played = score = errors = 0;
  offset = 1921 / 2 - tileCenter;

  try {
    const token = localStorage.getItem('gecet_token');

    const categoriesResponse = await fetch(`${API_URL}/questions/categories`);
    const dbCategories = await categoriesResponse.json();

    if (!categoriesResponse.ok) {
      throw new Error('Não foi possível carregar as categorias.');
    }

    decks = await Promise.all(
      categories.map(async category => {
        const dbCategory = dbCategories.find(
          item => item.name === category.name
        );

        if (!dbCategory) {
          throw new Error(`Categoria não encontrada: ${category.name}`);
        }

        const response = await fetch(
          `${API_URL}/questions/${dbCategory.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          throw new Error(`Erro ao carregar ${category.name}.`);
        }

        return await response.json();
      })
    );

    $('strip').style.transition = 'none';
    $('strip').style.setProperty('--offset', offset / 19.21 + 'cqw');

    await startBackendGame();
    showWheel();

  } catch (error) {
    alert(error.message);
    showMenu();
  }
}

function showWheel() {
  $('points').textContent = 'PONTOS: ' + score;
  $('errors').textContent = 'ERROS: ' + errors + '/' + maxErrors;
  $('round').textContent = 'Rodada ' + (played + 1);
  $('reveal').hidden = true;
  $('spin').disabled = $('exit').disabled = false;
  $('spin').textContent = 'Girar roleta';
  show('wheel', 'spin');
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
  $('question').textContent = question.statement;
  $('feedback').textContent = '';
  $('next').hidden = true;
  $('answers').replaceChildren(...question.options.map((option, index) => {
    const button = document.createElement('button');
    button.textContent = option;
    button.onclick = () => answer(index);
    return button;
  }));
  const end = performance.now() + duration * 1000;
  show('quiz', 'question');
  function tick() {
    const remaining = Math.max(0, (end - performance.now()) / 1000);
    $('timer').firstElementChild.style.width = 100 * remaining / duration + '%';
    $('timer').setAttribute('aria-valuenow', Math.ceil(remaining));
    if (remaining === 0) answer(-1);
  }
  clock = setInterval(tick, 75);
  tick();
}

async function answer(index) {
  if (answered) return;

  answered = true;
  clearInterval(clock);

  try {
    const token = localStorage.getItem('gecet_token');

    const response = await fetch(`${API_URL}/games/answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        sessionId: gameSessionId,
        questionId: question.id,
        selectedOption: index
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erro || 'Erro ao enviar resposta.');
    }

    const won = data.correct;

    played++;
    score = data.score;
    errors = data.errors;

    Array.from($('answers').children).forEach((button, i) => {
      button.disabled = true;

      if (i === index) {
        button.classList.add(won ? 'correct' : 'wrong');
      }
    });

    $('feedback').textContent = won
      ? 'Acertou! +10 pontos.'
      : (index < 0 ? 'Tempo esgotado.' : 'Resposta incorreta.');

    $('next').textContent = gameOver() ? 'Ver ranking' : 'Continuar';
    $('next').hidden = false;
    $('next').focus();

 } catch (error) {
  alert(error.message);
  answered = false;
  $('next').hidden = true;
}
}

// O jogo termina no segundo erro (ou se as perguntas acabarem).
function gameOver() {
  return errors >= maxErrors || decks.every(deck => !deck.length);
}

$('next').onclick = () => {
  if (gameOver()) finishGame();
  else showWheel();
};


const API_URL = 'http://localhost:3000/api';

async function startBackendGame() {
  const token = localStorage.getItem('gecet_token');

  const response = await fetch(`${API_URL}/games/start`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.erro || 'Não foi possível iniciar a partida.');
  }

  gameSessionId = data.id;
  score = data.score;
  errors = data.errors;
}


async function signUp(username, email, password) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      username,
      email,
      password
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw {
      code: 'backend-error',
      message: data.erro || 'Erro ao cadastrar usuário.'
    };
  }

  localStorage.setItem('gecet_token', data.token);

return {
  uid: data.user.id,
  name: data.user.username
};
}

async function signIn(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email,
      password
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw {
      code: 'backend-error',
      message: data.erro || 'Erro ao realizar login.'
    };
  }

  localStorage.setItem('gecet_token', data.token);

  return {
    uid: data.user.id,
    name: data.user.username
  };
}


function signOutQuietly() {
  localStorage.removeItem('gecet_token');
}

// Guarda somente a melhor pontuação de cada jogador.


const errorMessages = {
  'backend-error': 'Erro ao realizar operação.',
  'timeout': 'O servidor demorou demais para responder. Verifique sua internet.',
  'network-error': 'Sem conexão com o servidor. Verifique sua internet.'
};


// Salva a melhor pontuação da conta e mostra o ranking compartilhado.
// Visitantes não são salvos, apenas comparados com o ranking atual.
async function finishGame() {
  $('next').disabled = $('exit').disabled = true;

  let mine = { name: player, score };
  let top = [];
  let rank = 1;
  let note = 'Sua partida: ' + score + ' pontos. ';

  try {
  // Se a partida ainda não terminou por limite de erros,
  // solicita ao backend o encerramento.
  if (errors < maxErrors) {
    const token = localStorage.getItem('gecet_token');

    const finishResponse = await fetch(`${API_URL}/games/finish`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ sessionId: gameSessionId })
    });

    const finishData = await finishResponse.json();

    if (!finishResponse.ok) {
      throw new Error(finishData.erro || 'Erro ao finalizar partida.');
    }
  }

  const response = await fetch(`${API_URL}/ranking`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error('Não foi possível carregar o ranking.');
    }

    top = data;

    const position = top.findIndex(
      item => item.username === player
    );

    rank = position >= 0 ? position + 1 : Infinity;

    note += 'Pontuação consultada no ranking.';

  } catch (error) {
     console.error('Erro ao finalizar partida ou carregar ranking:', error);
    note += 'Ranking indisponível: ' + error.message;
  }



  $('next').disabled = $('exit').disabled = false;

  showRanking(top, mine, rank, user && user.uid, note);
}

const pointsText = score => score + (score === 1 ? ' ponto' : ' pontos');

function showRanking(top, mine, rank, uid, note) {
  const entries = top.map(entry => ({
    ...entry,
    name: entry.username,
    me: entry.username === player
  }));

  const me = entries.find(entry => entry.me) ||
    (mine && { ...mine, me: true });

  if (me && !entries.includes(me) && rank <= 5) {
    entries.splice(rank - 1, 0, me);
  }

  entries.splice(5);

  [1, 2, 3].forEach(place => {
    const entry = entries[place - 1];
    const slot = $('place' + place);

    slot.classList.toggle('me', Boolean(entry && entry.me));
    slot.querySelector('.name').textContent = entry ? entry.name : '—';
    slot.querySelector('.pts').textContent = entry ? pointsText(entry.score) : '';
  });

  const rows = entries.slice(3, 5).map((entry, i) => [i + 4, entry]);

  if (me && !entries.includes(me)) {
    rows.push([rank, me]);
  }

  $('rank-list').replaceChildren(...rows.map(([position, entry]) => {
    const row = document.createElement('li');
    row.classList.toggle('me', entry.me);

    for (const [tag, text] of [
      ['b', position],
      ['span', entry.me ? 'Você (' + entry.name + ')' : entry.name],
      ['em', pointsText(entry.score)]
    ]) {
      const cell = document.createElement(tag);
      cell.textContent = text;
      row.append(cell);
    }

    return row;
  }));

  $('ranking-note').textContent = note;
  show('ranking', 'ranking-title');
}

// Tela intermediária: aparece depois do login (ou de entrar como visitante) e ao fim de cada partida.
let session = false;
function showMenu() {
  session = true;
  $('menu-name').textContent = player + ', o que você quer fazer?';
  $('menu-error').textContent = '';
  show('menu', 'play');
}

function showStart() {
  $('start-error').textContent = '';
  show('start', 'start-play');
}

function leave() {
  if (user) signOutQuietly();
  user = null;
  session = false;
  $('form').reset();
  if (signup) $('switch').onclick();
  $('auth-error').textContent = '';
  showStart();
}
$('start-play').onclick = () => {
  if (signup) $('switch').onclick();
  $('auth-error').textContent = '';
  show('auth', 'email');
};
$('start-credits').onclick = () => show('credits', 'credits-title');
$('auth-home').onclick = () => {
  if (signup) {
    $('form').reset();
    $('switch').onclick();
  } else {
    leave();
  }
};
$('home').onclick = () => (session ? showMenu() : showStart());
$('play').onclick = () => {
  if (!user || !localStorage.getItem('gecet_token')) {
    alert('Faça login para iniciar uma partida.');
    return;
  }

  resetGame();
};
$('menu-exit').onclick = leave;
$('credits-back').onclick = () => (session ? showMenu() : showStart());
// Ver o pódio sem jogar (da tela de login ou do menu). Com conta, mostra também a sua posição.
async function viewRanking(button, errorEl) {
  button.disabled = true;
  errorEl.textContent = 'Carregando ranking...';

  try {
    const response = await fetch(`${API_URL}/ranking`);
    const top = await response.json();

    if (!response.ok) {
      throw new Error('Não foi possível carregar o ranking.');
    }

    errorEl.textContent = '';

    const rank = top.findIndex(
      entry => entry.username === player
    );

    showRanking(
      top,
      null,
      rank >= 0 ? rank + 1 : Infinity,
      user && user.uid,
      'Ranking geral.'
    );

  } catch (error) {
    errorEl.textContent =
      'Ranking indisponível: ' + error.message;

  } finally {
    button.disabled = false;
  }
}
$('start-ranking').onclick = () => viewRanking($('start-ranking'), $('start-error'));
$('menu-ranking').onclick = () => viewRanking($('menu-ranking'), $('menu-error'));
// Sair no meio da partida mantém os pontos já feitos no ranking.
$('exit').onclick = () => {
  if (user && score > 0) finishGame();
  else showMenu();
};
$('guest').onclick = () => {
  player = 'Visitante';
  user = null;
  showMenu();
};

$('switch').onclick = () => {
  signup = !signup;
  $('name-field').hidden = $('name').disabled = !signup;
  $('name').required = signup;
  $('form').classList.toggle('signup', signup);
  $('password').autocomplete = signup ? 'new-password' : 'current-password';
  $('auth-title').textContent = signup ? 'CADASTRO' : 'LOGIN';
  $('submit').textContent = signup ? 'Cadastrar' : 'Entrar';
  $('switch').textContent = signup ? 'Já tem uma conta? Entre' : 'Não tem uma conta? Faça seu cadastro';
  $('auth-error').textContent = '';
  $(signup ? 'name' : 'email').focus();
};



$('form').onsubmit = async event => {
  event.preventDefault();

  if (busy) return;

  busy = true;
  $('submit').disabled = $('switch').disabled = $('guest').disabled = $('auth-home').disabled = true;
  $('auth-error').textContent = '';

  const email = $('email').value.trim().toLowerCase();
  const password = $('password').value;

  try {
    if (signup) {
      const name = $('name').value.trim();

      if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(name)) {
        $('auth-error').textContent =
          'Nome de usuário: 3 a 20 letras, números, "_", "." ou "-".';
        return;
      }

      user = await signUp(name, email, password);

    } else {
      user = await signIn(email, password);
    }

    player = user.name;

    $('form').reset();

    if (signup) $('switch').onclick();

    showMenu();

  } catch (error) {
    $('auth-error').textContent =
      error.message ||
      errorMessages[error.code] ||
      'Não foi possível realizar a operação. Tente novamente.';

  } finally {
    busy = false;
    $('submit').disabled = $('switch').disabled = $('guest').disabled = $('auth-home').disabled = false;
  }
};