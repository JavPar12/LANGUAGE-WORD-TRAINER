/**
 * starter-deck.js - ready-made decks with the most common words.
 *
 * HOW TO ADD WORDS: add one more line to a list below, in this order:
 *   [word in the language being learned, Spanish, English]
 * HOW TO ADD A LANGUAGE: add a new key to STARTER_DECKS (for example 'fr')
 * with the same structure. The "deckKey" of each list is also the key of its
 * name in i18n.js (for example "deck.greetings").
 */
import { t } from './i18n.js';

/** Index of each language inside a word line. */
const COLUMN = { target: 0, es: 1, en: 2 };

export const STARTER_DECKS = {
  'pt-BR': [
    {
      deckKey: 'deck.greetings',
      words: [
        ['olá', 'hola', 'hello'],
        ['oi', 'hola (informal)', 'hi'],
        ['bom dia', 'buenos días', 'good morning'],
        ['boa tarde', 'buenas tardes', 'good afternoon'],
        ['boa noite', 'buenas noches', 'good evening / good night'],
        ['tchau', 'chao', 'bye'],
        ['até logo', 'hasta luego', 'see you later'],
        ['até amanhã', 'hasta mañana', 'see you tomorrow'],
        ['obrigado', 'gracias', 'thank you'],
        ['de nada', 'de nada', 'you are welcome'],
        ['por favor', 'por favor', 'please'],
        ['desculpa', 'perdón', 'sorry'],
        ['com licença', 'con permiso', 'excuse me'],
        ['sim', 'sí', 'yes'],
        ['não', 'no', 'no'],
        ['tudo bem?', '¿todo bien?', 'how are you?'],
        ['prazer', 'mucho gusto', 'nice to meet you'],
        ['bem-vindo', 'bienvenido', 'welcome'],
        ['parabéns', 'felicidades', 'congratulations'],
        ['saúde', 'salud', 'bless you / cheers'],
        ['boa sorte', 'buena suerte', 'good luck'],
        ['como vai?', '¿cómo estás?', 'how are you doing?'],
        ['muito bem', 'muy bien', 'very well'],
        ['não entendo', 'no entiendo', 'I do not understand'],
        ['fale devagar', 'habla despacio', 'speak slowly']
      ]
    },
    {
      deckKey: 'deck.basics',
      words: [
        ['eu', 'yo', 'I'],
        ['você', 'usted / tú', 'you'],
        ['ele', 'él', 'he'],
        ['ela', 'ella', 'she'],
        ['nós', 'nosotros', 'we'],
        ['eles', 'ellos', 'they'],
        ['meu', 'mi / mío', 'my'],
        ['seu', 'su / tu', 'your'],
        ['isso', 'eso', 'that'],
        ['isto', 'esto', 'this'],
        ['o', 'el', 'the (masculine)'],
        ['a', 'la', 'the (feminine)'],
        ['um', 'un', 'a / one (masculine)'],
        ['uma', 'una', 'a / one (feminine)'],
        ['de', 'de', 'of / from'],
        ['em', 'en', 'in / on'],
        ['para', 'para', 'for / to'],
        ['com', 'con', 'with'],
        ['sem', 'sin', 'without'],
        ['por', 'por', 'by / for'],
        ['sobre', 'sobre', 'about / on'],
        ['entre', 'entre', 'between'],
        ['e', 'y', 'and'],
        ['ou', 'o', 'or'],
        ['mas', 'pero', 'but'],
        ['também', 'también', 'also'],
        ['muito', 'mucho', 'very / a lot'],
        ['pouco', 'poco', 'little'],
        ['mais', 'más', 'more'],
        ['menos', 'menos', 'less'],
        ['tudo', 'todo', 'everything'],
        ['nada', 'nada', 'nothing'],
        ['algo', 'algo', 'something'],
        ['sempre', 'siempre', 'always'],
        ['nunca', 'nunca', 'never']
      ]
    },
    {
      deckKey: 'deck.questions',
      words: [
        ['o que', 'qué', 'what'],
        ['quem', 'quién', 'who'],
        ['onde', 'dónde', 'where'],
        ['quando', 'cuándo', 'when'],
        ['por que', 'por qué', 'why'],
        ['porque', 'porque', 'because'],
        ['como', 'cómo / como', 'how / like'],
        ['qual', 'cuál', 'which'],
        ['quanto', 'cuánto', 'how much'],
        ['quantos', 'cuántos', 'how many'],
        ['se', 'si', 'if'],
        ['que', 'que', 'that'],
        ['então', 'entonces', 'then / so'],
        ['agora', 'ahora', 'now'],
        ['depois', 'después', 'after'],
        ['antes', 'antes', 'before'],
        ['aqui', 'aquí', 'here'],
        ['lá', 'allá', 'there'],
        ['perto', 'cerca', 'near'],
        ['longe', 'lejos', 'far'],
        ['talvez', 'quizás', 'maybe'],
        ['já', 'ya', 'already'],
        ['ainda', 'todavía', 'still / yet'],
        ['só', 'solo', 'only'],
        ['junto', 'junto', 'together']
      ]
    },
    {
      deckKey: 'deck.verbs',
      words: [
        ['ser', 'ser', 'to be (permanent)'],
        ['estar', 'estar', 'to be (state)'],
        ['ter', 'tener', 'to have'],
        ['haver', 'haber', 'to exist / there is'],
        ['fazer', 'hacer', 'to do / to make'],
        ['ir', 'ir', 'to go'],
        ['vir', 'venir', 'to come'],
        ['ver', 'ver', 'to see'],
        ['dar', 'dar', 'to give'],
        ['saber', 'saber', 'to know (a fact)'],
        ['conhecer', 'conocer', 'to know (a person)'],
        ['poder', 'poder', 'can / to be able'],
        ['querer', 'querer', 'to want'],
        ['dizer', 'decir', 'to say'],
        ['falar', 'hablar', 'to speak'],
        ['pedir', 'pedir', 'to ask for'],
        ['perguntar', 'preguntar', 'to ask (a question)'],
        ['responder', 'responder', 'to answer'],
        ['comer', 'comer', 'to eat'],
        ['beber', 'beber', 'to drink'],
        ['dormir', 'dormir', 'to sleep'],
        ['acordar', 'despertar', 'to wake up'],
        ['trabalhar', 'trabajar', 'to work'],
        ['estudar', 'estudiar', 'to study'],
        ['aprender', 'aprender', 'to learn'],
        ['ensinar', 'enseñar', 'to teach'],
        ['ler', 'leer', 'to read'],
        ['escrever', 'escribir', 'to write'],
        ['ouvir', 'oír', 'to hear'],
        ['escutar', 'escuchar', 'to listen'],
        ['olhar', 'mirar', 'to look'],
        ['pensar', 'pensar', 'to think'],
        ['entender', 'entender', 'to understand'],
        ['gostar', 'gustar', 'to like'],
        ['amar', 'amar', 'to love'],
        ['precisar', 'necesitar', 'to need'],
        ['usar', 'usar', 'to use'],
        ['comprar', 'comprar', 'to buy'],
        ['vender', 'vender', 'to sell'],
        ['pagar', 'pagar', 'to pay'],
        ['abrir', 'abrir', 'to open'],
        ['fechar', 'cerrar', 'to close'],
        ['chegar', 'llegar', 'to arrive'],
        ['sair', 'salir', 'to leave / go out'],
        ['voltar', 'volver', 'to return'],
        ['ficar', 'quedarse', 'to stay'],
        ['morar', 'vivir', 'to live (reside)'],
        ['viver', 'vivir', 'to live'],
        ['esperar', 'esperar', 'to wait / to hope'],
        ['ajudar', 'ayudar', 'to help'],
        ['trazer', 'traer', 'to bring'],
        ['levar', 'llevar', 'to take'],
        ['encontrar', 'encontrar', 'to find'],
        ['começar', 'empezar', 'to start'],
        ['terminar', 'terminar', 'to finish'],
        ['andar', 'caminar', 'to walk'],
        ['correr', 'correr', 'to run'],
        ['chamar', 'llamar', 'to call'],
        ['cozinhar', 'cocinar', 'to cook'],
        ['jogar', 'jugar', 'to play (a game)']
      ]
    },
    {
      deckKey: 'deck.people',
      words: [
        ['pessoa', 'persona', 'person'],
        ['homem', 'hombre', 'man'],
        ['mulher', 'mujer', 'woman'],
        ['menino', 'niño', 'boy'],
        ['menina', 'niña', 'girl'],
        ['criança', 'niño / niña', 'child'],
        ['amigo', 'amigo', 'friend'],
        ['família', 'familia', 'family'],
        ['mãe', 'madre', 'mother'],
        ['pai', 'padre', 'father'],
        ['filho', 'hijo', 'son'],
        ['filha', 'hija', 'daughter'],
        ['irmão', 'hermano', 'brother'],
        ['irmã', 'hermana', 'sister'],
        ['avô', 'abuelo', 'grandfather'],
        ['avó', 'abuela', 'grandmother'],
        ['tio', 'tío', 'uncle'],
        ['tia', 'tía', 'aunt'],
        ['primo', 'primo', 'cousin'],
        ['marido', 'esposo', 'husband'],
        ['esposa', 'esposa', 'wife'],
        ['namorado', 'novio', 'boyfriend'],
        ['namorada', 'novia', 'girlfriend'],
        ['vizinho', 'vecino', 'neighbor'],
        ['professor', 'profesor', 'teacher'],
        ['aluno', 'alumno', 'student'],
        ['médico', 'médico', 'doctor'],
        ['colega', 'compañero', 'colleague'],
        ['chefe', 'jefe', 'boss'],
        ['nome', 'nombre', 'name']
      ]
    },
    {
      deckKey: 'deck.food',
      words: [
        ['comida', 'comida', 'food'],
        ['água', 'agua', 'water'],
        ['café', 'café', 'coffee'],
        ['leite', 'leche', 'milk'],
        ['suco', 'jugo', 'juice'],
        ['cerveja', 'cerveza', 'beer'],
        ['vinho', 'vino', 'wine'],
        ['pão', 'pan', 'bread'],
        ['arroz', 'arroz', 'rice'],
        ['feijão', 'frijoles', 'beans'],
        ['carne', 'carne', 'meat'],
        ['frango', 'pollo', 'chicken'],
        ['peixe', 'pescado', 'fish'],
        ['ovo', 'huevo', 'egg'],
        ['queijo', 'queso', 'cheese'],
        ['manteiga', 'mantequilla', 'butter'],
        ['salada', 'ensalada', 'salad'],
        ['sopa', 'sopa', 'soup'],
        ['fruta', 'fruta', 'fruit'],
        ['maçã', 'manzana', 'apple'],
        ['banana', 'plátano', 'banana'],
        ['laranja', 'naranja', 'orange'],
        ['limão', 'limón', 'lemon'],
        ['tomate', 'jitomate', 'tomato'],
        ['batata', 'papa', 'potato'],
        ['cebola', 'cebolla', 'onion'],
        ['açúcar', 'azúcar', 'sugar'],
        ['sal', 'sal', 'salt'],
        ['sobremesa', 'postre', 'dessert'],
        ['café da manhã', 'desayuno', 'breakfast'],
        ['almoço', 'comida (del mediodía)', 'lunch'],
        ['jantar', 'cena', 'dinner']
      ]
    },
    {
      deckKey: 'deck.places',
      words: [
        ['casa', 'casa', 'house'],
        ['apartamento', 'departamento', 'apartment'],
        ['cidade', 'ciudad', 'city'],
        ['país', 'país', 'country'],
        ['rua', 'calle', 'street'],
        ['escola', 'escuela', 'school'],
        ['universidade', 'universidad', 'university'],
        ['trabalho', 'trabajo', 'work / job'],
        ['escritório', 'oficina', 'office'],
        ['loja', 'tienda', 'store'],
        ['mercado', 'mercado', 'market'],
        ['restaurante', 'restaurante', 'restaurant'],
        ['hospital', 'hospital', 'hospital'],
        ['banco', 'banco', 'bank / bench'],
        ['igreja', 'iglesia', 'church'],
        ['praça', 'plaza', 'square'],
        ['parque', 'parque', 'park'],
        ['praia', 'playa', 'beach'],
        ['aeroporto', 'aeropuerto', 'airport'],
        ['estação', 'estación', 'station'],
        ['ônibus', 'autobús', 'bus'],
        ['carro', 'coche / carro', 'car'],
        ['metrô', 'metro', 'subway'],
        ['trem', 'tren', 'train'],
        ['avião', 'avión', 'airplane'],
        ['hotel', 'hotel', 'hotel'],
        ['passagem', 'boleto / pasaje', 'ticket'],
        ['viagem', 'viaje', 'trip'],
        ['mapa', 'mapa', 'map'],
        ['esquerda', 'izquierda', 'left'],
        ['direita', 'derecha', 'right'],
        ['reto', 'derecho', 'straight']
      ]
    },
    {
      deckKey: 'deck.time',
      words: [
        ['hoje', 'hoy', 'today'],
        ['amanhã', 'mañana', 'tomorrow'],
        ['ontem', 'ayer', 'yesterday'],
        ['dia', 'día', 'day'],
        ['semana', 'semana', 'week'],
        ['mês', 'mes', 'month'],
        ['ano', 'año', 'year'],
        ['hora', 'hora', 'hour'],
        ['minuto', 'minuto', 'minute'],
        ['manhã', 'mañana (parte del día)', 'morning'],
        ['tarde', 'tarde', 'afternoon'],
        ['noite', 'noche', 'night'],
        ['segunda-feira', 'lunes', 'Monday'],
        ['terça-feira', 'martes', 'Tuesday'],
        ['quarta-feira', 'miércoles', 'Wednesday'],
        ['quinta-feira', 'jueves', 'Thursday'],
        ['sexta-feira', 'viernes', 'Friday'],
        ['sábado', 'sábado', 'Saturday'],
        ['domingo', 'domingo', 'Sunday'],
        ['um', 'uno', 'one'],
        ['dois', 'dos', 'two'],
        ['três', 'tres', 'three'],
        ['quatro', 'cuatro', 'four'],
        ['cinco', 'cinco', 'five'],
        ['seis', 'seis', 'six'],
        ['sete', 'siete', 'seven'],
        ['oito', 'ocho', 'eight'],
        ['nove', 'nueve', 'nine'],
        ['dez', 'diez', 'ten'],
        ['vinte', 'veinte', 'twenty'],
        ['cem', 'cien', 'one hundred'],
        ['mil', 'mil', 'one thousand'],
        ['primeiro', 'primero', 'first'],
        ['último', 'último', 'last']
      ]
    },
    {
      deckKey: 'deck.adjectives',
      words: [
        ['bom', 'bueno', 'good'],
        ['mau', 'malo', 'bad'],
        ['grande', 'grande', 'big'],
        ['pequeno', 'pequeño', 'small'],
        ['novo', 'nuevo', 'new'],
        ['velho', 'viejo', 'old'],
        ['jovem', 'joven', 'young'],
        ['bonito', 'bonito', 'pretty'],
        ['feio', 'feo', 'ugly'],
        ['fácil', 'fácil', 'easy'],
        ['difícil', 'difícil', 'difficult'],
        ['rápido', 'rápido', 'fast'],
        ['lento', 'lento', 'slow'],
        ['alto', 'alto', 'tall / high'],
        ['baixo', 'bajo', 'short / low'],
        ['quente', 'caliente', 'hot'],
        ['frio', 'frío', 'cold'],
        ['feliz', 'feliz', 'happy'],
        ['triste', 'triste', 'sad'],
        ['cansado', 'cansado', 'tired'],
        ['com fome', 'con hambre', 'hungry'],
        ['com sede', 'con sed', 'thirsty'],
        ['doente', 'enfermo', 'sick'],
        ['pronto', 'listo', 'ready'],
        ['diferente', 'diferente', 'different'],
        ['igual', 'igual', 'equal / same'],
        ['importante', 'importante', 'important'],
        ['barato', 'barato', 'cheap'],
        ['caro', 'caro', 'expensive'],
        ['cheio', 'lleno', 'full'],
        ['vazio', 'vacío', 'empty'],
        ['limpo', 'limpio', 'clean'],
        ['sujo', 'sucio', 'dirty'],
        ['certo', 'correcto', 'right / correct'],
        ['errado', 'equivocado', 'wrong']
      ]
    },
    {
      deckKey: 'deck.things',
      words: [
        ['coisa', 'cosa', 'thing'],
        ['porta', 'puerta', 'door'],
        ['janela', 'ventana', 'window'],
        ['mesa', 'mesa', 'table'],
        ['cadeira', 'silla', 'chair'],
        ['cama', 'cama', 'bed'],
        ['quarto', 'cuarto / habitación', 'bedroom'],
        ['cozinha', 'cocina', 'kitchen'],
        ['banheiro', 'baño', 'bathroom'],
        ['sala', 'sala', 'living room'],
        ['chave', 'llave', 'key'],
        ['livro', 'libro', 'book'],
        ['caderno', 'cuaderno', 'notebook'],
        ['caneta', 'bolígrafo / pluma', 'pen'],
        ['papel', 'papel', 'paper'],
        ['telefone', 'teléfono', 'phone'],
        ['celular', 'celular', 'cell phone'],
        ['computador', 'computadora', 'computer'],
        ['dinheiro', 'dinero', 'money'],
        ['bolsa', 'bolsa', 'bag'],
        ['roupa', 'ropa', 'clothes'],
        ['camisa', 'camisa', 'shirt'],
        ['calça', 'pantalón', 'pants'],
        ['sapato', 'zapato', 'shoe'],
        ['presente', 'regalo', 'gift'],
        ['música', 'música', 'music'],
        ['filme', 'película', 'movie'],
        ['jogo', 'juego', 'game'],
        ['problema', 'problema', 'problem'],
        ['ideia', 'idea', 'idea']
      ]
    },
    {
      deckKey: 'deck.nature',
      words: [
        ['sol', 'sol', 'sun'],
        ['lua', 'luna', 'moon'],
        ['estrela', 'estrella', 'star'],
        ['céu', 'cielo', 'sky'],
        ['chuva', 'lluvia', 'rain'],
        ['vento', 'viento', 'wind'],
        ['neve', 'nieve', 'snow'],
        ['tempo', 'tiempo / clima', 'time / weather'],
        ['mar', 'mar', 'sea'],
        ['rio', 'río', 'river'],
        ['montanha', 'montaña', 'mountain'],
        ['floresta', 'bosque / selva', 'forest'],
        ['árvore', 'árbol', 'tree'],
        ['flor', 'flor', 'flower'],
        ['terra', 'tierra', 'earth / land'],
        ['fogo', 'fuego', 'fire'],
        ['animal', 'animal', 'animal'],
        ['cachorro', 'perro', 'dog'],
        ['gato', 'gato', 'cat'],
        ['cavalo', 'caballo', 'horse'],
        ['vaca', 'vaca', 'cow'],
        ['pássaro', 'pájaro', 'bird'],
        ['peixe', 'pez', 'fish (live)'],
        ['mundo', 'mundo', 'world'],
        ['vida', 'vida', 'life']
      ]
    }
  ]
};

