/* Cantos para a missa dominical, salvos no aplicativo (offline).
   Sugestões por tempo litúrgico e domingo: entrada, ofertório, comunhão e final. */
var CANTOS_DATA = [
{ tempo: "Advento", domingo: "1º Domingo do Advento", entrada: "Vem, Senhor Jesus • Senhor, quem entrará", ofertorio: "A nossa oferta apresentamos", comunhao: "Vem, Espírito de Deus • Vigiai, o Senhor vem", final: "Maria, Mãe do Salvador" },
{ tempo: "Advento", domingo: "2º Domingo do Advento", entrada: "Preparai o caminho do Senhor • O Senhor vem salvar seu povo", ofertorio: "Dá-nos, Senhor, um coração novo", comunhao: "Pão da vida, pão dos anjos (tema da conversão)", final: "Ave Maria, Mãe de Deus" },
{ tempo: "Advento", domingo: "3º Domingo do Advento (Gaudete)", entrada: "Alegrai-vos sempre no Senhor • O Messias virá", ofertorio: "Minha alma glorifica o Senhor", comunhao: "Eis que a Virgem conceberá", final: "Magnificat" },
{ tempo: "Advento", domingo: "4º Domingo do Advento", entrada: "Ó vem, ó vem, Emanuel • A Virgem conceberá", ofertorio: "Eis-me aqui, Senhor", comunhao: "Maria, cheia de graça", final: "Salve, Rainha" },
{ tempo: "Natal", domingo: "Natal 01", entrada: "Noite feliz • Nasceu-nos hoje um Salvador", ofertorio: "Os dons que trazemos", comunhao: "Adeste, fiéis (Ó vinde, adoremos) • Glória a Deus nas alturas", final: "Bate o sino (sino de Belém)" },
{ tempo: "Natal", domingo: "Sagrada Família", entrada: "Família de Nazaré • Jesus, Maria e José", ofertorio: "Abençoa as famílias, Senhor", comunhao: "Onde há amor e caridade", final: "Consagração da família a Nazaré" },
{ tempo: "Natal", domingo: "Epifania do Senhor", entrada: "Os magos do Oriente • Vimos sua estrela", ofertorio: "Ouro, incenso e mirra", comunhao: "Luz do mundo, Jesus", final: "Ide por todo o mundo" },
{ tempo: "Tempo Comum", domingo: "Batismo do Senhor", entrada: "Águas do Jordão • Tu és meu Filho amado", ofertorio: "Renova, Senhor, o nosso batismo", comunhao: "Eu sou o caminho, a verdade e a vida", final: "Enviai o vosso Espírito" },
{ tempo: "Tempo Comum", domingo: "Tempo Comum 01", entrada: "Reunidos em nome do Pai • Senhor, tu me sondas", ofertorio: "A ti, Senhor, elevamos • Bendito sejais, Senhor Deus do universo", comunhao: "Pão da vida • Vem, Espírito Santo (sequência breve)", final: "Ide em paz, o Senhor vos acompanhe" },
{ tempo: "Quaresma", domingo: "Quarta-feira de Cinzas e 1º Domingo da Quaresma", entrada: "Volta, meu povo, ao teu Senhor • Convertei-vos e crede no Evangelho", ofertorio: "Coração contrito e humilhado", comunhao: "Não só de pão vive o homem", final: "Senhor, tende piedade de nós" },
{ tempo: "Quaresma", domingo: "2º Domingo da Quaresma (Transfiguração)", entrada: "Este é o meu Filho amado • No monte Tabor", ofertorio: "Escutai a voz do Senhor", comunhao: "É bom estarmos aqui", final: "Fica conosco, Senhor" },
{ tempo: "Quaresma", domingo: "3º Domingo da Quaresma", entrada: "Água viva, Senhor • A samaritana", ofertorio: "Dá-nos de beber, Senhor", comunhao: "Quem beber desta água não terá sede", final: "Criai em mim um coração puro" },
{ tempo: "Quaresma", domingo: "4º Domingo da Quaresma (Laetare)", entrada: "Alegra-te, Jerusalém • O filho pródigo", ofertorio: "Estava morto e reviveu", comunhao: "Eu sou a luz do mundo", final: "Pai de misericórdia" },
{ tempo: "Quaresma", domingo: "5º Domingo da Quaresma", entrada: "Eu sou a ressurreição e a vida • Lázaro, vem para fora", ofertorio: "Se o grão de trigo não morrer", comunhao: "Quem crê em mim viverá", final: "Senhor, nós cremos" },
{ tempo: "Semana Santa", domingo: "Domingo de Ramos", entrada: "Hosana ao Filho de Davi • Hosana nas alturas", ofertorio: "Meu Deus, meu Deus, por que me abandonaste (salmo)", comunhao: "Pai, em tuas mãos entrego meu espírito", final: "A Paixão do Senhor (canto de meditação)" },
{ tempo: "Páscoa", domingo: "Domingo da Páscoa — Ressurreição do Senhor", entrada: "Cristo ressuscitou, aleluia • O Senhor ressurgiu", ofertorio: "Este é o dia que o Senhor fez para nós", comunhao: "O pão da vida és tu, Jesus • Cordeiro de Deus", final: "Exultet • Regina Caeli (Rainha do céu, alegrai-vos)" },
{ tempo: "Páscoa", domingo: "2º Domingo da Páscoa — Divina Misericórdia", entrada: "Dai graças ao Senhor, porque ele é bom • Jesus, eu confio em vós", ofertorio: "Eterna é a sua misericórdia", comunhao: "Meu Senhor e meu Deus (Tomé)", final: "Misericórdia, Senhor" },
{ tempo: "Páscoa", domingo: "3º Domingo da Páscoa (Emaús)", entrada: "Fica conosco, Senhor • No partir do pão", ofertorio: "Reconheceram-no ao partir o pão", comunhao: "Pão partido para um mundo novo", final: "Ide anunciar a Ressurreição" },
{ tempo: "Páscoa", domingo: "4º Domingo da Páscoa — Bom Pastor", entrada: "Eu sou o Bom Pastor • O Senhor é meu pastor", ofertorio: "Conheço as minhas ovelhas", comunhao: "Nada me falta, o Senhor me conduz", final: "Pastor eterno, guardai-nos" },
{ tempo: "Páscoa", domingo: "5º e 6º Domingos da Páscoa", entrada: "Eu sou o caminho, a verdade e a vida • Permanecei em mim", ofertorio: "Eu sou a videira, vós os ramos", comunhao: "Amai-vos uns aos outros", final: "Espírito de amor, vinde a nós" },
{ tempo: "Páscoa", domingo: "Ascensão do Senhor", entrada: "O Senhor subiu ao céu, aleluia • Ide e fazei discípulos", ofertorio: "Homens da Galileia, por que ficais olhando", comunhao: "Eu estarei convosco todos os dias", final: "Maranatha, vem Senhor Jesus" },
{ tempo: "Páscoa", domingo: "Pentecostes", entrada: "Vem, Espírito Santo • Enviai o vosso Espírito, Senhor", ofertorio: "Dons do Espírito (sequência: Vem, Espírito Santo)", comunhao: "Espírito Santo de Deus, vinde a nós", final: "Renova a face da terra" },
{ tempo: "Solenidades", domingo: "Santíssima Trindade", entrada: "Glória ao Pai, ao Filho e ao Espírito • Bendita seja a Trindade", ofertorio: "Um só Deus em três pessoas", comunhao: "Graça, amor e comunhão", final: "Santo, santo, santo é o Senhor" },
{ tempo: "Solenidades", domingo: "Corpus Christi", entrada: "Eu sou o pão vivo descido do céu • Louvado seja o Santíssimo Sacramento", ofertorio: "Tão sublime sacramento", comunhao: "Quem come deste pão viverá eternamente • Anima Christi", final: "Graças e louvores sejam dados (adoração)" },
{ tempo: "Solenidades", domingo: "Assunção de Nossa Senhora", entrada: "Maria, assunta ao céu • Uma mulher vestida de sol", ofertorio: "Minha alma engrandece o Senhor", comunhao: "Bendita és tu entre as mulheres", final: "Salve, Rainha, Mãe de misericórdia" },
{ tempo: "Solenidades", domingo: "Cristo Rei do Universo", entrada: "Jesus Cristo é o Senhor • Rei do universo, vinde", ofertorio: "Digno é o Cordeiro", comunhao: "O meu reino não é deste mundo", final: "Viva Cristo Rei" },
{ tempo: "Solenidades", domingo: "Todos os Santos e Finados", entrada: "Alegremo-nos no Senhor (santos) • Senhor, dai-lhes o descanso eterno (finados)", ofertorio: "Bem-aventurados os pobres de espírito", comunhao: "Eu sou a ressurreição e a vida", final: "Na casa do Pai há muitas moradas" }
];

