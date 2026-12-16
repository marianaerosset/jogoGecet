const categories = [
  {
    name: 'História', color: '#fdc868', questions: [
      ['Quais dos seguintes povos antigos NÃO eram classificados como helênicos (gregos)?', ['Dórios', 'Aqueus', 'Jônios', 'Ilírios'], 3],
      ['Qual desses marcos não está incluído nas originais \'Sete Maravilhas do Mundo Antigo\'?', ['Grande Muralha da China', 'Grande Pirâmide de Gizé', 'Colosso de Rodes', 'Jardins Suspensos da Babilônia'], 0],
      ['O RMS Titanic afundou durante sua viagem inaugural de Southampton, Inglaterra, para qual cidade americana?', ['Boston', 'Filadélfia', 'Nova York', 'Washington'], 2],
      ['Qual é amplamente considerada a civilização mais antiga conhecida pela humanidade?', ['Suméria', 'Babilônia', 'Assíria', 'Fenícia'], 0],
      ['Quem sucedeu Josef Stalin como líder da União Soviética?', ['Lavrentiy Beria', 'Vyacheslav Molotov', 'Georgy Malenkov', 'Nikita Khrushchev'], 3],
      ['Quem liderou a Revolução Comunista da Rússia?', ['Joseph Stalin', 'Vladimir Lenin', 'Vladimir Putin', 'Mikhail Gorbachev'], 1],
      ['Qual batalha foi a mais longa da Primeira Guerra Mundial, durando aproximadamente 303 dias?', ['Batalha de Passchendaele', 'Batalha de Amiens', 'Batalha de Verdun', 'Batalha de Stalingrado'], 2],
      ['Qual famoso comandante militar marchou um exército, que incluía elefantes de guerra, sobre os Alpes durante a Segunda Guerra Púnica?', ['Aníbal', 'Germânico', 'Alexandre o Grande', 'Tibério'], 0],
      ['Qual dos seguintes países não era uma potência do Eixo durante a Segunda Guerra Mundial?', ['Itália', 'Alemanha', 'Japão', 'União Soviética'], 3],
      ['Qual famosa líder mundial é famosa pelo ditado "Que comam brioche" (ou bolo), embora haja rumores de que ela nunca tenha dito isso?', ['Czar Nicolau II', 'Maria Antonieta', 'Elizabeth I', 'Henrique VIII'], 1],
      ['Qual dos seguintes países africanos teve mais sucesso em resistir à colonização?', ['Costa do Marfim', 'Congo', 'Etiópia', 'Namíbia'], 2],
      ['Como Sócrates foi executado?', ['Veneno', 'Decapitação', 'Pelotão de fuzilamento', 'Crucificação'], 0],
      ['O que os Estados Unidos da América celebram no 4 de Julho?', ['O aniversário da Batalha de Gettysburg', 'A travessia do Rio Delaware', 'A ratificação da Constituição', 'A assinatura da Declaração de Independência'], 3],
      ['Em que ano ocorreu o desastre da usina nuclear de Chernobyl?', ['1991', '1986', '1975', '1998'], 1],
      ['Em que ano terminou a Segunda Guerra Mundial?', ['1943', '1947', '1945', '1950'], 2],
      ['Qual desses países NÃO pertencia às Potências Centrais durante a Primeira Guerra Mundial?', ['Espanha', 'Áustria-Hungria', 'Turquia', 'Alemanha'], 0],
      ['Em que ano ocorreu a Queda da Bolsa de valores de Nova York?', ['1932', '1930', '1925', '1929'], 3],
      ['O Império Otomano foi dissolvido após sua derrota em qual guerra?', ['Guerra da Crimeia', 'Primeira Guerra Mundial', 'Revolução Sérvia', 'Segunda Guerra Balcânica'], 1],
      ['Em qual guerra ocorreram os bombardeios atômicos de Hiroshima e Nagasaki?', ['Primeira Guerra Mundial', 'Guerra Russo-Japonesa', 'Segunda Guerra Mundial', 'Primeira Guerra Sino-Japonesa'], 2],
      ['Em que ano começou a Primeira Guerra Mundial?', ['1914', '1905', '1919', '1925'], 0],
      ['Quantos navios irmãos (sister ships) o Titanic tinha?', ['4', '3', '1', '2'], 3],
      ['Qual país ingressou na UE (União Europeia) em 2013?', ['Bulgária', 'Croácia', 'Eslovênia', 'Turquia'], 1],
      ['Em 1453, qual cidade importante caiu?', ['Roma', 'Hamburgo', 'Constantinopla', 'Atenas'], 2],
      ['Em qual país a Estátua da Liberdade foi construída e exportada para os Estados Unidos da América?', ['França', 'Alemanha', 'Espanha', 'Inglaterra'], 0],
      ['Qual era o nome comumente dado às antigas rotas comerciais que conectavam o Oriente e o Ocidente da Eurásia?', ['Rota das Especiarias', 'Rota do Barro', 'Rota do Sal', 'Rota da Seda'], 3],
      ['Joseph Smith foi o fundador de qual religião?', ['Budismo', 'Mormonismo', 'Cristianismo', 'Hinduísmo'], 1],
      ['Qual evento marcou o início da Segunda Guerra Mundial?', ['Invasão da Rússia (1942)', 'Batalha da Grã-Bretanha (1940)', 'Invasão da Polônia (1939)', 'Invasão da Normandia (1944)'], 2],
      ['Após sua derrota na Batalha de Waterloo, Napoleão Bonaparte foi exilado em qual ilha?', ['Santa Helena', 'Elba', 'Córsega', 'Canárias'], 0],
      ['Qual Luís era conhecido como o \'Rei Sol da França\'?', ['Luís XIII', 'Luís XV', 'Luís XVI', 'Luís XIV'], 3],
      ['Qual presidente dos EUA participou da Conferência de Potsdam, onde os Aliados chegaram a um acordo de paz com a Alemanha?', ['Dwight D. Eisenhower', 'Harry S. Truman', 'Franklin D. Roosevelt', 'Herbert Hoover'], 1],
      ['Quem assassinou o Arquiduque Francisco Ferdinando?', ['Nedeljko Čabrinović', 'Oskar Potiorek', 'Gavrilo Princip', 'Ferdinand Cohen-Blind'], 2],
      ['Qual é o dispositivo mnemônico para lembrar o destino das esposas de Henrique VIII?', ['Divorciada, Decapitada, Morreu, Divorciada, Decapitada, Sobreviveu', 'Decapitada, Morreu, Divorciada, Divorciada, Decapitada, Sobreviveu', 'Morreu, Decapitada, Divorciada, Decapitada, Sobreviveu, Divorciada', 'Sobreviveu, Decapitada, Morreu, Divorciada, Divorciada, Decapitada'], 0],
      ['Em que ano o famoso letreiro de Hollywood de 45 pés de altura foi erguido pela primeira vez?', ['1903', '1913', '1933', '1923'], 3],
      ['Qual era o nome do navio que transportava os peregrinos para a América em 1620?', ['Santa Maria', 'Mayflower', 'Endeavour', 'Beagle'], 1],
      ['Qual foi o primeiro país a conceder às mulheres o direito de votar?', ['Austrália', 'Reino Unido', 'Nova Zelândia', 'Estados Unidos'], 2],
      ['"O Grande Incêndio de Londres" ocorreu em que ano?', ['1666', '1656', '1676', '1686'], 0],
      ['Quem liderou a França durante o "Reino do Terror"?', ['Napoleão Bonaparte', 'Jean-Paul Marat', 'Luís XVI', 'Maximilien Robespierre'], 3],
      ['Qual foi o nome do tratado que encerrou a Primeira Guerra Mundial?', ['Tratado de Paris', 'Tratado de Versalhes', 'Tratado de Tordesilhas', 'Tratado de Utrecht'], 1],
      ['Quem foi o líder militar que comandou o golpe de Estado que instaurou a República no Brasil em 1889?', ['Duque de Caxias', 'Floriano Peixoto', 'Marechal Deodoro da Fonseca', 'Dom Pedro II'], 2],
      ['Como ficou conhecido o período ditatorial governado por Getúlio Vargas entre 1937 e 1945 no Brasil?', ['Estado Novo', 'República Velha', 'Milagre Econômico', 'República da Espada'], 0],
      ['Qual desses cargos o astrônomo e físico Isaac Newton não ocupou?', ['Professor de Matemática', 'Diretor da Casa da Moeda Real', 'Membro do Parlamento', 'Agrimensor da Cidade de Londres'], 3],
      ['Quando começou a Revolução Francesa?', ['1823', '1789', '1756', '1799'], 1],
      ['A Constituição do Império do Brasil de 1824, outorgada por D. Pedro I, instituiu quatro poderes. Qual era a principal função do Poder Moderador, exclusivo do Imperador?', ['Julgar os crimes comuns e de responsabilidade dos membros da família imperial e da alta nobreza.', 'Elaborar as leis orçamentárias e aprovar a cobrança de novos impostos nas províncias.', 'Assegurar o equilíbrio entre os demais poderes, conferindo ao Imperador a autoridade para nomear ministros, dissolver a Câmara dos Deputados e vetar leis.', 'Comandar as Forças Armadas exclusivamente em tempos de guerra externa, sem interferir na política interna.'], 2],
      ['Em qual famoso evento, realizado em 13 de março de 1964, o presidente João Goulart assinou decretos encampando refinarias de petróleo e desapropriando terras, anunciando as \'Reformas de Base\'?', ['Comício da Central do Brasil', 'Marcha da Família com Deus pela Liberdade', 'Passeata dos Cem Mil', 'Comício das Diretas Já'], 0],
      ['Promulgada semanas após a Lei Eusébio de Queirós em 1850, a Lei de Terras no Brasil determinou que:', ['As terras produtivas seriam desapropriadas para reforma agrária.', 'As propriedades rurais da Igreja Católica seriam confiscadas pelo Estado.', 'O direito de posse (usucapião) seria a única forma de adquirir propriedades.', 'As terras devolutas só poderiam ser adquiridas por meio de compra.'], 3],
      ['Qual era o nome da organização política de fachada, fechada pelo governo Vargas, que serviu de base estrutural e ideológica para a Intentona Comunista de 1935?', ['Ação Integralista Brasileira (AIB)', 'Aliança Nacional Libertadora (ANL)', 'Partido Comunista Brasileiro (PCB)', 'Comando de Libertação Nacional (Colina)'], 1],
      ['A Guerra dos Mascates (1710-1711) foi um conflito ocorrido na capitania de Pernambuco que evidenciou a disputa política e econômica entre quais grupos?', ['Mineradores de Vila Rica e cobradores de impostos da Coroa.', 'Fazendeiros paulistas e jesuítas espanhóis.', 'Senhores de engenho de Olinda e comerciantes portugueses do Recife.', 'Produtores de charque gaúchos e o governo regencial.'], 2],
      ['O Convênio de Taubaté, assinado em 1906, foi um acordo entre os governadores de São Paulo, Minas Gerais e Rio de Janeiro com qual objetivo principal?', ['Estabelecer uma política de valorização do café, com o governo assumindo o compromisso de comprar os excedentes da produção.', 'Criar uma aliança militar para depor o presidente da República da época.', 'Incentivar a imigração europeia subsidiada exclusivamente para o trabalho nas lavouras.', 'Financiar a construção de malhas ferroviárias ligando o Sudeste ao Nordeste do país.'], 0],
      ['Divulgado pelas Forças Armadas e pelo governo brasileiro no final de 1937, o chamado \'Plano Cohen\' foi um documento falso cuja principal utilidade política e histórica foi:', ['Comprovar o financiamento soviético ao levante da Intentona Comunista, fornecendo a base legal para a prisão de Luís Carlos Prestes.', 'Legitimar a deposição de Vargas pelos generais em 1945, sob a acusação de que o presidente pretendia aliar o Brasil às potências do Eixo.', 'Denunciar uma conspiração oligárquica paulista para separar o estado de São Paulo do resto da federação logo após a Revolução Constitucionalista.', 'Servir de pretexto de uma iminente revolução comunista para que Getúlio Vargas cancelasse as eleições, fechasse o Congresso e instaurasse a ditadura do Estado Novo.'], 3],
      ['Diferente da Inconfidência Mineira, a Conjuração Baiana (ou Revolta dos Alfaiates) de 1798 destacou-se por ter um caráter mais popular. Qual era uma das principais reivindicações sociais desse movimento que não estava presente nos planos dos inconfidentes mineiros?', ['A manutenção dos privilégios da nobreza local e do clero regular.', 'A abolição da escravidão e o fim do preconceito racial.', 'A criação de uma monarquia constitucional liderada por um príncipe português.', 'A expulsão exclusiva dos comerciantes estrangeiros da capitania.'], 1]]
  },

  {
    name: 'Entretenimento', color: '#aa90f9', questions: [
      ['Qual personagem da Nintendo é irmão de Luigi?', ['Sonic', 'Kirby', 'Link', 'Mario'], 3],
      ['Em qual filme de animação aparece a personagem Elsa?', ['Frozen', 'Moana', 'Valente', 'Encanto'], 0],
      ['Quem escreveu "Harry Potter"?', ['J.R.R. Tolkien', 'Terry Pratchett', 'J.K. Rowling', 'Daniel Radcliffe'], 2],
      ['Qual dos seguintes é o livro mais vendido do mundo?', ['O Senhor dos Anéis', 'O Pequeno Príncipe', 'Harry Potter e a Pedra Filosofal', 'O Código Da Vinci'], 0],
      ['Quem foi a autora original de Frankenstein?', ['Edgar Allan Poe', 'Bram Stoker', 'H. P. Lovecraft', 'Mary Shelley'], 3],
      ['Qual era o sobrenome de Dorothy em \'O Mágico de Oz\'?', ['Perkins', 'Gale', 'Day', 'Parker'], 1],
      ['O filme de animação da Disney \'Moana\' (2016) é baseado em qual cultura?', ['Nativa Americana', 'Japonesa', 'Polinésia', 'Nórdica'], 2],
      ['Qual nome Tom Hanks deu à sua bola de vôlei companheira no filme \'Náufrago\'?', ['Wilson', 'Sexta-feira', 'Jones', 'Billy'], 0],
      ['Qual foi o primeiro longa-metragem totalmente animado por computador?', ['Tron', 'O Rei Leão', '101 Dálmatas', 'Toy Story'], 3],
      ['Onde se passa o filme original \'Sexta-Feira 13\'?', ['Packanack', 'Camp Crystal Lake', 'Higgins Haven', 'Camp Forest Green'], 1],
      ['Quantas cordas tem um violoncelo?', ['4', '5', '6', '8'], 0],
      ['Qual destes NÃO é um integrante da banda The Beatles?', ['John Lennon', 'Paul McCartney', 'Mick Jagger', 'Ringo Starr'], 2],
      ['Qual destes NÃO é um integrante da banda Queen?', ['Brian May', 'Freddie Mercury', 'Roger Taylor', 'Kurt Cobain'], 3],
      ['Qual é o nome do personagem principal da série de TV "The Flash"?', ['Oliver Queen', 'Barry Allen', 'Bart Allen', 'Bruce Wayne'], 1],
      ['Quais foram os dois primeiros blocos criados em "Minecraft"?', ['Grama e Pedregulho', 'Grama e Pedra', 'Bancada de Trabalho e Pedregulho', 'Pedregulho e Pedra'], 0],
      ['Qual é o nome da famosa franquia em que se colocam blocos e se sobrevive em um mundo aberto?', ['Unturned', 'Roblox', 'Minecraft', 'Grand Theft Auto V'], 2],
      ['De qual franquia se origina a criatura "Charizard"?', ['Dragon Ball', 'Sonic The Hedgehog', 'Yu-Gi-Oh!', 'Pokémon'], 3],
      ['Em que ano League of Legends foi lançado?', ['2010', '2009', '2003', '2001'], 1],
      ['Qual é o nome do personagem principal da série The Legend of Zelda?', ['Link', 'Zelda', 'Ganon', 'Epona'], 0],
      ['Qual é o nome do reino onde se passa a animação "Frozen"?', ['Arendelle', 'Corona', 'Atlântida', 'DunBroch'], 0],
      ['Quem interpretou o personagem Homem de Ferro no Universo Cinematográfico da Marvel?', ['Chris Evans', 'Robert Downey Jr.', 'Mark Ruffalo', 'Chris Hemsworth'], 1],
      ['Qual banda lançou o icônico álbum "The Dark Side of the Moon" em 1973?', ['Led Zeppelin', 'The Rolling Stones', 'Pink Floyd', 'Nirvana'], 2],
      ['Em "Stranger Things", qual é o nome da dimensão paralela sombria?', ['Mundo Perdido', 'Zona Fantasma', 'Submundo', 'Mundo Invertido'], 3],
      ['Qual é o nome do encanador rival de Mario nos jogos da Nintendo?', ['Wario', 'Bowser', 'Toad', 'Yoshi'], 0],
      ['Quem escreveu o clássico livro brasileiro "Dom Casmurro"?', ['José de Alencar', 'Machado de Assis', 'Jorge Amado', 'Clarice Lispector'], 1],
      ['Qual filme ganhou o Oscar de Melhor Filme em 2020, sendo o primeiro em língua não inglesa a vencer?', ['Roma', 'Coringa', 'Parasita', '1917'], 2],
      ['Qual é o nome do protagonista do anime "Naruto"?', ['Sasuke Uchiha', 'Kakashi Hatake', 'Itachi Uchiha', 'Naruto Uzumaki'], 3],
      ['Em "Harry Potter", qual é o nome da coruja de estimação de Harry?', ['Edwiges', 'Bichento', 'Pichitinho', 'Fawkes'], 0],
      ['Qual cantora é conhecida mundialmente como a "Rainha do Pop"?', ['Beyoncé', 'Madonna', 'Lady Gaga', 'Rihanna'], 1],
      ['Qual é o nome da cidade fictícia onde vive o Batman?', ['Metrópolis', 'Central City', 'Gotham City', 'Star City'], 2],
      ['No jogo "Pac-Man", quantos fantasmas perseguem o personagem principal?', ['2', '3', '5', '4'], 3],
      ['Qual estúdio japonês produziu os filmes "A Viagem de Chihiro" e "Meu Amigo Totoro"?', ['Studio Ghibli', 'Toei Animation', 'Madhouse', 'Kyoto Animation'], 0],
      ['Em "Friends", qual é o nome da cafeteria onde os personagens costumam se reunir?', ['Monk\'s Café', 'Central Perk', 'MacLaren\'s', 'Luke\'s Diner'], 1],
      ['Qual instrumento musical é o símbolo principal do cantor e compositor Jimi Hendrix?', ['Bateria', 'Piano', 'Guitarra', 'Saxofone'], 2],
      ['Quem dirigiu o filme "Jurassic Park" (1993)?', ['James Cameron', 'George Lucas', 'Christopher Nolan', 'Steven Spielberg'], 3],
      ['Em "O Senhor dos Anéis", qual é o nome do hobbit encarregado de destruir o Um Anel?', ['Frodo Bolseiro', 'Bilbo Bolseiro', 'Samwise Gamgee', 'Peregrin Tûk'], 0],
      ['Qual é o nome da princesa que Mario costuma resgatar nos jogos da Nintendo?', ['Zelda', 'Peach', 'Daisy', 'Rosalina'], 1],
      ['Qual série da Netflix acompanha a história da família real britânica durante o reinado de Elizabeth II?', ['Bridgerton', 'Downton Abbey', 'The Crown', 'Vikings'], 2],
      ['Qual destes jogos é um famoso simulador de vida criado por Will Wright?', ['Stardew Valley', 'Animal Crossing', 'SimCity', 'The Sims'], 3]
      ['No filme da Pixar "Toy Story", qual era o nome da criança dona dos brinquedos?', ['Andy', 'Edward', 'Danny', 'Matt'], 0],
      ['Qual é a idade de Ash Ketchum em Pokémon quando ele começa sua jornada?', ['11', '10', '12', '9'], 1],
      ['Quem é o Titã Encouraçado em "Attack on Titan"?', ['Armin Arlelt', 'Mikasa Ackermann', 'Reiner Braun', 'Eren Jaeger'], 2],
      ['Qual é o alter ego do personagem da DC Comics "Superman"?', ['Bruce Wayne', 'Arthur Curry', 'John Jones', 'Clark Kent'], 3]
      ['Qual é o nome do pai de Nemo na animação "Procurando Nemo"?', ['Bruce', 'Marlin', 'Gill', 'Crush'], 1],
      ['Qual empresa japonesa criou o console PlayStation?', ['Nintendo', 'Sega', 'Sony', 'Atari'], 2],
      ['Qual artista ficou mundialmente conhecido como o "Rei do Rock"?', ['Michael Jackson', 'Freddie Mercury', 'Elton John', 'Elvis Presley'], 3],
      ['Em qual série um professor de química passa a fabricar metanfetamina após receber um diagnóstico de câncer?', ['Breaking Bad', 'The Walking Dead', 'Dexter', 'Prison Break'], 0],
      ['Qual é a arma tradicional usada pelos cavaleiros Jedi na franquia "Star Wars"?', ['Arco laser', 'Sabre de luz', 'Espada de plasma', 'Lança estelar'], 1],
      ['Qual personagem clássico da literatura infantil vive na Terra do Nunca e não quer crescer?', ['Pinóquio', 'O Pequeno Príncipe', 'Peter Pan', 'Oliver Twist'], 2],
      ['Qual cantora brasileira alcançou o topo das paradas globais com a música "Envolver"?', ['Ivete Sangalo', 'Ludmilla', 'Luísa Sonza', 'Anitta'], 3]]
  },

  {
    name: 'Geografia', color: '#a5d9a1', questions: [
      ['A fronteira terrestre mais longa do mundo é compartilhada por quais duas nações?', ['Chile e Argentina', 'Rússia e China', 'Canadá e Estados Unidos', 'Índia e Paquistão'], 2],
      ['Qual continente é considerado o maior e mais populoso do mundo?', ['Ásia', 'África', 'Europa', 'América do Norte'], 0],
      ['Qual cidade é a capital dos Estados Unidos da América?', ['Seattle', 'Albany', 'Los Angeles', 'Washington D.C.'], 3],
      ['A Cidade do Vaticano, o menor país do mundo, é totalmente cercada por qual país?', ['França', 'Itália', 'Espanha', 'Alemanha'], 1],
      ['Com quantos países os Estados Unidos fazem fronteira terrestre?', ['1', '3', '2', '4'], 2],
      ['Qual é o idioma oficial de Liechtenstein?', ['Alemão', 'Francês', 'Inglês', 'Italiano'], 0],
      ['O que é o Laos?', ['Região', 'País', 'Rio', 'Cidade'], 1],
      ['A Guiana fica em qual continente?', ['África', 'América do Norte', 'Ásia', 'América do Sul'], 3],
      ['Onde ficava a antiga cidade de Pompeia?', ['África Oriental', 'América do Sul', 'Itália', 'Pompilanus'], 2],
      ['Qual país é o segundo maior do mundo em área?', ['Rússia', 'Canadá', 'China', 'Estados Unidos da América'], 1],
      ['Com qual país a Áustria não faz fronteira?', ['França', 'Eslovênia', 'Suíça', 'Eslováquia'], 0],
      ['Em qual continente fica a cordilheira dos Andes?', ['Europa', 'Ásia', 'América do Sul', 'África'], 2],
      ['Qual é a cor do círculo na bandeira do Japão?', ['Branco', 'Vermelho', 'Amarelo', 'Preto'], 1],
      ['Qual é a capital da Espanha?', ['Barcelona', 'Sevilha', 'Toledo', 'Madrid'], 3],
      ['Qual é a capital da Jamaica?', ['Kingston', 'San Juan', 'Porto Príncipe', 'Bridgetown'], 0],
      ['Qual país NÃO fazia parte da União Soviética?', ['Turcomenistão', 'Romênia', 'Bielorrússia', 'Tajiquistão'], 1],
      ['Qual é o maior deserto quente do mundo?', ['Gobi', 'Mojave', 'Saara', 'Kalahari'], 2],
      ['Qual nome era historicamente usado para a cidade turca atualmente conhecida como Istambul?', ['Hüdavendigar', 'Söğüt', 'Adrianópolis', 'Constantinopla'], 3],
      ['Qual é o idioma oficial da Costa Rica?', ['Espanhol', 'Inglês', 'Português', 'Crioulo'], 0],
      ['Qual das seguintes características geográficas é um recife de coral, ilha ou série de ilhotas em forma de anel?', ['Península', 'Atol', 'Istmo', 'Delta'], 1],
      ['Qual é o maior país do mundo?', ['Canadá', 'China', 'Rússia', 'Estados Unidos'], 2],
      ['Em qual cidade indiana o Taj Mahal pode ser encontrado?', ['Mumbai', 'Faridabad', 'Thane', 'Agra'], 3],
      ['Qual país do Reino Unido apresenta um dragão em sua bandeira?', ['País de Gales', 'Inglaterra', 'Irlanda do Norte', 'Escócia'], 0],
      ['Aproximadamente quantos países existem no mundo?', ['100', '200', '300', '500'], 1],
      ['Quantas estrelas aparecem na bandeira da Nova Zelândia?', ['5', '2', '4', '0'], 2],
      ['Qual país ocupa o primeiro lugar em número de vulcões historicamente ativos?', ['Japão', 'EUA', 'Índia', 'Indonésia'], 3],
      ['Onde fica a área comumente conhecida como Triângulo das Bermudas?', ['Oceano Atlântico Norte, entre a Flórida e Porto Rico', 'Oceano Pacífico Norte, entre o Japão e os EUA', 'No Mar do Caribe', 'Oceano Pacífico Sul, muito além do Chile'], 0],
      ['As seguintes províncias espanholas estão localizadas na região norte da Espanha, EXCETO:', ['Astúrias', 'Múrcia', 'Navarra', 'Leão'], 1],
      ['Qual é a maneira correta de escrever a capital da Hungria?', ['Boodapeste', 'Bhudapeste', 'Budapeste', 'Budapast'], 2],
      ['Qual país tem três cidades capitais?', ['Somália', 'China', 'Reino Unido', 'África do Sul'], 3],
      ['Qual cordilheira delineia a fronteira entre a Espanha e a França?', ['Pireneus', 'Alpes', 'Cárpatos', 'Urais'], 0],
      ['O distrito japonês de Akihabara também é conhecido por qual apelido?', ['Rio do Moon Walk (Moon Walk River)', 'Cidade Elétrica (Electric Town)', 'Central Otaku (Otaku Central)', 'Olhos Grandes (Big Eyes)'], 1],
      ['Qual dos seguintes NÃO é um país megadiverso - um país que abriga um alto número de espécies endêmicas da Terra?', ['Peru', 'México', 'Tailândia', 'África do Sul'], 2],
      ['Qual país europeu não faz parte da União Europeia?', ['Lituânia', 'Irlanda', 'Chéquia (República Tcheca)', 'Noruega'], 3],
      ['Gâmbia é uma nação encontrada em qual continente?', ['África', 'Ásia', 'América do Sul', 'Europa'], 0],
      ['Qual foi a cidade mais populosa das Américas em 2015?', ['Nova York', 'São Paulo', 'Cidade do México', 'Los Angeles'], 1],
      ['Qual país africano tem o português como idioma oficial?', ['Botsuana', 'Gabão', 'Moçambique', 'Togo'], 2],
      ['A sede da Organização Mundial da Saúde está localizada em qual país europeu?', ['Reino Unido', 'França', 'Bélgica', 'Suíça'], 3],
      ['Qual destes países NÃO está localizado na África?', ['Suriname', 'Burkina Faso', 'Moçambique', 'Argélia'], 0],
      ['Quantos fusos horários a Rússia tem?', ['6', '11', '24', '16'], 1],
      ['Qual destas NÃO é uma placa tectônica real?', ['Placa Norte-Americana', 'Placa Eurasiática', 'Placa Atlântica', 'Placa de Nazca'], 2],
      ['Qual dos seguintes países sem saída para o mar está inteiramente contido dentro de outro país?', ['Burkina Faso', 'Mongólia', 'Luxemburgo', 'Lesoto'], 3],
      ['Com qual país a França compartilha sua maior fronteira terrestre?', ['Brasil', 'Alemanha', 'Espanha', 'Canadá'], 0],
      ['Qual destes países NÃO faz parte do continente asiático?', ['Geórgia', 'Suriname', 'Rússia', 'Cingapura'], 1],
      ['Qual destas cidades NÃO fica na Inglaterra?', ['Oxford', 'Manchester', 'Edimburgo', 'Southampton'], 2],
      ['Qual é o único país do mundo cujo território é cortado simultaneamente pela Linha do Equador e pelo Trópico de Capricórnio?', ['Colômbia', 'Indonésia', 'República Democrática do Congo', 'Brasil'], 3],
      ['Qual das seguintes ilhas caribenhas NÃO faz parte da região geográfica conhecida como Grandes Antilhas?', ['Trinidad e Tobago', 'Cuba', 'Hispaniola', 'Jamaica'], 0],
      ['O rio Amazonas e o Nilo atravessam várias nações. Qual é o rio mais longo do mundo que flui inteiramente dentro das fronteiras de um único país?', ['Rio Mississippi (EUA)', 'Rio Yangtzé (China)', 'Rio Volga (Rússia)', 'Rio Amarelo (China)'], 1],
      ['Qual é o país mais populoso do mundo que não tem saída para o mar?', ['Afeganistão', 'Uzbequistão', 'Etiópia', 'Cazaquistão'], 2],
      ['O Estreito de Cook, uma via navegável famosa por suas águas agitadas e correntes perigosas, separa quais duas grandes massas de terra?', ['A Tasmânia e a Austrália continental', 'A Ilha de Sumatra e a Península da Malásia', 'A Ilha de Honshu e Hokkaido no Japão', 'A Ilha Norte e a Ilha Sul da Nova Zelândia'], 3]]
  },

  {
    name: 'Esportes', color: '#83c6e3', questions: [
      ['Quantos jogadores de cada equipe começam uma partida de futebol de campo?', ['7', '9', '11', '12'], 2],
      ['Em qual esporte se usa uma peteca e uma raquete?', ['Badminton', 'Tênis', 'Squash', 'Vôlei'], 0],
      ['Qual país sediou a Copa do Mundo de 2014?', ['Brasil', 'Alemanha', 'África do Sul', 'Rússia'], 0],
      ['Em qual esporte se utiliza uma cesta suspensa para marcar pontos?', ['Basquete', 'Vôlei', 'Handebol', 'Tênis'], 0],
      ['Quantos anos separam cada edição dos Jogos Olímpicos de Verão?', ['2 anos', '4 anos', '5 anos', '6 anos'], 1],
      ['Qual é a duração regular de uma partida de futebol profissional, sem acréscimos?', ['60 minutos', '80 minutos', '100 minutos', '90 minutos'], 3],
      ['Em qual esporte os atletas competem em uma piscina?', ['Natação', 'Atletismo', 'Esgrima', 'Ciclismo'], 0],
      ['Quantos jogadores de cada time ficam em quadra em uma partida de vôlei?', ['5', '6', '7', '8'], 1],
      ['Qual país é o maior vencedor da história da Copa do Mundo masculina de futebol?', ['Alemanha', 'Itália', 'Brasil', 'Argentina'], 2],
      ['Qual equipamento é essencial para jogar tênis?', ['Taco', 'Bastão', 'Luva', 'Raquete'], 3],
      ['No futebol, qual cartão resulta na expulsão imediata do jogador?', ['Cartão vermelho', 'Cartão amarelo', 'Cartão azul', 'Cartão verde'], 0],
      ['Qual esporte é praticado em um ringue usando luvas acolchoadas?', ['Judô', 'Boxe', 'Caratê', 'Taekwondo'], 1],
      ['Quantas rodas tem uma bicicleta comum usada no ciclismo?', ['1', '3', '2', '4'], 2],
      ['Qual é o nome do famoso torneio de tênis disputado na grama em Londres?', ['Roland Garros', 'US Open', 'Australian Open', 'Wimbledon'], 3],
      ['No basquete, quantos pontos vale um arremesso convertido de fora da linha de três pontos?', ['3 pontos', '2 pontos', '1 ponto', '4 pontos'], 0],
      ['Qual esporte utiliza uma bola pequena e branca que deve ser acertada em buracos no campo?', ['Beisebol', 'Golfe', 'Críquete', 'Hóquei'], 1],
      ['Em qual esporte o atleta precisa derrubar dez pinos no final de uma pista?', ['Sinuca', 'Bocha', 'Boliche', 'Dardos'], 2],
      ['Qual é a cor tradicional da faixa usada por iniciantes no judô?', ['Preta', 'Marrom', 'Azul', 'Branca'], 3],
      ['Quantos anéis entrelaçados formam o símbolo dos Jogos Olímpicos?', ['5', '4', '6', '7'], 0],
      ['Em qual esporte o brasileiro Ayrton Senna se tornou tricampeão mundial?', ['MotoGP', 'Fórmula 1', 'Stock Car', 'Fórmula Indy'], 1],
      ['No vôlei, quantos toques no máximo uma equipe pode dar na bola antes de passá-la para o outro lado?', ['2', '4', '3', '5'], 2],
      ['Qual jogador de futebol ficou conhecido mundialmente como o "Rei do Futebol"?', ['Maradona', 'Messi', 'Cristiano Ronaldo', 'Pelé'], 3],
      ['Em qual esporte se usa um tatame e um quimono?', ['Judô', 'Esgrima', 'Halterofilismo', 'Remo'], 0],
      ['Qual é o nome da corrida de rua mais longa dos Jogos Olímpicos, com cerca de 42 km?', ['Meia-maratona', 'Maratona', '100 metros rasos', 'Revezamento'], 1],
      ['No futebol, quem é o único jogador que pode tocar a bola com as mãos dentro da própria área?', ['Zagueiro', 'Atacante', 'Goleiro', 'Volante'], 2],
      ['Em qual esporte se utiliza uma prancha para deslizar sobre as ondas do mar?', ['Skate', 'Snowboard', 'Esqui', 'Surfe'], 3],
      ['Quantos jogadores de cada equipe ficam em quadra em uma partida de basquete?', ['5', '6', '7', '8'], 0],
      ['Qual esporte é conhecido no Brasil como "pingue-pongue"?', ['Badminton', 'Tênis de mesa', 'Squash', 'Frescobol'], 1],
      ['Qual país sediou os Jogos Olímpicos de Verão de 2016?', ['Japão', 'França', 'Brasil', 'Estados Unidos'], 2],
      ['No futebol, o que é marcado quando a bola cruza totalmente a linha do gol?', ['Escanteio', 'Lateral', 'Impedimento', 'Gol'], 3],
      ['Em qual esporte os atletas usam um arco para lançar flechas em um alvo?', ['Tiro com arco', 'Esgrima', 'Lançamento de dardo', 'Tiro esportivo'], 0],
      ['Qual é o nome do esporte em que se anda sobre uma prancha com quatro rodinhas?', ['Patins', 'Skate', 'Surfe', 'Patinete'], 1],
      ['Em qual esporte a seleção brasileira masculina é conhecida como "Seleção Canarinho"?', ['Basquete', 'Vôlei', 'Futebol', 'Handebol'], 2],
      ['Qual destes é um estilo oficial da natação?', ['Salto triplo', 'Arremesso de peso', 'Barra fixa', 'Nado borboleta'], 3],
      ['No tênis, como é chamado o ponto feito diretamente no saque, sem que o adversário toque na bola?', ['Ace', 'Strike', 'Home run', 'Touchdown'], 0],
      ['Qual esporte é disputado no gelo com patins e tacos para acertar um disco?', ['Futebol americano', 'Hóquei no gelo', 'Rúgbi', 'Beisebol'], 1],
      ['Quantos sets uma equipe precisa vencer para ganhar uma partida oficial de vôlei?', ['2', '4', '3', '5'], 2],
      ['Qual é o nome do atleta jamaicano recordista mundial dos 100 metros rasos?', ['Carl Lewis', 'Michael Phelps', 'Yohan Blake', 'Usain Bolt'], 3],
      ['Em qual esporte o objetivo principal é levantar o maior peso possível?', ['Levantamento de peso', 'Ginástica rítmica', 'Saltos ornamentais', 'Atletismo'], 0],
      ['No futebol, de quantos metros de distância é cobrado um pênalti?', ['9 metros', '11 metros', '15 metros', '20 metros'], 1],
      ['Qual é o nome da principal liga profissional de basquete dos Estados Unidos?', ['NFL', 'MLB', 'NBA', 'NHL'], 2],
      ['Em qual esporte se utiliza um cavalo nas competições?', ['Ciclismo', 'Remo', 'Vela', 'Hipismo'], 3],
      ['A Liga dos Campeões da UEFA é uma competição anual de futebol entre clubes de qual continente?', ['América do Sul', 'Europa', 'África', 'Ásia'], 1],
      ['Qual país sediou a Copa do Mundo da FIFA de 2022?', ['Estados Unidos', 'Japão', 'Catar', 'Suíça'], 2],
      ['Qual dos seguintes esportes não faz parte do triatlo?', ['Ciclismo', 'Natação', 'Corrida', 'Hipismo'], 3]
      ['Qual país é o berço do judô e do caratê?', ['China', 'Coreia do Sul', 'Tailândia', 'Japão'], 3],
      ['Qual é o nome da principal competição de clubes de futebol da América do Sul?', ['Copa Sul-Americana', 'Copa Libertadores da América', 'Recopa Sul-Americana', 'Copa América'], 1],
      ['Quantos corredores compõem uma equipe em uma prova olímpica de revezamento 4x100 metros?', ['2', '3', '4', '5'], 2],
      ['Quais são as três armas utilizadas nas competições oficiais de esgrima?', ['Florete, espada e sabre', 'Lança, adaga e florete', 'Espada, katana e sabre', 'Florete, bastão e espada'], 0],
      ['Qual é o comprimento oficial de uma piscina olímpica?', ['25 metros', '50 metros', '75 metros', '100 metros'], 1]]
  },

  {
    name: 'Artes', color: '#ff6f68', questions: [
      ['Quem pintou A Noite Estrelada?', ['Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo', 'Vincent van Gogh'], 3],
      ['Quem pintou a Mona Lisa?', ['Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet', 'Vincent van Gogh'], 1],
      ['Qual é outro nome para La Gioconda / La Joconde?', ['Moça com Brinco de Pérola', 'A Noite Estrelada', 'A Mona Lisa', 'Girassóis'], 2],
      ['Qual artista pintou o mural do final do século XV \'A Última Ceia\'?', ['Leonardo da Vinci', 'Piero della Francesca', 'Paolo Uccello', 'Luca Pacioli'], 0],
      ['Quem pintou a Capela Sistina?', ['Leonardo da Vinci', 'Pablo Picasso', 'Rafael', 'Michelangelo'], 3],
      ['Quem pintou \'Cisnes Refletindo Elefantes\', \'Sono\' e \'A Persistência da Memória\'?', ['Jackson Pollock', 'Salvador Dalí', 'Vincent van Gogh', 'Edgar Degas'], 1],
      ['Quem esculpiu a estátua de Davi?', ['Gian Lorenzo Bernini', 'Auguste Rodin', 'Michelangelo', 'Donatello'], 2],
      ['Qual cor é produzida ao misturar preto e branco?', ['Cinza', 'Preto', 'Marrom', 'Branco'], 0],
      ['Qual destas pinturas NÃO foi feita por Vincent van Gogh?', ['Terraço do Café à Noite', 'O Quarto em Arles', 'A Noite Estrelada', 'A Nona Onda'], 3],
      ['Qual é o nome da arte japonesa de dobrar papel em formas e figuras decorativas?', ['Sumi-e', 'Origami', 'Ukiyo-e', 'Haiku'], 1],
      ['Qual era a nacionalidade do pintor surrealista Salvador Dalí?', ['Italiana', 'Francesa', 'Espanhola', 'Portuguesa'], 2],
      ['Qual destas pinturas Johannes Vermeer NÃO pintou?', ['Bacchus', 'Moça com Brinco de Pérola', 'A Leiteira', 'A Rendeira'], 0],
      ['Quem pintou \'O Grito\'?', ['Vincent van Gogh', 'Edvard Munch', 'Pablo Picasso', 'Henri Matisse'], 1],
      ['Qual era a nacionalidade do famoso artista Van Gogh?', ['Francesa', 'Russa', 'Holandesa', 'Polonesa'], 2],
      ['Quem pintou o quadro \'Nighthawks\'?', ['Edward Hopper', 'Johannes Vermeer', 'Vincent van Gogh', 'Salvador Dalí'], 0],
      ['Qual movimento artístico Pablo Picasso ficou conhecido por cofundar?', ['Futurismo', 'Expressionismo', 'Impressionismo', 'Cubismo'], 3],
      ['O pintor Piet Mondrian (1872 - 1944) fez parte de qual movimento?', ['Precisionismo', 'Neoplasticismo', 'Cubismo', 'Impressionismo'], 1],
      ['Qual é a obra de ficção mais antiga conhecida do mundo?', ['Papiro de Ani', 'Código de Hamurábi', 'Epopeia de Gilgamesh', 'Pedra de Roseta'], 2],
      ['Quem desenhou o logotipo do Chupa Chups?', ['Salvador Dalí', 'Pablo Picasso', 'Andy Warhol', 'Vincent van Gogh'], 0],
      ['Quando foi concluída a pintura \'A Persistência da Memória\', de Salvador Dalí?', ['1932', '1929', '1934', '1931'], 3],
      ['Qual era a nacionalidade do famoso artista Pablo Picasso?', ['Francesa', 'Espanhola', 'Italiana', 'Alemã'], 1],
      ['A pintura \'A Noite Estrelada\', de Vincent van Gogh, fez parte de qual movimento artístico?', ['Romantismo', 'Neoclassicismo', 'Pós-Impressionismo', 'Impressionismo'], 2],
      ['Qual destas cores NÃO aparece em \'Broadway Boogie-Woogie\', de Mondrian?', ['Verde', 'Azul', 'Amarelo', 'Vermelho'], 0]
      ['Qual pintor espanhol criou a famosa obra antiguerra "Guernica"?', ['Salvador Dalí', 'Pablo Picasso', 'Joan Miró', 'Francisco Goya'], 1],
      ['Quem pintou "O Nascimento de Vênus", obra-prima do Renascimento italiano?', ['Sandro Botticelli', 'Rafael Sanzio', 'Ticiano', 'Caravaggio'], 0],
      ['Qual pintor brasileiro é o autor da famosa série de pinturas "Os Retirantes"?', ['Di Cavalcanti', 'Lasar Segall', 'Vicente do Rego Monteiro', 'Candido Portinari'], 3],
      ['Qual artista mexicana ficou mundialmente famosa por seus autorretratos e por incorporar elementos da cultura popular de seu país?', ['Frida Kahlo', 'Remedios Varo', 'Tamara de Lempicka', 'Leonora Carrington'], 0],
      ['Qual movimento artístico teve Claude Monet como um de seus principais fundadores?', ['Surrealismo', 'Impressionismo', 'Barroco', 'Realismo'], 1],
      ['Quem esculpiu a famosa obra de bronze "O Pensador"?', ['Donatello', 'Antonio Canova', 'Auguste Rodin', 'Constantin Brâncuși'], 2],
      ['Quais são as três cores primárias tradicionais na pintura (modelo RYB)?', ['Verde, laranja e roxo', 'Ciano, magenta e amarelo', 'Azul, verde e vermelho', 'Vermelho, amarelo e azul'], 3],
      ['Qual artista brasileiro do período Barroco ficou conhecido como Aleijadinho?', ['Antônio Francisco Lisboa', 'Manuel da Costa Ataíde', 'Victor Meirelles', 'Pedro Américo'], 0],
      ['Qual artista norte-americano foi um dos principais nomes da Pop Art, famoso por suas serigrafias de latas de sopa Campbell?', ['Roy Lichtenstein', 'Keith Haring', 'Andy Warhol', 'Jean-Michel Basquiat'], 2],
      ['Em qual museu de Paris está exposta a pintura Mona Lisa?', ['Museu d\'Orsay', 'Centro Pompidou', 'Museu Rodin', 'Museu do Louvre'], 3],
      ['Qual pintor brasileiro é o autor do quadro histórico "Independência ou Morte" (O Grito do Ipiranga)?', ['Pedro Américo', 'Victor Meirelles', 'Almeida Júnior', 'Rodolfo Amoedo'], 0],
      ['Qual técnica de pintura utiliza pigmentos dissolvidos em água sobre papel?', ['Têmpera', 'Aquarela', 'Óleo sobre tela', 'Afresco'], 1],
      ['Qual arquiteto brasileiro projetou os principais edifícios públicos de Brasília?', ['Lúcio Costa', 'Ruy Ohtake', 'Paulo Mendes da Rocha', 'Oscar Niemeyer'], 3],
      ['Qual é o nome da técnica de pintura mural feita sobre reboco ainda úmido?', ['Mosaico', 'Afresco', 'Xilogravura', 'Guache'], 1],
      ['Qual artista espanhol pintou "As Meninas" em 1656, obra-prima do Barroco?', ['El Greco', 'Francisco Goya', 'Diego Velázquez', 'Bartolomé Esteban Murillo'], 2],
      ['Qual é a cor secundária obtida ao misturar azul e amarelo?', ['Roxo', 'Laranja', 'Marrom', 'Verde'], 3],
      ['Qual pintor francês criou uma famosa série de pinturas de ninfeias (nenúfares) em seu jardim em Giverny?', ['Claude Monet', 'Pierre-Auguste Renoir', 'Edgar Degas', 'Camille Pissarro'], 0],
      ['Qual movimento artístico brasileiro teve seu marco inicial na Semana de Arte Moderna de 1922?', ['Concretismo', 'Modernismo', 'Tropicália', 'Parnasianismo'], 1],
      ['Qual artista expressionista brasileira teve sua exposição de 1917 criticada por Monteiro Lobato?', ['Tarsila do Amaral', 'Lygia Pape', 'Anita Malfatti', 'Adriana Varejão'], 2],
      ['Qual técnica artística consiste em gravar uma imagem em relevo sobre uma matriz de madeira para impressão?', ['Litografia', 'Serigrafia', 'Calcogravura', 'Xilogravura'], 3],
      ['Qual famosa escultura grega antiga, exposta no Louvre, é conhecida por não possuir os braços?', ['Vitória de Samotrácia', 'Discóbolo', 'Laocoonte e Seus Filhos', 'Vênus de Milo'], 3],
      ['Qual artista brasileiro contemporâneo ficou famoso por suas obras coloridas inspiradas no cubismo e na pop art, como "O Abraço"?', ['Vik Muniz', 'Os Gemeos', 'Romero Britto', 'Eduardo Kobra'], 20],
      ['Quais sentimentos ou gêneros clássicos são representados pelas duas máscaras tradicionais que simbolizam o teatro?', ['Alegria e Tristeza', 'Luz e Sombra', 'Vida e Morte', 'Tragédia e Comédia'], 3],
      ['Quem escreveu a famosa peça teatral "Hamlet"?', ['William Shakespeare', 'Miguel de Cervantes', 'Molière', 'Oscar Wilde'], 0],
      ['Qual famoso compositor alemão compôs a "Nona Sinfonia" mesmo estando surdo?', ['Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Frédéric Chopin'], 0],
      ['Qual material moldável é tradicionalmente usado na cerâmica para criar vasos e esculturas antes de ir ao forno?', ['Vidro', 'Metal', 'Argila', 'Papel'], 2],
      ['Qual ritmo e dança brasileiros são os principais protagonistas dos desfiles de Carnaval no Rio de Janeiro?', ['Frevo', 'Samba', 'Forró', 'Maracatu'], 1]]
  },

  {
    name: 'GECET', color: '#f4a8d5', questions: [
      ['Qual foi a maior invenção de Hedy Lamarr?', ['Radar meteorológico', 'Salto de frequência', 'Fibra óptica', 'Código Morse'], 1],
      ['Quem foi a primeira mulher a ganhar um Prêmio Nobel?', ['Marie Curie', 'Ada Lovelace', 'Rosalind Franklin', 'Bertha von Suttner'], 0],
      ['Qual seleção de futebol feminino possui mais títulos em Copas do Mundo?', ['Alemanha', 'Estados Unidos', 'Brasil', 'Noruega'], 1],
      ['Quem é considerada a primeira programadora da história?', ['Grace Hopper', 'Margaret Hamilton', 'Ada Lovelace', 'Katherine Johnson'], 2],
      ['Considerando as seleções principais (feminina e masculina), quem possui o posto de maior artilheiro(a) do Brasil?', ['Pelé', 'Neymar', 'Ronaldo Fenômeno', 'Marta'], 3],
      ['Em que ano as mulheres puderam jogar novamente futebol legalmente no Brasil, após o fim da proibição iniciada décadas antes?', ['1979', '1985', '1991', '1970'], 0],
      ['Em que ano as mulheres conquistaram o direito ao voto no Brasil?', ['1945', '1932', '1922', '1988'], 1],
      ['Quem foi a primeira mulher negra a ingressar na Academia Mineira de Letras?', ['Carolina Maria de Jesus', 'Sueli Carneiro', 'Conceição Evaristo', 'Djamila Ribeiro'], 2],
      ['Quem foi Hipátia de Alexandria?', ['A primeira médica do Antigo Egito', 'Uma faraó famosa por suas conquistas militares', 'A fundadora da Biblioteca de Alexandria', 'A primeira matemática reconhecida pela história'], 3],
      ['No filme “Estrelas Além do Tempo”, quais cientistas da NASA são retratadas?', ['Katherine Johnson, Dorothy Vaughan e Mary Jackson', 'Marie Curie, Rosalind Franklin e Lise Meitner', 'Sally Ride, Mae Jemison e Valentina Tereshkova', 'Ada Lovelace, Grace Hopper e Margaret Hamilton'], 0],
      ['Katherine Johnson trabalhou em qual importante instituição norte-americana?', ['CERN.', 'NASA.', 'UNESCO.', 'MIT.'], 1],
      ['Qual foi uma das principais contribuições de Katherine Johnson para a exploração espacial?', ['Inventou o primeiro foguete reutilizável.', 'Descobriu um novo planeta do Sistema Solar.', 'Desenvolveu cálculos fundamentais para trajetórias de voos espaciais tripulados.', 'Criou o primeiro satélite artificial.'], 2],
      ['Qual astronauta teve sua missão orbital calculada com a contribuição de Katherine Johnson, que também verificou os cálculos feitos pelos computadores eletrônicos?', ['Neil Armstrong.', 'Yuri Gagarin.', 'Buzz Aldrin.', 'John Glenn.'], 3],
      ['Rosalind Franklin ficou conhecida por suas contribuições para a compreensão da estrutura de qual molécula?', ['RNA mensageiro.', 'Hemoglobina.', 'DNA.', 'Insulina.'], 2],
      ['Qual técnica foi fundamental para que Rosalind Franklin produzisse imagens que ajudaram a revelar a estrutura do DNA?', ['Ressonância magnética.', 'Cristalografia por difração de raios X.', 'Microscopia eletrônica de varredura.', 'Espectroscopia ultravioleta.'], 1],
      ['Como ficou conhecida a famosa imagem de difração de raios X produzida por Rosalind Franklin e seu estudante Raymond Gosling, fundamental para a compreensão da estrutura helicoidal do DNA?', ['Imagem 51.', 'Código 23.', 'Fotografia 101.', 'Registro X-12.'], 0],
      ['Bertha Lutz foi uma importante cientista e ativista brasileira. Pelo que ficou especialmente conhecida na história do Brasil?', ['Pela criação da primeira universidade brasileira.', 'Pela luta pelos direitos políticos das mulheres e pelo direito ao voto feminino.', 'Pela descoberta de uma vacina contra a poliomielite.', 'Pela criação da primeira escola de engenharia do país.'], 1],
      ['Qual era a principal área científica de atuação de Bertha Lutz?', ['Física nuclear.', 'Astronomia.', 'Biologia e zoologia.', 'Geologia.'], 2],
      ['Em qual importante organização internacional Bertha Lutz participou da elaboração da Carta das Nações Unidas, defendendo a igualdade de direitos entre homens e mulheres?', ['Organização Mundial da Saúde (OMS).', 'Organização dos Estados Americanos (OEA).', 'Organização Mundial do Comércio (OMC).', 'Organização das Nações Unidas (ONU).'], 3],
      ['Nise da Silveira foi uma médica brasileira que revolucionou qual área?', ['Cardiologia.', 'Oftalmologia.', 'Dermatologia.', 'Psiquiatria.'], 3],
      ['Qual método Nise da Silveira valorizava no tratamento de pacientes psiquiátricos?', ['Isolamento social prolongado.', 'Terapias exclusivamente medicamentosas.', 'Expressão artística, pintura e modelagem.', 'Cirurgias cerebrais como primeira opção.'], 2],
      ['Qual instituição foi fundada por Nise da Silveira para preservar e estudar as produções artísticas de pacientes psiquiátricos?', ['Museu de Arte Moderna do Rio de Janeiro.', 'Museu de Imagens do Inconsciente.', 'Instituto Butantan.', 'Museu Nacional de Belas Artes.'], 1],
      ['Qual foi o feito histórico de Valentina Tereshkova em 1963?', ['Foi a primeira mulher a pisar na Lua.', 'Foi a primeira mulher a viajar ao espaço.', 'Foi a primeira mulher a comandar a NASA.', 'Foi a primeira mulher a construir um foguete.'], 1],
      ['Em qual missão espacial Valentina Tereshkova realizou sua histórica viagem?', ['Apollo 11.', 'Sputnik 1.', 'Soyuz 1.', 'Vostok 6.'], 3],
      ['Antes de ser selecionada para o programa espacial soviético, qual era a atividade profissional de Valentina Tereshkova?', ['Médica militar.', 'Professora de matemática.', 'Operária têxtil e paraquedista amadora.', 'Engenheira aeronáutica.'], 2],
      ['Grace Hopper foi uma cientista da computação e oficial da Marinha dos Estados Unidos. Por qual contribuição ficou especialmente conhecida?', ['Pela criação do primeiro computador pessoal.', 'Pelo desenvolvimento de compiladores e pela contribuição para linguagens de programação.', 'Pela invenção da internet.', 'Pela criação do primeiro sistema operacional gráfico.'], 1],
      ['Quais linguagens de programação tiveram seu desenvolvimento influenciado pelo trabalho de Grace Hopper, especialmente por suas contribuições para a linguagem FLOW-MATIC?', ['Python e Java.', 'C e C++.', 'COBOL e FLOW-MATIC.', 'JavaScript e PHP.'], 2],
      ['Grace Hopper recebeu o apelido de "Amazing Grace" e também ficou associada à popularização de qual termo da computação, após encontrar um inseto em um computador Mark II?', ['Bug.', 'Firewall.', 'Malware.', 'Kernel.'], 0],
      ['Qual foi o feito histórico de Sally Ride em 1983?', ['Tornou-se a primeira mulher a comandar uma estação espacial.', 'Foi a primeira mulher estadunidense a viajar ao espaço.', 'Foi a primeira mulher a pisar na Lua.', 'Foi a primeira mulher a pilotar um ônibus espacial sozinha.'], 1],
      ['Sally Ride viajou ao espaço a bordo de qual veículo espacial?', ['Apollo 11.', 'Vostok 6.', 'Space Shuttle Challenger.', 'Soyuz 1.'], 2],
      ['Além de sua carreira como astronauta, Sally Ride dedicou parte de sua trajetória a uma causa educacional. Qual era seu principal objetivo?', ['Incentivar meninas e jovens mulheres a estudar ciências, tecnologia, engenharia e matemática.', 'Criar uma universidade exclusiva para astronautas.', 'Desenvolver programas de treinamento militar para mulheres.', 'Criar o primeiro curso universitário de astronomia dos Estados Unidos.'], 0],
      ['Mildred Dresselhaus foi uma cientista estadunidense que se destacou principalmente em qual área?', ['Física.', 'Medicina.', 'Astronomia.', 'Química farmacêutica.'], 0],
      ['Qual apelido Mildred Dresselhaus recebeu devido às suas contribuições científicas relacionadas ao carbono?', ['Dama da Física Quântica.', 'Rainha do Carbono.', 'Mãe da Nanotecnologia.', 'Senhora dos Elementos.'], 1],
      ['Além de suas pesquisas científicas, Mildred Dresselhaus recebeu em 2014 uma das mais importantes honrarias civis dos Estados Unidos. Qual foi ela?', ['Prêmio Turing.', 'Prêmio Nobel de Física.', 'Medalha Fields.', 'Medalha Presidencial da Liberdade.'], 3],
      ['Enedina Alves Marques entrou para a história da engenharia brasileira por qual feito?', ['Foi a primeira mulher a construir uma usina nuclear no Brasil.', 'Foi a primeira mulher negra a se formar em engenharia no Brasil.', 'Foi a primeira brasileira a trabalhar na NASA.', 'Foi a criadora do primeiro curso de engenharia do país.'], 1],
      ['Em qual estado brasileiro Enedina Alves Marques desenvolveu grande parte de sua carreira profissional?', ['São Paulo.', 'Rio de Janeiro.', 'Paraná.', 'Minas Gerais.'], 2],
      ['Em qual importante obra de infraestrutura paranaense Enedina trabalhou?', ['Usina Hidrelétrica de Itaipu.', 'Rodovia dos Imigrantes.', 'Ponte Rio-Niterói.', 'Usina Hidrelétrica de Capivari-Cachoeira.'], 3],
      ['Emmy Noether foi uma matemática alemã reconhecida por suas contribuições fundamentais para qual área?', ['Álgebra abstrata.', 'Geometria descritiva.', 'Estatística aplicada.', 'Matemática financeira.'], 0],
      ['O famoso Teorema de Noether estabeleceu uma relação fundamental entre quais conceitos da física?', ['Velocidade e aceleração.', 'Temperatura e pressão.', 'Massa e volume.', 'Simetrias e leis de conservação.'], 3],
      ['Por que Emmy Noether enfrentou dificuldades para desenvolver sua carreira acadêmica na Alemanha no início do século XX?', ['Porque não possuía formação universitária em matemática.', 'Porque as universidades proibiam pesquisas em álgebra abstrata.', 'Porque era mulher e enfrentava restrições institucionais ao acesso de mulheres à docência universitária.', 'Porque sua nacionalidade impedia que publicasse trabalhos científicos.'], 2],
      ['Tatiana Coelho de Sampaio é uma cientista brasileira que ganhou destaque por suas pesquisas sobre uma substância experimental com potencial para auxiliar na recuperação de lesões na medula espinhal. Qual é sua formação?', ['Médica neurologista.', 'Farmacêutica.', 'Engenheira biomédica.', 'Bióloga.'], 3],
      ['Qual é o nome da molécula desenvolvida a partir de pesquisas lideradas por Tatiana Sampaio, que se tornou objeto de estudos para o tratamento de lesões na medula espinhal?', ['Hemoglobina.', 'Dopamina.', 'Polilaminina.', 'Queratina.'], 2],
      ['A pesquisa de Tatiana Sampaio envolve uma proteína naturalmente presente no organismo humano. Qual é sua função relacionada ao desenvolvimento do sistema nervoso?', ['Transportar oxigênio para os neurônios.', 'Auxiliar na organização celular e orientar o crescimento e desenvolvimento dos neurônios.', 'Produzir impulsos elétricos responsáveis pela memória.', 'Impedir a comunicação entre as células nervosas.'], 1],
      ['Nadejda Krupskaya foi uma educadora e revolucionária russa que teve papel importante na história da União Soviética. Qual foi uma de suas principais áreas de atuação?', ['Desenvolvimento de armamentos militares.', 'Exploração espacial.', 'Medicina e saúde pública.', 'Educação pública e alfabetização.'], 3],
      ['Após a Revolução Russa de 1917, Krupskaya participou da organização de políticas educacionais soviéticas. Qual era um dos principais objetivos de seu trabalho?', ['Restringir o acesso à educação às classes intelectuais.', 'Substituir todas as escolas por instituições militares.', 'Ampliar o acesso à educação, combater o analfabetismo e desenvolver bibliotecas públicas.', 'Priorizar exclusivamente o ensino universitário.'], 2],
      ['Em 1917, Nadejda Krupskaya publicou uma de suas obras mais importantes, na qual discutia a relação entre educação, democracia e sociedade. Qual era o título desse livro?', ['A Origem da Família, da Propriedade Privada e do Estado.', 'Educação Pública e Democracia.', 'O Capital.', 'Pedagogia do Oprimido.'], 1],
      ['Malala Yousafzai ficou mundialmente conhecida por defender qual causa?', ['O direito universal à educação, especialmente para meninas.', 'A preservação dos oceanos.', 'A igualdade salarial no esporte.', 'O combate ao desmatamento.'], 0],
      ['Em 2014, Malala recebeu o Prêmio Nobel da Paz. Qual recorde histórico ela estabeleceu?', ['Foi a primeira mulher a receber dois Prêmios Nobel.', 'Foi a pessoa mais jovem a receber um Prêmio Nobel.', 'Foi a primeira pessoa asiática a receber o prêmio.', 'Foi a primeira estudante a receber o Nobel de Física.'], 1],
      ['Qual é o nome da organização fundada por Malala e seu pai para defender o acesso à educação de meninas em todo o mundo?', ['Girls First.', 'Education for All.', 'Malala Fund.', 'Women for Peace.'], 2],
      ['Marta é considerada uma das maiores jogadoras da história do futebol. Por qual feito individual ela se destacou mundialmente?', ['Foi a primeira mulher a jogar em uma equipe masculina profissional.', 'Foi a primeira brasileira a conquistar uma Copa do Mundo masculina.', 'Foi a primeira mulher a atuar como árbitra em uma Copa do Mundo.', 'Foi eleita seis vezes a melhor jogadora do mundo pela FIFA.'], 3],
      ['Qual feito Marta alcançou nas Copas do Mundo de futebol feminino?', ['Tornou-se a maior artilheira da história da competição, entre homens e mulheres.', 'Foi a primeira mulher a marcar um gol em uma final olímpica.', 'Conquistou cinco títulos mundiais consecutivos.', 'Foi a primeira brasileira a disputar sete Olimpíadas.'], 0],
      ['Em 2024, Marta recebeu uma homenagem histórica do futebol internacional. Qual foi essa homenagem?', ['A criação de uma seleção mundial permanente com seu nome.', 'A criação do Prêmio Marta, da FIFA, destinado a reconhecer o gol mais bonito do futebol feminino.', 'A inclusão de seu nome no Hall da Fama do futebol masculino.', 'A criação de uma Copa do Mundo exclusiva para clubes brasileiros.'], 1],
      ['Em qual modalidade esportiva Rebeca Andrade conquistou reconhecimento internacional?', ['Atletismo.', 'Judô.', 'Natação.', 'Ginástica artística.'], 3],
      ['Qual conquista Rebeca Andrade alcançou nos Jogos Olímpicos de Paris 2024?', ['Tornou-se a primeira brasileira a conquistar uma medalha olímpica na ginástica.', 'Foi a primeira atleta brasileira a conquistar medalhas em três modalidades diferentes.', 'Conquistou cinco medalhas de ouro em uma única edição.', 'Tornou-se a maior medalhista olímpica da história do Brasil.'], 3],
      ['Qual foi a conquista inédita de Rebeca Andrade na cerimônia de encerramento dos Jogos Olímpicos de Paris 2024?', ['Foi escolhida para acender a pira olímpica.', 'Foi escolhida como porta-bandeira do Brasil na cerimônia de encerramento.', 'Recebeu o prêmio de melhor atleta de todos os tempos da ginástica.', 'Foi eleita presidente da Comissão de Atletas do Comitê Olímpico Internacional.'], 1],
      ['Hortência Marcari é uma das maiores atletas da história brasileira. Em qual esporte construiu sua carreira?', ['Vôlei.', 'Handebol.', 'Basquete.', 'Futebol.'], 2],
      ['Qual título mundial histórico Hortência ajudou a seleção brasileira feminina a conquistar em 1994?', ['Campeonato Mundial de Basquete, realizado na Austrália.', 'Campeonato Mundial de Vôlei, realizado no Brasil.', 'Jogos Pan-Americanos, realizados em Cuba.', 'Campeonato Mundial de Handebol, realizado na Noruega.'], 0],
      ['Hortência recebeu um importante reconhecimento internacional ao ser incluída em qual instituição?', ['Hall da Fama da FIFA.', 'Hall da Fama do Voleibol Mundial.', 'Academia Olímpica Internacional de Atletismo.', 'Hall da Fama da FIBA e Hall da Fama do Basquete Feminino.'], 3]]
  },

  {
    name: 'Ciência e Tecnologia', lines: ['Ciência e', 'Tecnologia'], color: '#baf4a8', questions: [
      ['De acordo com o Sistema Internacional de Unidades, quantos bytes há em um quilobyte de RAM?', ['512', '1000', '1024', '500'], 1],
      ['No design web, o que significa a sigla CSS?', ['Counter Strike: Source', 'Folha de Estilo Corretiva', 'Folha de Estilo em Cascata', 'Folha de Estilo de Computador'], 2],
      ['Na linguagem de programação Java, qual destas palavras-chave você colocaria em uma variável para garantir que ela não seja modificada?', ['Static', 'Private', 'Public', 'Final'], 3],
      ['HTML é que tipo de linguagem?', ['Linguagem de Marcação', 'Linguagem de Macro', 'Linguagem de Programação', 'Linguagem de Script'], 0],
      ['Em um teclado americano QWERTY padrão, qual símbolo será digitado se você segurar a tecla shift e pressionar 1?', ['Cifrão', 'Ponto de exclamação', 'Sinal de porcentagem', 'Asterisco'], 1],
      ['O que significa a sigla CPU?', ['Unidade de Processo Central', 'Unidade Pessoal do Computador', 'Unidade Central de Processamento', 'Unidade de Processador Central'], 2],
      ['O sistema operacional Windows foi desenvolvido por qual empresa?', ['Apple', 'Nokia', 'IBM', 'Microsoft'], 3],
      ['Qual é o formato de imagem mais usado para logotipos no banco de dados da Wikimedia?', ['.svg', '.png', '.jpeg', '.gif'], 0],
      ['O que significa a sigla SSD?', ['Disco de Fonte de Solução', 'Unidade de Estado Sólido', 'Disco de Estado Sólido', 'Unidade de Solução de Fonte'], 1],
      ['O que faz o botão Prt Sc?', ['Nada', 'Salva um arquivo .png do que está na tela na pasta de capturas de tela em fotos', 'Captura o que está na tela e copia para a área de transferência', 'Fecha todas as janelas'], 2],
      ['Quantos bits há normalmente em um único byte?', ['Seis bits', 'Doze bits', 'Quinze bits', 'Oito bits'], 3],
      ['Quantos quilobytes há em um gigabyte (em decimal)?', ['1000000', '1024', '1000', '1048576'], 0],
      ['Que tipo de memória é usada na memória cache?', ['DRAM', 'SRAM', 'ROM', 'Flash'], 1],
      ['O que significa a sigla USB?', ['Universal Simtex Blot', 'Unified Signal Bus', 'Universal Serial Bus', 'Unityped Semtex Backer'], 2],
      ['Em qualquer linguagem de programação, qual é a forma mais comum de percorrer um array?', ['Instruções \'if\'', 'Laços \'do-while\'', 'Laços \'while\'', 'Laços \'for\''], 3],
      ['Na computação, quantos bits há em um nibble?', ['4', '16', '32', '2'], 0],
      ['Qual dispositivo de hardware fornece a interface para que todos os outros dispositivos conectados se comuniquem?', ['Unidade Central de Processamento', 'Placa-mãe', 'Disco Rígido (HD)', 'Memória de Acesso Aleatório'], 1],
      ['O sistema de numeração com base 16 é mais comumente chamado de:', ['Binário', 'Duodecimal', 'Hexadecimal', 'Octal'], 2],
      ['O que significa GHz?', ['Gigahotz', 'Gigahetz', 'Gigahatz', 'Gigahertz'], 3],
      ['Qual empresa foi fundada em 1º de abril de 1976 por Steve Jobs, Steve Wozniak e Ronald Wayne?', ['Apple', 'Microsoft', 'Atari', 'Commodore'], 0],
      ['Se você programasse nesta linguagem, só poderia digitar 0s e 1s.', ['JavaScript', 'Binário', 'C++', 'Python'], 1],
      ['Este sistema operacional móvel tinha a maior participação de mercado em 2012.', ['Android', 'BlackBerry', 'iOS', 'Symbian'], 2],
      ['Qual é o atalho de teclado mais usado para a função \'Copiar\' no sistema operacional Windows?', ['Ctrl + X', 'Alt + C', 'Alt + X', 'Ctrl + C'], 3],
      ['O que significa a sigla de software JVM?', ['Java Virtual Machine (Máquina Virtual Java)', 'Java Vendor Machine', 'Java Visual Machine', 'Just Virtual Machine'], 0],
      ['Quando o Gmail foi lançado, quanto espaço de armazenamento ele oferecia para os seus e-mails?', ['512MB', '1GB', '5GB', 'Ilimitado'], 1]
      ['Qual é o símbolo químico do hélio?', ['H', 'He', 'Hg', 'Hs'], 1],
      ['Quantos planetas existem no nosso Sistema Solar?', ['Nove', 'Sete', 'Oito', 'Dez'], 2],
      ['71% da superfície da Terra é coberta por:', ['Desertos', 'Continentes', 'Florestas', 'Água'], 3],
      ['Qual elemento químico tem o símbolo "S"?', ['Enxofre', 'Sódio', 'Silício', 'Estanho'], 0],
      ['Qual gás compõe cerca de 78% da atmosfera da Terra?', ['Oxigênio', 'Nitrogênio', 'Argônio', 'Dióxido de carbono'], 1],
      ['Qual missão Apollo foi a primeira a pousar na Lua?', ['Apollo 10', 'Apollo 9', 'Apollo 11', 'Apollo 13'], 2],
      ['O que Gregor Mendel usou para estudar os cruzamentos genéticos?', ['Gatos', 'Flores', 'Papagaios', 'Ervilhas'], 3],
      ['Qual é o planeta mais quente do Sistema Solar?', ['Vênus', 'Marte', 'Mercúrio', 'Júpiter'], 0],
      ['Qual é a camada fina e mais externa da Terra?', ['Exosfera', 'Crosta', 'Manto', 'Núcleo externo'], 1],
      ['Qual elemento, quando submetido a calor e pressão extremos, forma diamantes?', ['Nitrogênio', 'Oxigênio', 'Carbono', 'Hidrogênio'], 2],
      ['O que existe no centro da nossa galáxia?', ['Um buraco de minhoca', 'Uma supernova', 'Um quasar', 'Um buraco negro'], 3],
      ['Qual é a unidade padrão de tempo no Sistema Internacional (SI)?', ['Segundo', 'Minuto', 'Hora', 'Dia'], 0],
      ['Qual é o maior planeta do Sistema Solar?', ['Saturno', 'Júpiter', 'Terra', 'Marte'], 1],
      ['A principal diferença entre uma célula eucarionte e uma célula procarionte é:', ['O tamanho geral', 'A presença ou ausência de certas organelas', 'A presença ou ausência de um núcleo', 'O modo de reprodução'], 2],
      ['Qual animal faz parte do mais famoso experimento mental de Schrödinger?', ['Cachorro', 'Morcego', 'Borboleta', 'Gato'], 3],
      ['Quem formulou a Lei da Gravitação Universal?', ['Isaac Newton', 'Galileu Galilei', 'Charles Darwin', 'Albert Einstein'], 0],
      ['Qual é a unidade padrão de temperatura no Sistema Internacional (SI)?', ['Fahrenheit', 'Kelvin', 'Celsius', 'Rankine'], 1],
      ['Qual é o osso mais longo do corpo humano?', ['Escápula', 'Fíbula', 'Fêmur', 'Ulna'], 2],
      ['Quantas cavidades (câmaras) tem o coração humano?', ['2', '6', '3', '4'], 3],
      ['Quantos pares de cromossomos existem nas células somáticas humanas?', ['23', '21', '22', '24'], 0],
      ['Qual organela é responsável pela síntese de DNA nas células?', ['Ribossomos', 'Núcleo', 'Lisossomos', 'Mitocôndrias'], 1],
      ['Qual vitamina é produzida pelo corpo humano quando a pele é exposta à luz solar?', ['Vitamina A', 'Vitamina C', 'Vitamina D', 'Vitamina B12'], 2],
      ['Qual é o maior mamífero do planeta Terra?', ['Elefante-africano', 'Girafa', 'Tubarão-baleia', 'Baleia-azul'], 3],
      ['Qual é o satélite natural da Terra?', ['Lua', 'Marte', 'Vênus', 'Sol'], 0],
      ['Em que temperatura a água pura entra em ebulição ao nível do mar?', ['50 °C', '100 °C', '0 °C', '200 °C'], 1]]
  },

  {
    name: 'Matemática', color: '#bd9ce8', questions: [
      ['Quantos lados tem um hexágono?', ['Cinco', 'Sete', 'Oito', 'Seis'], 3],
      ['Quanto é 12 × 8?', ['84', '96', '104', '108'], 1],
      ['Qual número primo vem logo depois de 19?', ['25', '23', '21', '27'], 1],
      ['O que vem depois de um milhão, um bilhão e um trilhão?', ['Sextilhão', 'Quintilhão', 'Quatrilhão', 'Septilhão'], 2],
      ['Quantos graus tem um círculo completo?', ['180', '90', '720', '360'], 3],
      ['Quantos lados tem um trapézio?', ['4', '3', '5', '6'], 0],
      ['Como é chamado um polígono de oito lados?', ['Hexágono', 'Octógono', 'Eneágono', 'Heptágono'], 1],
      ['Que tipo de ângulo é maior que 90°?', ['Agudo', 'Reto', 'Obtuso', 'Raso'], 2],
      ['Em algarismos romanos, quanto vale XL?', ['60', '15', '90', '40'], 3],
      ['Quantas faces quadradas tem um cubo?', ['6', '4', '8', '10'], 0],
      ['Qual matemático grego correu nu pelas ruas de Siracusa gritando "Eureka" após descobrir o princípio do deslocamento?', ['Euclides', 'Arquimedes', 'Homero', 'Eratóstenes'], 1],
      ['Qual é o nome da forma 3D que tem 2 bases circulares paralelas conectadas por uma superfície curva?', ['Cone', 'Esfera', 'Cilindro', 'Pirâmide'], 2],
      ['Quais números estão na 5ª linha do Triângulo de Pascal?', ['1 3 3 1', '1 5 10 10 5 1', '1 6 15 20 15 6 1', '1 4 6 4 1'], 3],
      ['Quais são os 6 primeiros dígitos do número "Pi"?', ['3,14159', '3,14169', '3,12423', '3,25812'], 0],
      ['Que forma sen(x) ou cos(x) fazem em um gráfico?', ['Uma parábola', 'Ondas', 'Uma linha reta', 'Zigue-zagues'], 1],
      ['No sistema hexadecimal, o que vem depois do 9?', ['10', 'O número 0', 'A letra A', '16'], 2],
      ['Qual é o menor número de lados que um polígono pode ter?', ['1', '2', '7', '3'], 3],
      ['Qual é o algarismo romano para 500?', ['D', 'L', 'C', 'X'], 0],
      ['Qual é a equação para a área de uma esfera?', ['(4/3)πr³', '4πr²', '(1/3)πhr²', 'πr⁴'], 1],
      ['Qual é a raiz quadrada de 144?', ['11', '14', '12', '16'], 2],
      ['Quanto é a soma dos ângulos internos de qualquer triângulo?', ['180°', '90°', '270°', '360°'], 0],
      ['Qual é o único número primo que é par?', ['0', '2', '4', '6'], 1],
      ['Quanto vale 2 elevado à 5ª potência (2⁵)?', ['10', '16', '64', '32'], 3],
      ['Como é chamado um triângulo que possui todos os lados com medidas diferentes?', ['Escaleno', 'Isósceles', 'Equilátero', 'Retângulo'], 0],
      ['Qual é o valor de 15% de 200?', ['25', '30', '35', '40'], 1],
      ['Qual é o nome dado ao resultado de uma multiplicação?', ['Quociente', 'Soma', 'Produto', 'Diferença'], 2],
      ['Em um plano cartesiano, qual é o nome do eixo horizontal?', ['Eixo das ordenadas (y)', 'Eixo das cotas (z)', 'Eixo diagonal', 'Eixo das abscissas (x)'], 3],
      ['Quanto é 5! (fatorial de 5)?', ['120', '60', '25', '720'], 0],
      ['Qual é o perímetro de um quadrado cujo lado mede 9 cm?', ['18 cm', '36 cm', '81 cm', '27 cm'], 1],
      ['Qual matemático formulou o famoso teorema que relaciona os lados de um triângulo retângulo?', ['Euclides', 'Tales de Mileto', 'Pitágoras', 'Bhaskara'], 2],
      ['Qual é o valor de x na equação 3x + 5 = 20?', ['3', '4', '6', '5'], 3],
      ['Quantos mililitros existem em 2,5 litros?', ['2500 ml', '250 ml', '25000 ml', '2050 ml'], 0],
      ['Na sequência de Fibonacci (1, 1, 2, 3, 5, 8, 13...), qual é o próximo número?', ['18', '21', '20', '26'], 1],
      ['Qual é a área de um triângulo com base de 10 cm e altura de 6 cm?', ['60 cm²', '16 cm²', '30 cm²', '20 cm²'], 2],
      ['Qual é o algarismo romano para 1000?', ['C', 'D', 'L', 'M'], 3],
      ['Ao lançar um dado comum de 6 faces, qual é a probabilidade de sair um número par?', ['50%', '25%', '33%', '60%'], 0],
      ['Qual é o máximo divisor comum (MDC) entre 12 e 18?', ['3', '6', '9', '12'], 1],
      ['Como é chamada a linha reta que liga o centro de um círculo a qualquer ponto de sua borda?', ['Diâmetro', 'Corda', 'Raio', 'Tangente'], 2],
      ['Quanto é qualquer número diferente de zero elevado à potência zero?', ['0', 'Ele mesmo', 'Infinito', '1'], 3]
      ['Qual é o nome do número superior em uma fração?', ['Denominador', 'Quociente', 'Numerador', 'Divisor'], 2],
      ['Quanto é a soma dos ângulos internos de um quadrado?', ['180°', '270°', '90°', '360°'], 3],
      ['Qual é a raiz cúbica de 27?', ['3', '9', '6', '2'], 0],
      ['Como é chamado um ângulo que mede exatamente 90°?', ['Agudo', 'Reto', 'Obtuso', 'Raso'], 1],
      ['Qual é o resultado de 7 × 9?', ['56', '72', '63', '64'], 2],
      ['Qual é o mínimo múltiplo comum (MMC) entre 4 e 6?', ['12', '24', '2', '10'], 0],
      ['Em um triângulo retângulo, como é chamado o lado oposto ao ângulo reto?', ['Cateto', 'Hipotenusa', 'Base', 'Mediana'], 1],
      ['Quanto é 25% de 80?', ['15', '25', '20', '40'], 2],
      ['Qual é a mediana do conjunto de números: 3, 7, 9, 12, 15?', ['7', '12', '10', '9'], 3]
      ['Quantos segundos há em uma hora?', ['3600', '60', '600', '1200'], 0],
      ['Como é chamado um triângulo que possui os três lados com a mesma medida?', ['Isósceles', 'Equilátero', 'Escaleno', 'Obtusângulo'], 1]]
  }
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
  $('next').textContent = gameOver() ? 'Ver ranking' : 'Continuar';
  $('next').hidden = false;
  $('next').focus();
}