/**
 * Adds the starter deck of a language to the saved words (no repeated words).
 * @param {import('./vocabulary.js').default} vocabulary
 * @param {string} language - language being learned (for example "pt-BR")
 * @param {string} sourceLang - language of the user ("es" or "en")
 * @returns {{status: 'added'|'already'|'unavailable', count: number}}
 */
export function installStarterDeck(vocabulary, language, sourceLang) {
  const lists = STARTER_DECKS[language];
  if (!lists) return { status: 'unavailable', count: 0 };

  const column = COLUMN[sourceLang] ?? COLUMN.es;
  const items = [];
  lists.forEach(({ deckKey, words }) => {
    const list = t(deckKey);
    words.forEach((line) => {
      items.push({
        word: line[COLUMN.target],
        translation: line[column],
        language,
        sourceLanguage: sourceLang,
        list
      });
    });
  });

  const count = vocabulary.addWords(items);
  return { status: count > 0 ? 'added' : 'already', count };
}

/**
 * Connects every button with data-starter. After the deck is added it shows a
 * message in the closest [data-starter-message] and calls onDone.
 * @param {import('./vocabulary.js').default} vocabulary
 * @param {import('./settings.js').default} settings
 * @param {Function} [onDone] - called when words were added (to redraw the page)
 */
export function bindStarterButtons(vocabulary, settings, onDone = () => {}) {
  document.querySelectorAll('[data-starter]').forEach((button) => {
    button.addEventListener('click', () => {
      const result = installStarterDeck(vocabulary, settings.learningLang, settings.sourceLang);
      const box = button.closest('section, div')?.querySelector('[data-starter-message]');
      const messages = {
        added: t('starter.added', { count: result.count }),
        already: t('starter.already'),
        unavailable: t('starter.unavailable')
      };
      if (box) {
        box.replaceChildren();
        const paragraph = document.createElement('p');
        paragraph.className = `message message-${result.status === 'added' ? 'success' : 'info'}`;
        paragraph.setAttribute('role', 'status');
        paragraph.textContent = messages[result.status];
        box.append(paragraph);
      }
      if (result.status === 'added') onDone();
    });
  });
}