/* Folhas enviadas pelo Georje e pela Layanne, publicadas como celebrações próprias. */
CANTOS_DATA.push({"tempo":"Natal","domingo":"Natal 02","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Tempo Comum","domingo":"Tempo Comum — Julho, Mês do Dízimo","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Tempo Comum","domingo":"Tempo Comum 02","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Tempo Comum","domingo":"Tempo Comum 03","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Quaresma","domingo":"Cantos da Quaresma e da Quarta-feira de Cinzas","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Solenidades","domingo":"Nossa Senhora Aparecida","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Solenidades","domingo":"Missa de Ação de Graças","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Novenas e devoções","domingo":"Celebração de Novena","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Novenas e devoções","domingo":"Novenário de São Francisco","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Cantos Marianos","domingo":"Cânticos de Maria","entrada":"","ofertorio":"","comunhao":"","final":""},
{"tempo":"Mês da Bíblia","domingo":"Cânticos do Mês da Bíblia (setembro)","entrada":"","ofertorio":"","comunhao":"","final":""});

/* Na lista, as folhas da mesma celebração ficam juntas, como sugestões
   alternativas numeradas: Natal 01 ao lado do Natal 02, Tempo Comum 01, 02 e 03. */
(function(){
  function moverFolha(nome, depoisDe){
    var i = -1, j = -1, k;
    for (k = 0; k < CANTOS_DATA.length; k++){ if (CANTOS_DATA[k].domingo === nome) i = k; }
    if (i < 0) return;
    var item = CANTOS_DATA.splice(i, 1)[0];
    for (k = 0; k < CANTOS_DATA.length; k++){ if (CANTOS_DATA[k].domingo === depoisDe) j = k; }
    CANTOS_DATA.splice(j + 1, 0, item);
  }
  moverFolha("Natal 02", "Natal 01");
  moverFolha("Tempo Comum 02", "Tempo Comum 01");
  moverFolha("Tempo Comum 03", "Tempo Comum 02");
})();