// O jogo termina no segundo erro (ou se as perguntas acabarem).
function gameOver() {
  return errors >= maxErrors || decks.every(deck => !deck.length);
}

$('next').onclick = () => {
  if (gameOver()) finishGame();
  else showWheel();
};

// Backend compartilhado: Firebase Auth + Firestore
// Configure em firebase-config.js (veja FIREBASE-SETUP.md).
const firebaseConfig = window.GECET_FIREBASE || {};
const backendReady = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
const sdkUrl = 'https://www.gstatic.com/firebasejs/10.12.2/';
let sdk;

function backend() {
  if (!backendReady) return Promise.reject({ code: 'not-configured' });
  sdk ??= Promise.all([
    import(sdkUrl + 'firebase-app.js'),
    import(sdkUrl + 'firebase-auth.js'),
    import(sdkUrl + 'firebase-firestore.js')
  ]).then(([app, auth, store]) => {
    const instance = app.initializeApp(firebaseConfig);
    return { auth, store, a: auth.getAuth(instance), db: store.getFirestore(instance) };
  }).catch(error => {
    sdk = null;
    throw error;
  });
  return sdk;
}

// Chave de ordenação única: maior pontuação primeiro; em empate, quem chegou antes.
const scoreKey = (points, at) => points * 1e10 + (1e10 - Math.floor(at / 1000));

