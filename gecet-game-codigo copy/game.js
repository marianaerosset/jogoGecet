const categories = [
  {name:'História',color:'#fdc868',questions:[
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
    ['Diferente da Inconfidência Mineira, a Conjuração Baiana (ou Revolta dos Alfaiates) de 1798 destacou-se por ter um caráter mais popular. Qual era uma das principais reivindicações sociais desse movimento que não estava presente nos planos dos inconfidentes mineiros?', ['A manutenção dos privilégios da nobreza local e do clero regular.', 'A abolição da escravidão e o fim do preconceito racial.', 'A criação de uma monarquia constitucional liderada por um príncipe português.', 'A expulsão exclusiva dos comerciantes estrangeiros da capitania.'], 1]]},

  {name:'Entretenimento',color:'#aa90f9',questions:[
    ['Qual personagem da Nintendo é irmão de Luigi?', ['Sonic','Kirby','Link','Mario'],3],
    ['Em qual filme de animação aparece a personagem Elsa?', ['Frozen','Moana','Valente','Encanto'],0]]},

  {name:'Geografia',color:'#a5d9a1',questions:[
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
    ['O Estreito de Cook, uma via navegável famosa por suas águas agitadas e correntes perigosas, separa quais duas grandes massas de terra?', ['A Tasmânia e a Austrália continental', 'A Ilha de Sumatra e a Península da Malásia', 'A Ilha de Honshu e Hokkaido no Japão', 'A Ilha Norte e a Ilha Sul da Nova Zelândia'], 3]]},

  {name:'Esportes',color:'#83c6e3',questions:[
    ['Quantos jogadores de cada equipe começam uma partida de futebol de campo?', ['7','9','11','12'],2],
    ['Em qual esporte se usa uma peteca e uma raquete?', ['Badminton','Tênis','Squash','Vôlei'],0]]},

  {name:'Artes',color:'#ff6f68',questions:[
    ['Quem pintou A Noite Estrelada?', ['Pablo Picasso','Leonardo da Vinci','Michelangelo','Vincent van Gogh'], 3],
    ['Quem pintou a Mona Lisa?', ['Pablo Picasso','Leonardo da Vinci','Claude Monet','Vincent van Gogh'], 1],
    ['Qual é outro nome para La Gioconda / La Joconde?', ['Moça com Brinco de Pérola','A Noite Estrelada','A Mona Lisa','Girassóis'], 2],
    ['Qual artista pintou o mural do final do século XV \'A Última Ceia\'?', ['Leonardo da Vinci','Piero della Francesca','Paolo Uccello','Luca Pacioli'], 0],
    ['Quem pintou a Capela Sistina?', ['Leonardo da Vinci','Pablo Picasso','Rafael','Michelangelo'], 3],
    ['Quem pintou \'Cisnes Refletindo Elefantes\', \'Sono\' e \'A Persistência da Memória\'?', ['Jackson Pollock','Salvador Dalí','Vincent van Gogh','Edgar Degas'], 1],
    ['Quem esculpiu a estátua de Davi?', ['Gian Lorenzo Bernini','Auguste Rodin','Michelangelo','Donatello'], 2],
    ['Qual cor é produzida ao misturar preto e branco?', ['Cinza','Preto','Marrom','Branco'], 0],
    ['Qual destas pinturas NÃO foi feita por Vincent van Gogh?', ['Terraço do Café à Noite','O Quarto em Arles','A Noite Estrelada','A Nona Onda'], 3],
    ['Qual é o nome da arte japonesa de dobrar papel em formas e figuras decorativas?', ['Sumi-e','Origami','Ukiyo-e','Haiku'], 1],
    ['Qual era a nacionalidade do pintor surrealista Salvador Dalí?', ['Italiana','Francesa','Espanhola','Portuguesa'], 2],
    ['Qual destas pinturas Johannes Vermeer NÃO pintou?', ['Bacchus','Moça com Brinco de Pérola','A Leiteira','A Rendeira'], 0],
    ['Qual destes é o nome de uma marca famosa de marcadores?', ['Dopix','Cofix','Marx','Copic'], 3],
    ['Quem pintou \'O Grito\'?', ['Vincent van Gogh','Edvard Munch','Pablo Picasso','Henri Matisse'], 1],
    ['Qual era a nacionalidade do famoso artista Van Gogh?', ['Francesa','Russa','Holandesa','Polonesa'], 2],
    ['Quem pintou o quadro \'Nighthawks\'?', ['Edward Hopper','Johannes Vermeer','Vincent van Gogh','Salvador Dalí'], 0],
    ['Qual movimento artístico Pablo Picasso ficou conhecido por cofundar?', ['Futurismo','Expressionismo','Impressionismo','Cubismo'], 3],
    ['O pintor Piet Mondrian (1872 - 1944) fez parte de qual movimento?', ['Precisionismo','Neoplasticismo','Cubismo','Impressionismo'], 1],
    ['Qual é a obra de ficção mais antiga conhecida do mundo?', ['Papiro de Ani','Código de Hamurábi','Epopeia de Gilgamesh','Pedra de Roseta'], 2],
    ['Quem desenhou o logotipo do Chupa Chups?', ['Salvador Dalí','Pablo Picasso','Andy Warhol','Vincent van Gogh'], 0],
    ['Quando foi concluída a pintura \'A Persistência da Memória\', de Salvador Dalí?', ['1932','1929','1934','1931'], 3],
    ['Qual era a nacionalidade do famoso artista Pablo Picasso?', ['Francesa','Espanhola','Italiana','Alemã'], 1],
    ['A pintura \'A Noite Estrelada\', de Vincent van Gogh, fez parte de qual movimento artístico?', ['Romantismo','Neoclassicismo','Pós-Impressionismo','Impressionismo'], 2],
    ['Qual destas cores NÃO aparece em \'Broadway Boogie-Woogie\', de Mondrian?', ['Verde','Azul','Amarelo','Vermelho'], 0]]},

  {name:'GECET',color:'#f4a8d5',questions:[
    ['Qual foi a maior invenção de Hedy Lamarr?', ['Radar meteorológico','Salto de frequência','Fibra óptica','Código Morse'],1],
    ['Quem foi a primeira mulher a ganhar um Prêmio Nobel?', ['Marie Curie','Ada Lovelace','Rosalind Franklin','Bertha von Suttner'],0]
    ['Qual seleção de futebol feminino possui mais títulos em Copas do Mundo?', ['Alemanha', 'Estados Unidos', 'Brasil', 'Noruega'], 1],
    ['Quem é considerada a primeira programadora da história?', ['Grace Hopper', 'Margaret Hamilton', 'Ada Lovelace', 'Katherine Johnson'], 2],
    ['Considerando as seleções principais (feminina e masculina), quem possui o posto de maior artilheiro(a) do Brasil?', ['Pelé', 'Neymar', 'Ronaldo Fenômeno', 'Marta'], 3],
    ['Em que ano as mulheres puderam jogar novamente futebol legalmente no Brasil, após o fim da proibição iniciada décadas antes?', ['1979', '1985', '1991', '1970'], 0],
    ['Em que ano as mulheres conquistaram o direito ao voto no Brasil?', ['1945', '1932', '1922', '1988'], 1],
    ['Quem foi a primeira mulher negra a ingressar na Academia Mineira de Letras?', ['Carolina Maria de Jesus', 'Sueli Carneiro', 'Conceição Evaristo', 'Djamila Ribeiro'], 2],
    ['Quem foi Hipátia de Alexandria?', ['A primeira médica do Antigo Egito', 'Uma faraó famosa por suas conquistas militares', 'A fundadora da Biblioteca de Alexandria', 'A primeira matemática reconhecida pela história'], 3],
    ['No filme “Estrelas Além do Tempo”, quais cientistas da NASA são retratadas?', ['Katherine Johnson, Dorothy Vaughan e Mary Jackson', 'Marie Curie, Rosalind Franklin e Lise Meitner', 'Sally Ride, Mae Jemison e Valentina Tereshkova', 'Ada Lovelace, Grace Hopper e Margaret Hamilton'], 0]]},

  {name:'Ciência e Tecnologia',lines:['Ciência e','Tecnologia'],color:'#baf4a8',questions:[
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
    ['Quando o Gmail foi lançado, quanto espaço de armazenamento ele oferecia para os seus e-mails?', ['512MB', '1GB', '5GB', 'Ilimitado'], 1]]},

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

const total = 10;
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