async function signUp(username, email, password) {
  const { auth, store, a, db } = await backend();
  const nameRef = store.doc(db, 'usernames', username.toLowerCase());
  if ((await store.getDoc(nameRef)).exists()) throw { code: 'username-taken' };
  const cred = await auth.createUserWithEmailAndPassword(a, email, password);
  try {
    await store.setDoc(nameRef, { uid: cred.user.uid });
    await auth.updateProfile(cred.user, { displayName: username });
  } catch (error) {
    await auth.deleteUser(cred.user).catch(() => { });
    throw error.code === 'permission-denied' ? { code: 'username-taken' } : error;
  }
  return { uid: cred.user.uid, name: username };
}

async function signIn(email, password) {
  const { auth, a } = await backend();
  const cred = await auth.signInWithEmailAndPassword(a, email, password);
  return { uid: cred.user.uid, name: cred.user.displayName || email.split('@')[0] };
}

function signOutQuietly() {
  backend().then(({ auth, a }) => auth.signOut(a)).catch(() => { });
}

// Guarda somente a melhor pontuação de cada jogador.
async function saveScore(current, points) {
  const { store, db } = await backend();
  const ref = store.doc(db, 'scores', current.uid);
  const snap = await store.getDoc(ref);
  const prev = snap.exists() ? snap.data() : null;
  if (prev && points <= prev.score) return { ...prev, record: false };
  const at = Date.now();
  const data = { name: current.name, score: points, at, key: scoreKey(points, at) };
  await store.setDoc(ref, data);
  return { ...data, record: true, first: !prev };
}

async function fetchRanking(myKey) {
  const { store, db } = await backend();
  const scores = store.collection(db, 'scores');
  const [top, ahead] = await Promise.all([
    store.getDocs(store.query(scores, store.orderBy('key', 'desc'), store.limit(5))),
    store.getCountFromServer(store.query(scores, store.where('key', '>', myKey)))
  ]);
  return { top: top.docs.map(doc => ({ uid: doc.id, ...doc.data() })), rank: ahead.data().count + 1 };
}

const errorMessages = {
  'not-configured': 'O ranking online ainda não foi configurado. Você pode jogar como visitante.',
  'username-taken': 'Este nome de usuário já está em uso.',
  'auth/email-already-in-use': 'Este e-mail já tem uma conta.',
  'auth/invalid-email': 'E-mail inválido.',
  'auth/weak-password': 'Senha fraca: use pelo menos 6 caracteres.',
  'auth/invalid-credential': 'E-mail ou senha inválidos.',
  'auth/wrong-password': 'E-mail ou senha inválidos.',
  'auth/user-not-found': 'E-mail ou senha inválidos.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente de novo.',
  'timeout': 'O servidor demorou demais para responder. Verifique sua internet.',
  'auth/network-request-failed': 'Sem conexão com o servidor. Verifique sua internet.'
};

// Salva a melhor pontuação da conta e mostra o ranking compartilhado.
// Visitantes não são salvos, apenas comparados com o ranking atual.
async function finishGame() {
  $('next').disabled = $('exit').disabled = true;
  let mine = { name: player, score, at: Date.now() };
  let note = 'Sua partida: ' + score + ' pontos. ';
  let top = [], rank = 1;
  try {
    if (user) {
      mine = await saveScore(user, score);
      note += mine.record ? (mine.first ? 'Primeira pontuação registrada!' : 'Novo recorde pessoal!') : 'Seu recorde: ' + mine.score + ' pontos.';
    } else {
      note += 'Entre com uma conta para salvar sua pontuação no ranking.';
    }
    ({ top, rank } = await fetchRanking(mine.key ?? scoreKey(mine.score, mine.at)));
  } catch (error) {
    note += ' Ranking indisponível: ' + (errorMessages[error.code] || 'não foi possível falar com o servidor.');
  }
  $('next').disabled = $('exit').disabled = false;
  showRanking(top, mine, rank, user && user.uid, note);
}

const pointsText = score => score + (score === 1 ? ' ponto' : ' pontos');

function showRanking(top, mine, rank, uid, note) {
  const entries = top.map(entry => ({ ...entry, me: entry.uid === uid }));
  const me = entries.find(entry => entry.me) || (mine && { ...mine, me: true });
  // Visitante (ou falha ao ler o servidor) entra na lista só se sua posição estiver entre as 5 primeiras.
  if (me && !entries.includes(me) && rank <= 5) entries.splice(rank - 1, 0, me);
  entries.splice(5);
  [1, 2, 3].forEach(place => {
    const entry = entries[place - 1];
    const slot = $('place' + place);
    slot.classList.toggle('me', Boolean(entry && entry.me));
    slot.querySelector('.name').textContent = entry ? entry.name : '—';
    slot.querySelector('.pts').textContent = entry ? pointsText(entry.score) : '';
  });
  const rows = entries.slice(3, 5).map((entry, i) => [i + 4, entry]);
  if (me && !entries.includes(me)) rows.push([rank, me]);
  $('rank-list').replaceChildren(...rows.map(([position, entry]) => {
    const row = document.createElement('li');
    row.classList.toggle('me', entry.me);
    for (const [tag, text] of [['b', position], ['span', entry.me ? 'Você (' + entry.name + ')' : entry.name], ['em', pointsText(entry.score)]]) {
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
  $('auth-error').textContent = '';
  showStart();
}
$('start-play').onclick = () => {
  $('auth-error').textContent = '';
  show('auth', 'email');
};
$('start-credits').onclick = () => show('credits', 'credits-title');
$('auth-home').onclick = leave;
$('home').onclick = () => (session ? showMenu() : showStart());
$('play').onclick = resetGame;
$('menu-exit').onclick = leave;
$('credits-back').onclick = () => (session ? showMenu() : showStart());
// Ver o pódio sem jogar (da tela de login ou do menu). Com conta, mostra também a sua posição.
async function viewRanking(button, errorEl) {
  button.disabled = true;
  errorEl.textContent = 'Carregando ranking...';
  try {
    const load = async () => {
      const { store, db } = await backend();
      let mine = null;
      if (user) {
        const own = await store.getDoc(store.doc(db, 'scores', user.uid));
        if (own.exists()) mine = own.data();
      }
      if (mine) return { ...(await fetchRanking(mine.key ?? scoreKey(mine.score, mine.at))), mine };
      const snap = await store.getDocs(store.query(store.collection(db, 'scores'), store.orderBy('key', 'desc'), store.limit(5)));
      return { top: snap.docs.map(doc => ({ uid: doc.id, ...doc.data() })), rank: Infinity, mine: null };
    };
    const { top, rank, mine } = await Promise.race([load(), new Promise((_, reject) => setTimeout(() => reject({ code: 'timeout' }), 10000))]);
    errorEl.textContent = '';
    showRanking(top, mine && { ...mine, name: mine.name ?? player }, rank, user && user.uid, 'Ranking geral.');
  } catch (error) {
    errorEl.textContent = 'Ranking indisponível: ' + (errorMessages[error.code] || 'não foi possível falar com o servidor.');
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
  $('submit').disabled = $('switch').disabled = $('guest').disabled = true;
  $('auth-error').textContent = '';
  const email = $('email').value.trim().toLowerCase();
  const password = $('password').value;
  try {
    if (signup) {
      const name = $('name').value.trim();
      if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(name)) {
        $('auth-error').textContent = 'Nome de usuário: 3 a 20 letras, números, "_", "." ou "-".';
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
    $('auth-error').textContent = errorMessages[error.code] || 'Não foi possível entrar agora. Tente novamente ou jogue como visitante.';
  } finally {
    busy = false;
    $('submit').disabled = $('switch').disabled = $('guest').disabled = false;
  }
};

