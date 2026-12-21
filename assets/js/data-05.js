/* Folhas de canto completas por celebração (frente e verso reunidos numa folha só),
   no modelo da folha impressa da paróquia: o nome da celebração no topo e, em
   sequência, todos os cantos da celebração com as letras inteiras.
   Fontes: folhas de canto da paróquia enviadas pelo Georje (Epifania, Tempo Comum,
   Quaresma), folheto litúrgico da Arquidiocese Militar do domingo e folhetosdecanto.com.
   Chave: nome da celebração, igual ao de CANTOS_DATA. Cada item: r = momento,
   t = título do canto, l = letra inteira. */
var _FOLHA_ATO_KYRIE = { r: "Ato Penitencial", t: "Senhor, que viestes ao mundo para nos salvar (Kyrie eleison)", l: "Senhor, que viestes ao mundo para nos salvar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)\nÓ Cristo, que continuais a nos visitar, tende piedade de nós.\nChriste, Christe, Christe eleison! (2x)\nSenhor, que vireis um dia para nos julgar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)" };
var _FOLHA_GLORIA = { r: "Hino de Louvor", t: "Glória a Deus nas alturas", l: "Glória a Deus nas alturas e paz na terra aos homens por Ele amados! (2x)\nSenhor Deus, Rei dos céus, Deus Pai todo-poderoso: nós vos louvamos, nós vos bendizemos, nós vos adoramos, nós vos glorificamos, nós vos damos graças por vossa imensa glória.\nSenhor Jesus Cristo, Filho Unigênito, Senhor Deus, Cordeiro de Deus, Filho de Deus Pai: vós que tirais o pecado do mundo, tende piedade de nós; vós que tirais o pecado do mundo, acolhei a nossa súplica; vós que estais à direita do Pai, tende piedade de nós.\nSó vós sois o Santo, só vós, o Senhor, só vós, o Altíssimo, Jesus Cristo, com o Espírito Santo, na glória de Deus Pai. Amém, amém, amém!" };
var _FOLHA_SANTO = { r: "Santo", t: "Santo, Santo, Santo", l: "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!" };
var _FOLHA_CORDEIRO = { r: "Cordeiro de Deus", t: "Cordeiro de Deus", l: "Cordeiro de Deus, que tirais o pecado do mundo,\ntende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo,\ndai-nos a paz! Dai-nos a paz!\nDai-nos a paz, Senhor, a vossa paz!" };
var _FOLHA_OFERTA_VIDA = { r: "Oferendas", t: "Quero ofertar ao Senhor minha vida", l: "Quero ofertar ao Senhor minha vida, quero ofertar meu trabalho e suor; o meu amor, o meu ser, minha lida, a alegria, a tristeza, o canto: louvar e bendizer o teu nome santo.\n# Refrão\nQuero doar o meu coração, me colocar a serviço do irmão. Quero sair pelo mundo, Senhor, para levar tua mensagem de amor.\nQue a jornada é difícil, eu bem sei, mas com tua ajuda, Senhor, vencerei. Vou segurar, ó Senhor, tua mão, com tua graça cumprir a missão: levar esperança, amor e perdão.\n(refrão)\nO teu Espírito então me dirá quais as palavras que devo dizer; como, aonde, pra quem vou pregar, a tua mensagem de amor anunciar: nas ruas, aos pobres e ricos, a todos clamar." };
var _FOLHA_ADESTE = { r: "Comunhão", t: "Cristãos, vinde todos (Adeste, fiéis)", l: "Cristãos, vinde todos, com alegres cantos. Oh! Vinde, oh! Vinde até Belém. Vede nascido vosso Rei eterno.\n# Refrão\nOh! Vinde, adoremos! Oh! Vinde, adoremos! Oh! Vinde, adoremos o Salvador!\n1. Humildes pastores deixam seus rebanhos e alegres acorrem ao Rei dos céus. Nós, igualmente, cheios de alegria.\n2. O Deus invisível de eternal grandeza, sob véus de humildade podemos ver. Deus pequenino, Deus envolto em faixas!" };

var FOLHAS_CANTO = {
"4º Domingo do Advento": [
{ r: "Canto de Entrada", t: "Oh! Vinde, enfim, eterno Deus", l: "1. Oh! Vinde, enfim, eterno Deus. Descei, descei dos altos céus. Deixai a vossa habitação, que a terra espera a salvação.\n2. Que o céu orvalhe o Redentor, baixai das nuvens, ó Senhor! Germine a terra o nosso Deus, pra que nos abra os altos céus.\n3. Por que tardais, ó bom Jesus, em rebrilhar na vossa luz? Em treva densa o mundo jaz, trazei a luz, o amor, a paz!\n4. Oh! Vinde, enfim, Senhor, a nós, ressoe no mundo a vossa voz. No mundo brilhe o vosso olhar. Oh! Vinde enfim, sem demorar." },
_FOLHA_ATO_KYRIE,
{ r: "Aclamação ao Evangelho", t: "Aleluia — Eis que a Virgem conceberá", l: "Aleluia, aleluia, aleluia!\nAleluia, aleluia, aleluia!\nEis que a Virgem conceberá e dará à luz um filho.\nChamar-se-á Emanuel, que significa: Deus conosco.\nAleluia, aleluia, aleluia!" },
{ r: "Ofertório", t: "Muito suspira por ti", l: "1. Muito suspira por ti teu povo fiel, tua Israel (bis), ó Santo Messias! (bis)\n2. Tua lembrança embalsama, dos que te amam, os tristes dias (bis), ó Santo Messias! (bis)\n3. A nação que te adorava, tornaram-na escrava, encheram-na de dor (bis), ó Santo Messias! (bis)\n4. Apressa-te em vir libertá-la, em vir salvá-la, bendito Senhor, bendito Senhor! Apressa-te em vir libertá-la, em vir salvá-la, bendito Senhor, bendito Senhor!" },
_FOLHA_SANTO,
_FOLHA_CORDEIRO,
{ r: "Comunhão", t: "Magnificat — A minh'alma engrandece o Senhor", l: "A minh'alma engrandece o Senhor,\nmeu coração muito se alegrou em Deus, meu Salvador, em Deus, meu Salvador!\nEle voltou seu olhar para a pequenez de sua servidora\ne todas as gerações me proclamarão feliz e ditosa!\nEle, que é todo poder, me fez grandes coisas, santo é seu nome!\nSua bondade se estende, de pais para filhos, sobre os que o temem!\nEle agiu com braço forte e os cheios de orgulho Ele dispersou!\nBotou abaixo os potentes; humildes, pequenos, Ele elevou!\nEle enricou os famintos e os ricos, sem nada, embora mandou!\nEle a seu povo acudiu, de sua promessa aos pais se lembrou!\nEle aliou-se a Abraão e a seus descendentes, sem fim, também!\nGlória ao Pai por seu Filho, no Espírito Santo, pra sempre. Amém!" },
{ r: "Canto Final", t: "Salve, Rainha", l: "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve!\nA vós bradamos, os degredados filhos de Eva.\nA vós suspiramos, gemendo e chorando neste vale de lágrimas.\nEia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.\nE depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.\nÓ clemente, ó piedosa, ó doce sempre Virgem Maria.\nRogai por nós, santa Mãe de Deus,\npara que sejamos dignos das promessas de Cristo. Amém." }
],
"Natal 01": [
{ r: "Canto de Entrada", t: "Cristãos, vinde todos (Adeste, fiéis)", l: "Cristãos, vinde todos, com alegres cantos. Oh! Vinde, oh! Vinde até Belém. Vede nascido vosso Rei eterno.\n# Refrão\nOh! Vinde, adoremos! Oh! Vinde, adoremos! Oh! Vinde, adoremos o Salvador!\n1. Humildes pastores deixam seus rebanhos e alegres acorrem ao Rei dos céus. Nós, igualmente, cheios de alegria.\n2. O Deus invisível de eternal grandeza, sob véus de humildade podemos ver. Deus pequenino, Deus envolto em faixas!\n3. Nasceu em pobreza, repousando em palhas. O nosso afeto lhe vamos dar. Tanto amou-nos! Quem não há de amá-lo?" },
_FOLHA_ATO_KYRIE,
_FOLHA_GLORIA,
{ r: "Aclamação ao Evangelho", t: "Aleluia — Hoje vos nasceu o Salvador", l: "Aleluia, aleluia, aleluia!\nEu vos trago a boa nova de uma grande alegria:\né que hoje vos nasceu o Salvador, Cristo, o Senhor.\nAleluia, aleluia, aleluia!" },
{ r: "Ofertório", t: "Resplandeceu a luz sobre nós", l: "Resplandeceu a luz sobre nós, porque nasceu Cristo, o Salvador.\n1. Cantai ao Senhor Deus um canto novo, cantai ao Senhor Deus, ó terra inteira! Cantai e bendizei o seu santo Nome!\n2. Foi o Senhor e nosso Deus que fez os céus: diante dele vão a glória e a majestade, e o seu templo, que beleza e esplendor!\n3. Oferecei um sacrifício nos seus átrios, adorai no esplendor da santidade. Terra inteira, estremecei diante dele!\n4. Ó família das nações, dai ao Senhor, ó nações, dai ao Senhor poder e glória, dai-lhe glória que é devida ao seu Nome!" },
_FOLHA_SANTO,
_FOLHA_CORDEIRO,
{ r: "Comunhão", t: "Nasceu-nos hoje um menino", l: "Nasceu-nos hoje um menino e um filho nos foi dado. Grande é este pequenino: “Rei da Paz” será chamado. Aleluia, aleluia! Aleluia, aleluia! Aleluia, aleluia! Aleluia, aleluia!\n1. Cantai, cantai ao Senhor um canto novo, um louvor! Por maravilha tão grande, um canto novo, um louvor! Por tal vitória e poder, um canto novo, um louvor! Por um amor tão fiel, um canto novo, um louvor!\n2. A salvação resplendeu, um canto novo, um louvor! Justiça apareceu, um canto novo, um louvor! Toda a Terra contemplou, um canto novo, um louvor! Com alegria aplaudi, um canto novo, um louvor!\n3. Clarins, violões, tocai um canto novo, um louvor! Ao Rei Senhor aclamai, um canto novo, um louvor! Cante o mar, o universo, um canto novo, um louvor! Na presença do Senhor, um canto novo, um louvor!" },
{ r: "Canto Final", t: "Bate o sino (sino de Belém)", l: "Bate o sino, pequenino, sino de Belém. Já nasceu o Deus Menino para o nosso bem. Paz na terra pede o sino, alegre a cantar. Abençoe, Deus Menino, este nosso lar.\nHoje a noite é bela, juntos eu e ela, vamos à capela, felizes a rezar. Ao soar o sino, sino pequenino, vai o Deus Menino nos abençoar.\nBate o sino, pequenino, sino de Belém. Já nasceu o Deus Menino para o nosso bem. Paz na terra pede o sino, alegre a cantar. Abençoe, Deus Menino, este nosso lar.\nVamos, minha gente, vamos a Belém, vamos ver Maria e Jesus também. Já deu meia-noite, já chegou o Natal, já tocou o sino lá na Catedral.\nBate o sino, pequenino, sino de Belém. Já nasceu o Deus Menino para o nosso bem. Paz na terra pede o sino, alegre a cantar. Abençoe, Deus Menino, este nosso lar." }
],
"Epifania do Senhor": [
{ r: "Canto de Entrada", t: "Nas terras do Oriente", l: "Nas terras do Oriente surgiu nos céus uma luz, que vem brilhar sobre o mundo e para Deus nos conduz. Que vem brilhar sobre o mundo e para Deus nos conduz.\n# Refrão\nNasceu Jesus Salvador: aleluia, aleluia! É Ele o Cristo Senhor: aleluia, aleluia!\nNasceu-nos hoje um menino, um Filho que nos foi dado. É grande e tão pequenino, Deus forte é Ele chamado. É grande e tão pequenino, Deus forte é Ele chamado.\n(refrão)\nCantai com muita alegria, que grande amor Deus nos tem! Pequeno, pobre, escondido, nasceu por nós em Belém. Pequeno, pobre, escondido, nasceu por nós em Belém.\n(refrão)" },
_FOLHA_ATO_KYRIE,
_FOLHA_GLORIA,
{ r: "Aclamação ao Evangelho", t: "Aleluia", l: "Aleluia, aleluia, aleluia, aleluia!" },
_FOLHA_OFERTA_VIDA,
_FOLHA_SANTO,
_FOLHA_CORDEIRO,
_FOLHA_ADESTE,
{ r: "Canto Final", t: "Bate o sino (sino de Belém)", l: "Bate o sino, pequenino, sino de Belém. Já nasceu Deus Menino para o nosso bem. Paz na terra pede o sino, alegre a cantar. Abençoe, Deus Menino, este nosso lar.\nHoje a noite é bela, juntos eu e ela, vamos à capela, felizes a rezar. Ao soar o sino, sino pequenino, vai o Deus Menino nosso lar abençoar." }
],
"Tempo Comum 01": [
{ r: "Canto de Entrada", t: "Todos reunidos na casa de Deus (Vamos celebrar)", l: "Todos reunidos na casa de Deus, com cantos de alegria e grande louvor, vamos celebrar os feitos do Senhor e Sua bondade, que nunca tem fim. (2x)\n# Refrão\nVamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Vamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Ele está presente aqui.\nQuando estamos juntos, unidos a Ti, para elevar a nossa oração, um canto de alegria surge entre nós, em adoração ao Seu eterno amor. (2x)\n(refrão)" },
{ r: "Canto de Entrada", t: "Eis-me aqui, Senhor", l: "Eis-me aqui, Senhor! Eis-me aqui, Senhor!\nPra fazer Tua vontade, pra viver no Teu amor.\nPra fazer Tua vontade, pra viver no Teu amor,\neis-me aqui, Senhor!\n1. O Senhor é o Pastor que me conduz,\npor caminho nunca visto me enviou.\nSou chamado a ser fermento, sal e luz\ne por isso respondi: aqui estou!\n2. Ele pôs em minha boca uma canção,\nme ungiu como profeta e trovador\nda história e da vida do meu povo\ne por isso respondi: aqui estou!" },
{ r: "Ato Penitencial", t: "Senhor, que viestes salvar os corações arrependidos", l: "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós junto a Deus Pai, que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!" },
_FOLHA_ATO_KYRIE,
_FOLHA_GLORIA,
{ r: "Aclamação ao Evangelho", t: "Aleluia, a minh'alma abrirei", l: "Aleluia, aleluia, a minh'alma abrirei.\nAleluia, aleluia, Cristo é meu Rei!" },
{ r: "Oferendas", t: "Nas palmas de nossas mãos", l: "Nas palmas de nossas mãos, trazemos a nossa oferta (2x), só para Te oferecer, Senhor (4x): o pão e o vinho, a nossa vida, nossa família, nosso trabalho." },
{ r: "Oferendas", t: "Meu coração é para Ti, Senhor", l: "Meu coração é para Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nPão e vinho são pra Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nA minha vida é para Ti, Senhor. O meu trabalho é para Ti, Senhor. Minha casa é para Ti, Senhor." },
_FOLHA_OFERTA_VIDA,
{ r: "Oferendas", t: "Vinho e pão levamos ao altar", l: "Vinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO pão que dá sustento e força para viver, depois de consagrado será vida em nosso ser.\nVinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO fruto da videira, com todo seu sabor, tornou-se em bebida, será sangue do Senhor!\nVinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO vinho e o pão tudo vão apresentar: a nossa vida inteira colocamos neste altar." },
_FOLHA_SANTO,
_FOLHA_CORDEIRO,
{ r: "Comunhão", t: "Vem e eu mostrarei", l: "Vem, e eu mostrarei que o meu caminho te leva ao Pai. Guiarei os passos teus e junto a ti hei de seguir.\nSim, eu irei e saberei como chegar ao fim, de onde vim, aonde vou; por onde irás, irei também.\nVem, eu te direi o que ainda estás a procurar. A verdade é como o sol e invadirá teu coração.\nSim, eu irei e aprenderei minha razão de ser. Eu creio em Ti, que crês em mim, e à Tua luz verei a luz.\nVem, e eu te farei da minha vida participar. Viverás em mim aqui: viver em mim é o bem maior.\nSim, eu irei e viverei a vida inteira assim. Eternidade é, na verdade, o amor vivendo sempre em nós.\nVem, que a terra espera quem possa e queira realizar, com amor, a construção de um mundo novo, muito melhor!\nSim, eu irei e levarei Teu nome aos meus irmãos. Iremos nós, e o Teu amor vai construir, enfim, a paz." },
{ r: "Comunhão", t: "Pão vivo do céu", l: "# Refrão\nPão vivo do céu! Pão rico de amor! Jesus, nosso Salvador! Jesus na Eucaristia é vida e comunhão, dá forças no dia a dia, é vida no coração!\nPão forte da paz! Pão da união! Transforma meu coração!\n(refrão)\nPão feito de dor, trabalho e suor: Jesus nele é o bem maior!\n(refrão)\nPão feito de fé, amor e oração: sinal de renovação!\n(refrão)\nPão da construção, que nos faz crescer: com ele não vou morrer!\n(refrão)\nPão vivo do céu, da libertação, do mundo a salvação!" },
{ r: "Canto Final", t: "Tomado pela mão", l: "Tomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nSe Jesus me diz: “Amigo, deixa tudo e vem comigo, onde tudo é mais formoso e mais feliz”. Se Jesus me diz: “Amigo, deixa tudo e vem comigo”, eu minha mão porei na sua e irei com Ele.\nTomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nEu te levarei, amigo, a um lugar comigo, onde o sol e as estrelas brilham mais. Eu te levarei, amigo, a um lugar comigo, onde tudo é mais formoso e mais feliz." },
{ r: "Canto Final", t: "A missa já terminou", l: "A missa já terminou, nós vamos voltar pra casa. Maria, nossa mãe querida, é quem nos conduz pela mão. Jesus, nosso irmãozinho, vai dentro do coração, pra iluminar nossa vida, pra ser nossa direção." }
],
"Quarta-feira de Cinzas e 1º Domingo da Quaresma": [
{ r: "Canto de Abertura", t: "Senhor, eis aqui o teu povo", l: "Senhor, eis aqui o teu povo, que vem implorar teu perdão; é grande o nosso pecado, porém, é maior o teu coração.\n1. Sabendo que acolheste Zaqueu, o cobrador, e assim lhe devolveste tua paz e teu amor, também nos colocamos ao lado dos que vão buscar no teu altar a graça do perdão.\n2. Revendo em Madalena a nossa própria fé, chorando nossas penas diante dos teus pés, também nós desejamos o nosso amor te dar, porque só muito amor nos pode libertar.\n3. Motivos temos nós de sempre confiar, de erguer a nossa voz, de não desesperar, olhando aquele gesto que o bom ladrão salvou: não foi, também, por nós, teu sangue que jorrou?" },
{ r: "Ato Penitencial", t: "Senhor, piedade de nós, somos o teu povo pecador", l: "1. Senhor, piedade de nós, somos o teu povo pecador. Senhor, toma nossa vida e dor, enche-nos o espírito de amor.\n2. Cristo…\n3. Senhor…" },
_FOLHA_ATO_KYRIE,
{ r: "Aclamação ao Evangelho", t: "Louvor e glória a Ti, Senhor", l: "Louvor e glória a Ti, Senhor, Cristo, Palavra de Deus! Cristo, Palavra de Deus! (2x)" },
{ r: "Canto das Ofertas", t: "Eis o tempo de conversão", l: "Eis o tempo de conversão. Eis o dia da salvação: ao Pai voltemos, juntos andemos. Eis o tempo de conversão!\n1. Os caminhos do Senhor são verdade, são amor: dirigi os passos meus; em vós espero, ó Senhor. Ele guia ao bom caminho quem errou e quer voltar: Ele é bom, fiel e justo, Ele busca e vem salvar!\n2. Viverei com o Senhor. Ele é o meu sustento. Eu confio, mesmo quando dor não mais aguento. Tem valor aos olhos Seus meu sofrer e meu morrer. Libertai o Vosso servo e fazei-o reviver!" },
{ r: "Oferendas", t: "Sê bendito, Senhor, para sempre", l: "1. Sê bendito, Senhor, para sempre, pelos frutos das nossas jornadas! Repartidos na mesa do Reino, anunciam a paz almejada!\n# Refrão\nSenhor da vida, Tu és a nossa salvação! Ao prepararmos a Tua mesa, em Ti buscamos ressurreição!\n2. Sê bendito, Senhor, para sempre, pelos mares, os rios e as fontes! Nos recordam a Tua justiça, que nos levam a um novo horizonte!\n3. Sê bendito, Senhor, para sempre, pelas bênçãos qual chuva torrente! Tu fecundas o chão desta vida, que abriga uma nova semente!" },
_FOLHA_SANTO,
_FOLHA_CORDEIRO,
{ r: "Comunhão", t: "Ó Pai, teu povo busca vida nova", l: "1. Ó Pai, teu povo busca vida nova, na direção da Páscoa de Jesus. Em nossa fronte, o sinal de cinzas, na caminhada vem ser força e luz! Provai e vede como Deus é bom, feliz de quem no seu amor confia! (Sl 34,9) Em Jesus Cristo se faz graça e dom, se faz Palavra e Pão na Eucaristia.\n2. A nossa Igreja, ó Pai, se faz caminho, na direção da Páscoa de Jesus. Vem nos ajudar a renascer das cinzas, na caminhada vem ser força e luz!\n3. Quando, na vida, andamos no deserto e a tentação vem nos tirar a paz, a fortaleza e a palavra certa em Ti buscamos, Deus de nossos pais.\n4. Peregrinamos entre luz e sombras, a cruz nos pesa, o mal nos desfigura, mas na oração e na Palavra achamos a Tua graça, que nos transfigura.\n5. Ó Deus, conheces nosso sofrimento, há muita dor, é grande a aflição. Transforma em festa nossa dor-lamento, acolhe os frutos bons da conversão.\n6. Quando o pecado nos consome e fere, e em Ti buscamos a paz do perdão, o nosso rio de aflição se perde no mar profundo do teu coração.\n7. Por que ficar em coisas já passadas? O teu amor liberta e nos renova. Traz alegria e paz, nos revigora." },
{ r: "Comunhão", t: "Eu vim para que todos tenham vida", l: "Eu vim para que todos tenham vida, que todos tenham vida plenamente.\n1. Reconstrói a tua vida em comunhão com teu Senhor; reconstrói a tua vida em comunhão com teu irmão: onde está o teu irmão, eu estou presente nele.\n2. “Eu passei fazendo o bem, eu curei todos os males.” Hoje és minha presença junto a todo sofredor: onde sofre o teu irmão, eu estou sofrendo nele.\n3. “Entreguei a minha vida pela salvação de todos.” Reconstrói, protege a vida de indefesos e inocentes: onde morre o teu irmão, eu estou morrendo nele.\n4. “Vim buscar e vim salvar o que estava já perdido.” Busca, salva e reconduze a quem perdeu toda a esperança: onde salvas teu irmão, tu me estás salvando nele." },
{ r: "Canto Final", t: "Ele veio morar entre nós", l: "1. No caminho da vida sofrida, há irmãos sem abrigo, sem chão. Na calçada, no bairro, na espera, brota o grito, o clamor do irmão. Mas o Verbo se fez moradia, no presépio da simplicidade, vem morar com o pobre sofrido, transformando a dor em bondade!\n# Refrão\nEle veio morar entre nós, Deus conosco em cada irmão! Por um lar de amor e justiça, nosso canto as nações ouvirão.\n2. Onde falta direito e cuidado, sobra medo, abandono e dor. Mas a fé, que se faz compromisso, ergue a voz com firmeza e ardor! Quando o amor for tijolo e telhado e a justiça a nossa missão, cada casa será testemunho do Evangelho de Cristo em ação!\n3. Se o profeta levanta sua voz, é o Cristo que clama também: dai morada ao pequeno e ao fraco, sede os braços que acolhem o bem! Nossa fé não se finda no altar: partilhar brota em nós comunhão, espalhando as sementes do amor, nossa fé faz de nós mais irmãos!" },
{ r: "Hino de São José", t: "Hino de São José", l: "José, caro patrono, atende o meu rogar. A ti eu me abandono, ó vem me confortar.\nPai cheio de clemência, anjo de Nazaré, dai-me tua assistência, ó grande São José!\nSou filha de Maria, desejo dar-te amor. Ó serve-me de guia, amável protetor.\nTeu forte patrocínio não me falte jamais; da morte e do extermínio, por ele obtenho a paz.\nConcede-me, eu te peço, o amor de meu Jesus. Bem sei que não mereço obter tão grande luz." }
]
};

/* Folhas completas acrescentadas a pedido do Georje: as folhas de canto que ele
   enviou (WhatsApp e e-mail) e a folha do Tempo Comum enviada pela Layanne,
   publicadas como folhas próprias, junto às dos domingos — inclusive os
   Cânticos do Mês da Bíblia (setembro). Com elas, os domingos do Advento que
   faltavam (1º, 2º e 3º) também ganharam folha, montada das letras já
   guardadas no aplicativo. */
Object.assign(FOLHAS_CANTO, {
 "1º Domingo do Advento": [
  {
   "r": "Canto de Entrada",
   "t": "Vem, Senhor Jesus (Ouve-se na terra um grito)",
   "l": "Ouve-se na terra um grito, do povo um grande clamor:\n“Senhor, abre os céus, que as nuvens chovam o Salvador!”\n1. É um só canto de amor e esperança, que a terra mãe, germinando, contém: a ti, Senhor, nós clamamos: vem, Senhor Jesus, vem!\n2. Mesmo se as guerras destroem a terra, pondo em perigo a paz e o bem, que a nossa voz não se canse: vem, Senhor Jesus, vem!\n3. Vem reunir hoje as tuas Igrejas, a tua prece rezamos, também, o nosso amor sempre espere: vem, Senhor Jesus, vem!"
  },
  {
   "r": "Canto de Entrada",
   "t": "Senhor, quem entrará",
   "l": "Canto de entrada inspirado no Salmo 23 (24)\nSenhor, quem entrará no santuário pra te louvar?\nSenhor, quem entrará no santuário pra te louvar?\nQuem tem as mãos limpas e o coração puro,\nquem não é vaidoso e sabe amar.\nQuem tem as mãos limpas e o coração puro,\nquem não é vaidoso e sabe amar.\nSenhor, eu quero entrar no santuário pra te louvar!\nSenhor, eu quero entrar no santuário pra te louvar!\nÓ dá-me as mãos limpas, e o coração puro,\narranca a vaidade, ensina-me a amar.\nÓ dá-me as mãos limpas, e o coração puro,\narranca a vaidade, ensina-me a amar.\nSenhor, já posso entrar no santuário pra te louvar.\nSenhor, já posso entrar no santuário pra te louvar.\nTeu sangue me lava, teu fogo me queima,\no Espírito Santo inunda meu ser.\nTeu sangue me lava, teu fogo me queima,\no Espírito Santo inunda meu ser."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes ao mundo para nos salvar (Kyrie eleison)",
   "l": "Senhor, que viestes ao mundo para nos salvar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)\nÓ Cristo, que continuais a nos visitar, tende piedade de nós.\nChriste, Christe, Christe eleison! (2x)\nSenhor, que vireis um dia para nos julgar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia",
   "l": "Aleluia, aleluia, aleluia, aleluia!"
  },
  {
   "r": "Ofertório",
   "t": "A nossa oferta apresentamos",
   "l": "A nossa oferta apresentamos no altar\ne te pedimos: vem, Senhor, nos libertar!\n1. A chuva molhou a terra, o homem plantou um grão, a planta deu flor e fruto, do trigo se fez o pão.\n2. O homem plantou videiras, cercou-as com seu carinho, da vinha brotou a uva, da uva se fez o vinho.\n3. Os frutos da nossa terra e as lutas dos filhos teus serão, pela tua graça, Pão vivo, que vem dos céus.\n4. Recebe, Pai, nossas vidas, unidas ao pão e ao vinho, e vem conduzir teu povo, guiando-o no teu caminho."
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo,\ntende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo,\ndai-nos a paz! Dai-nos a paz!\nDai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Comunhão",
   "t": "Vigiai, o Senhor vem",
   "l": "Um dia Jesus falou: \"Observai, tomai cuidado.\nPreparai-vos, pois não sabeis em que dia o Senhor virá:\nà tarde, à meia-noite, de madrugada, amanhecendo.\nO que vos digo, digo a todos: vigiai, ficai atentos!\"\n# Refrão\nAbre o coração e preparai vosso caminho com alegria,\nporque Jesus que vai chegar é o Messias.\nAbre o coração e preparai vosso caminho com alegria,\nporque Jesus que vai chegar é o Messias.\nUm dia o Senhor falou, pelo profeta Isaías:\n\"Eis que envio meu mensageiro, voz que no deserto grita:\npreparai e endireitai o caminho do Senhor.\"\nFoi assim que João Batista um batismo ele pregou.\nUm dia Deus enviou o seu anjo Gabriel,\nque saudou a Maria Virgem, Boa Nova anunciou:\n\"Alegra-te, ó Maria, o Senhor contigo está.\nDarás à luz e terás um Filho, que eternamente reinará.\""
  },
  {
   "r": "Canto Final",
   "t": "Salve, Rainha",
   "l": "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve!\nA vós bradamos, os degredados filhos de Eva.\nA vós suspiramos, gemendo e chorando neste vale de lágrimas.\nEia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.\nE depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.\nÓ clemente, ó piedosa, ó doce sempre Virgem Maria.\nRogai por nós, santa Mãe de Deus,\npara que sejamos dignos das promessas de Cristo. Amém."
  }
 ],
 "2º Domingo do Advento": [
  {
   "r": "Canto de Entrada",
   "t": "Preparai o caminho do Senhor",
   "l": "Ouço uma voz vindo da montanha,\nouço cada dia melhor.\nOuço uma voz vindo da montanha,\ne eis uma voz a clamar:\n# Refrão\nPreparai o caminho, preparai o caminho,\npreparai o caminho do Senhor!\nPreparai o caminho, preparai o caminho,\npreparai o caminho do Senhor!\nVejo um Rei sobre a montanha,\nvejo cada dia melhor.\nVejo um Rei sobre a montanha,\ne eis uma voz a clamar:\n(refrão)"
  },
  {
   "r": "Canto de Entrada",
   "t": "O Senhor vem salvar seu povo",
   "l": "1. Senhor, vem salvar teu povo das trevas da escravidão!\nSó tu és nossa esperança, és nossa libertação!\n# Refrão\nVem, Senhor, vem nos salvar, com teu povo vem caminhar!\nVem, Senhor, vem nos salvar, com teu povo vem caminhar!\n2. Contigo o deserto é fértil, a terra se abre em flor.\nDa rocha brota água viva, da treva nasce o esplendor.\n3. Tu marchas à nossa frente, és força, caminho e luz.\nVem logo salvar teu povo, não tardes, Senhor Jesus!"
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes ao mundo para nos salvar (Kyrie eleison)",
   "l": "Senhor, que viestes ao mundo para nos salvar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)\nÓ Cristo, que continuais a nos visitar, tende piedade de nós.\nChriste, Christe, Christe eleison! (2x)\nSenhor, que vireis um dia para nos julgar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia",
   "l": "Aleluia, aleluia, aleluia, aleluia!"
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo,\ntende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo,\ndai-nos a paz! Dai-nos a paz!\nDai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Canto Final",
   "t": "Ave Maria, Mãe de Deus",
   "l": "Ave Maria, cheia de graça, o Senhor é convosco.\nBendita sois vós entre as mulheres\ne bendito é o fruto do vosso ventre, Jesus.\nSanta Maria, Mãe de Deus,\nrogai por nós, pecadores,\nagora e na hora da nossa morte. Amém."
  }
 ],
 "3º Domingo do Advento (Gaudete)": [
  {
   "r": "Canto de Entrada",
   "t": "Alegrai-vos sempre no Senhor",
   "l": "Alegrai-vos sempre no Senhor!\nAlegrai-vos sempre no Senhor!\n1. Não vos inquieteis com nada.\nEm toda circunstância, orai ao Senhor.\nApresentai a Deus as vossas preocupações,\ncom orações, súplicas e louvor.\n2. E a paz do nosso Deus,\nmaior que a inteligência, haverá de guardar\nos vossos corações, os vossos pensamentos,\nem Jesus Cristo, nosso Senhor."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes ao mundo para nos salvar (Kyrie eleison)",
   "l": "Senhor, que viestes ao mundo para nos salvar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)\nÓ Cristo, que continuais a nos visitar, tende piedade de nós.\nChriste, Christe, Christe eleison! (2x)\nSenhor, que vireis um dia para nos julgar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia",
   "l": "Aleluia, aleluia, aleluia, aleluia!"
  },
  {
   "r": "Ofertório",
   "t": "Minha alma glorifica o Senhor",
   "l": "A minh'alma engrandece o Senhor,\nmeu coração muito se alegrou em Deus, meu Salvador, em Deus, meu Salvador!\nEle voltou seu olhar para a pequenez de sua servidora\ne todas as gerações me proclamarão feliz e ditosa!\nEle, que é todo poder, me fez grandes coisas, santo é seu nome!\nSua bondade se estende, de pais para filhos, sobre os que o temem!\nEle agiu com braço forte e os cheios de orgulho Ele dispersou!\nBotou abaixo os potentes; humildes, pequenos, Ele elevou!\nEle enricou os famintos e os ricos, sem nada, embora mandou!\nEle a seu povo acudiu, de sua promessa aos pais se lembrou!\nEle aliou-se a Abraão e a seus descendentes, sem fim, também!\nGlória ao Pai por seu Filho, no Espírito Santo, pra sempre. Amém!"
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo,\ntende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo,\ndai-nos a paz! Dai-nos a paz!\nDai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Canto Final",
   "t": "Salve, Rainha",
   "l": "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve!\nA vós bradamos, os degredados filhos de Eva.\nA vós suspiramos, gemendo e chorando neste vale de lágrimas.\nEia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei.\nE depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre.\nÓ clemente, ó piedosa, ó doce sempre Virgem Maria.\nRogai por nós, santa Mãe de Deus,\npara que sejamos dignos das promessas de Cristo. Amém."
  }
 ],
 "Natal 02": [
  {
   "r": "Canto de Entrada",
   "t": "Bate o sino (sino de Belém)",
   "l": "Bate o sino, pequenino, sino de Belém.\nJá nasceu Deus Menino para o nosso bem.\nPaz na terra pede o sino, alegre a cantar.\nAbençoe, Deus Menino, este nosso lar.\nHoje a noite é bela, juntos eu e ela,\nvamos à capela, felizes a rezar.\nAo soar o sino, sino pequenino,\nvai o Deus Menino nos abençoar.\nBate o sino, pequenino, sino de Belém.\nJá nasceu Deus Menino para o nosso bem.\nPaz na terra pede o sino, alegre a cantar.\nAbençoe, Deus Menino, este nosso lar.\nVamos, minha gente, vamos a Belém,\nvamos ver Maria e Jesus também.\nJá deu meia-noite, já chegou o Natal,\njá tocou o sino lá na Catedral.\nBate o sino, pequenino, sino de Belém.\nJá nasceu Deus Menino para o nosso bem.\nPaz na terra pede o sino, alegre a cantar.\nAbençoe, Deus Menino, este nosso lar."
  },
  {
   "r": "Ato Penitencial",
   "t": "Pelos pecados, erros passados",
   "l": "Pelos pecados, erros passados, por divisões na tua Igreja, ó Jesus.\nSenhor piedade! Senhor piedade! Senhor piedade! Piedade de nós! (2x)\nQuem não te aceita, quem te rejeita, pode não crer por ver cristãos que vivem mal.\nCristo piedade! Cristo piedade! Cristo piedade, piedade de nós! (2x)\nHoje se a vida é tão ferida, deve-se à culpa e à indiferença dos cristãos!\nSenhor piedade! Senhor piedade! Senhor piedade! Piedade de nós! (2x)"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória a Deus nos altos céus",
   "l": "Glória a Deus nos altos céus! Paz na terra aos seus amados. A vós louvam, Rei celeste, os que foram libertados!\nGlória a Deus lá nos céus e paz aos seus. Amém!\nDeus e Pai, nós vos louvamos, adoramos, bendizemos. Damos glória ao vosso nome, vossos dons agradecemos.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nSenhor nosso Jesus Cristo, Unigênito do Pai, vós, de Deus Cordeiro Santo, nossas culpas perdoai.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós, que estais junto do Pai, como nosso intercessor, acolhei nossos pedidos, atendei nosso clamor.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós somente sois o Santo, o Altíssimo, o Senhor, com o Espírito Divino, de Deus Pai no esplendor!\nGlória a Deus lá nos céus e paz aos seus. Amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Oferendas",
   "t": "A nossa oferta apresentamos",
   "l": "A nossa oferta apresentamos no altar\ne te pedimos: vem, Senhor, nos libertar!\n1. A chuva molhou a terra, o homem plantou um grão, a planta deu flor e fruto, do trigo se fez o pão.\n2. O homem plantou videiras, cercou-as com seu carinho, da vinha brotou a uva, da uva se fez o vinho.\n3. Os frutos da nossa terra e as lutas dos filhos teus serão, pela tua graça, Pão vivo, que vem dos céus.\n4. Recebe, Pai, nossas vidas, unidas ao pão e ao vinho, e vem conduzir teu povo, guiando-o no teu caminho."
  },
  {
   "r": "Comunhão",
   "t": "Noite feliz",
   "l": "Noite feliz, noite feliz!\nÓ Senhor, Deus de amor,\npobrezinho nasceu em Belém.\nEis na lapa Jesus, nosso bem!\nDorme em paz, ó Jesus!\nDorme em paz, ó Jesus!\nNoite feliz, noite feliz!\nÓ Jesus, Deus da luz,\nquão afável é o teu coração,\nque quiseste nascer nosso irmão\ne a nós todos salvar!\nE a nós todos salvar!\nNoite feliz, noite feliz!\nEis que no ar vem cantar\naos pastores os anjos do céu,\nanunciando a chegada de Deus,\nde Jesus, Salvador!\nDe Jesus, Salvador!"
  },
  {
   "r": "Canto Final",
   "t": "Este ano quero paz no meu coração",
   "l": "Este ano quero paz no meu coração. Quem quiser ter um amigo, que me dê a mão. O tempo passa e, com ele, caminhamos todos juntos, sem parar; nossos passos pelo chão vão ficar.\nMarcas do que se foi, sonhos que vamos ter, como todo dia nasce, novo em cada amanhecer.\nMarcas do que se foi, sonhos que vamos ter, como todo dia nasce, novo em cada amanhecer."
  }
 ],
 "Cânticos do Mês da Bíblia (setembro)": [
  {
   "r": "Canto de Entrada",
   "t": "Toda a Bíblia é comunicação",
   "l": "Toda a Bíblia é comunicação de um Deus amor, de um Deus irmão. É feliz quem crê na revelação, quem tem Deus no coração.\nJesus Cristo é a Palavra, pura imagem de Deus Pai. Ele é vida e verdade, a suprema caridade."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória a Deus nos altos céus",
   "l": "Glória a Deus nos altos céus! Paz na terra aos seus amados. A vós louvam, Rei celeste, os que foram libertados!\nGlória a Deus lá nos céus e paz aos seus. Amém!\nDeus e Pai, nós vos louvamos, adoramos, bendizemos. Damos glória ao vosso nome, vossos dons agradecemos.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nSenhor nosso Jesus Cristo, Unigênito do Pai, vós, de Deus Cordeiro Santo, nossas culpas perdoai.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós, que estais junto do Pai, como nosso intercessor, acolhei nossos pedidos, atendei nosso clamor.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós somente sois o Santo, o Altíssimo, o Senhor, com o Espírito Divino, de Deus Pai no esplendor!\nGlória a Deus lá nos céus e paz aos seus. Amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Oferendas",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor! Meu coração é para Ti, Senhor! Meu coração é para Ti, Senhor! Meu coração é para Ti.\nPorque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor.\n2. Pão e vinho são para Ti, Senhor…\n3. A minha vida é para Ti, Senhor…"
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo, dai-nos a paz! A vossa paz."
  },
  {
   "r": "Comunhão",
   "t": "Pescador de homens (Tu te abeiraste da praia)",
   "l": "Tu te abeiraste da praia, não buscaste nem sábios, nem ricos, somente queres que eu te siga.\nSenhor, Tu me olhaste nos olhos, a sorrir pronunciaste meu nome. Lá na praia, eu deixei o meu barco, junto a Ti buscarei outro mar.\nTu sabes bem que em meu barco eu não tenho espadas nem ouro, somente redes e o meu trabalho.\nSenhor, Tu me olhaste nos olhos, a sorrir pronunciaste meu nome. Lá na praia, eu deixei o meu barco, junto a Ti buscarei outro mar.\nTu, minhas mãos solicitas, meu cansaço que a outros descanse, amor que almeja seguir amando.\nSenhor, Tu me olhaste nos olhos, a sorrir pronunciaste meu nome. Lá na praia, eu deixei o meu barco, junto a Ti buscarei outro mar.\nTu, pescador de outros lagos, ânsia eterna de almas que esperam, bondoso amigo que assim me chamas.\nSenhor, Tu me olhaste nos olhos, a sorrir pronunciaste meu nome. Lá na praia, eu deixei o meu barco, junto a Ti buscarei outro mar."
  },
  {
   "r": "Canto Final",
   "t": "Imaculada, Maria de Deus",
   "l": "Imaculada, Maria de Deus, coração pobre acolhendo Jesus. Imaculada, Maria do povo, Mãe dos aflitos que estão junto à cruz.\nUm coração que era sim para a vida, um coração que era sim para o irmão, um coração que era sim para Deus: Reino de Deus renovando este chão.\nImaculada, Maria de Deus, coração pobre acolhendo Jesus. Imaculada, Maria do povo, Mãe dos aflitos que estão junto à cruz.\nOlhos abertos pra sede do povo, passo bem firme que o medo desterra, mãos estendidas que os tronos renegam: Reino de Deus que renova esta terra.\nImaculada, Maria de Deus, coração pobre acolhendo Jesus. Imaculada, Maria do povo, Mãe dos aflitos que estão junto à cruz.\nFaça-se, ó Pai, vossa plena vontade, que os nossos passos se tornem memória do amor fiel que Maria gerou: Reino de Deus atuando na história.\nImaculada, Maria de Deus, coração pobre acolhendo Jesus. Imaculada, Maria do povo, Mãe dos aflitos que estão junto à cruz."
  }
 ],
 "Celebração de Novena": [
  {
   "r": "Canto de Entrada",
   "t": "Todos reunidos na casa de Deus (Vamos celebrar)",
   "l": "Todos reunidos na casa de Deus, com cantos de alegria e grande louvor, vamos celebrar os feitos do Senhor e Sua bondade, que nunca tem fim. (2x)\n# Refrão\nVamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Vamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Ele está presente aqui.\nQuando estamos juntos, unidos a Ti, para elevar a nossa oração, um canto de alegria surge entre nós, em adoração ao Seu eterno amor. (2x)\n(refrão)"
  },
  {
   "r": "Ato Penitencial",
   "t": "Pelos pecados, erros passados",
   "l": "Pelos pecados, erros passados, por divisões na tua Igreja, ó Jesus.\nSenhor piedade! Senhor piedade! Senhor piedade! Piedade de nós! (2x)\nQuem não te aceita, quem te rejeita, pode não crer por ver cristãos que vivem mal.\nCristo piedade! Cristo piedade! Cristo piedade, piedade de nós! (2x)\nHoje se a vida é tão ferida, deve-se à culpa e à indiferença dos cristãos!\nSenhor piedade! Senhor piedade! Senhor piedade! Piedade de nós! (2x)"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória a Deus nos altos céus",
   "l": "Glória a Deus nos altos céus! Paz na terra aos seus amados. A vós louvam, Rei celeste, os que foram libertados!\nGlória a Deus lá nos céus e paz aos seus. Amém!\nDeus e Pai, nós vos louvamos, adoramos, bendizemos. Damos glória ao vosso nome, vossos dons agradecemos.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nSenhor nosso Jesus Cristo, Unigênito do Pai, vós, de Deus Cordeiro Santo, nossas culpas perdoai.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós, que estais junto do Pai, como nosso intercessor, acolhei nossos pedidos, atendei nosso clamor.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós somente sois o Santo, o Altíssimo, o Senhor, com o Espírito Divino, de Deus Pai no esplendor!\nGlória a Deus lá nos céus e paz aos seus. Amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Oferendas",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor, porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor.\nPão e vinho são pra ti / a minha vida é para ti / minha família é para ti / o meu trabalho é para ti."
  },
  {
   "r": "Comunhão",
   "t": "O que agrada a Deus",
   "l": "O que agrada a Deus, em minha pequena alma, é que eu ame minha pequenez e minha pobreza; é a esperança cega que tenho em sua misericórdia."
  },
  {
   "r": "Canto Final",
   "t": "Quero te dar a paz",
   "l": "Quero te dar a paz do meu Senhor, com muito amor! Quero te dar a paz do meu Senhor, com muito amor!\nNa flor vejo manifestar o poder da criação; nos teus lábios eu vejo estar o sorriso de um irmão. Toda vez que eu te abraço e aperto a sua mão, sinto forte o poder do amor dentro do seu coração.\nQuero te dar a paz do meu Senhor, com muito amor! Quero te dar a paz do meu Senhor, com muito amor!\nDeus é Pai e nos protege, Cristo é Filho e salvação, Santo Espírito consolador: na Trindade somos irmãos. Toda vez que te abraço e aperto a sua mão, sinto forte o poder do amor dentro do seu coração.\nQuero te dar a paz do meu Senhor, com muito amor! Quero te dar a paz do meu Senhor, com muito amor!"
  }
 ],
 "Novenário de São Francisco": [
  {
   "r": "Canto de Entrada",
   "t": "Oração de São Francisco (Senhor, fazei-me instrumento de vossa paz)",
   "l": "Senhor, fazei-me instrumento de vossa paz. Onde houver ódio, que eu leve o amor. Onde houver ofensa, que eu leve o perdão. Onde houver discórdia, que eu leve a união. Onde houver dúvida, que eu leve a fé. Onde houver erro, que eu leve a verdade. Onde houver desespero, que eu leve a esperança. Onde houver tristeza, que eu leve a alegria. Onde houver trevas, que eu leve a luz.\nÓ Mestre, fazei que eu procure mais consolar que ser consolado, compreender que ser compreendido, amar que ser amado. Pois é dando que se recebe, é perdoando que se é perdoado, e é morrendo que se vive para a vida eterna."
  },
  {
   "r": "Canto de Entrada",
   "t": "Já chegou a hora, tempo de alegria",
   "l": "Já chegou a hora, tempo de alegria, festa de Francisco nessa santa capelinha. (bis)\nRomeiros de Jesus Cristo, venham todos celebrar. Seguindo a São Francisco, vamos todos pro Araçá. (bis)\nAo redor do teu altar, vamos todos festejar. Nos passos de São Francisco, vamos todos te encontrar. (bis)"
  },
  {
   "r": "Ato Penitencial (missa)",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Ato Penitencial (novena)",
   "t": "Perdão, meu Jesus",
   "l": "Perdão, meu Jesus, perdão, Deus de amor, perdão, Deus clemente, perdoai, Senhor! Perdão, Deus clemente, perdoai, Senhor!\nEis-me aos vossos pés, grande pecador. Meus enormes crimes perdoai, Senhor. Perdão…\nJá os meus pecados lamento com dor, estou arrependido, perdoai, Senhor. Perdão…\nQuanto sofrestes, fui eu causador. Por estes tormentos, perdoai, Senhor. Perdão…"
  },
  {
   "r": "Hino de Louvor (missa)",
   "t": "Glória a Deus nas alturas",
   "l": "Glória a Deus nas alturas e paz na terra aos homens por Ele amados! (2x)\nSenhor Deus, Rei dos céus, Deus Pai todo-poderoso: nós vos louvamos, nós vos bendizemos, nós vos adoramos, nós vos glorificamos, nós vos damos graças por vossa imensa glória.\nSenhor Jesus Cristo, Filho Unigênito, Senhor Deus, Cordeiro de Deus, Filho de Deus Pai: vós que tirais o pecado do mundo, tende piedade de nós; vós que tirais o pecado do mundo, acolhei a nossa súplica; vós que estais à direita do Pai, tende piedade de nós.\nSó vós sois o Santo, só vós, o Senhor, só vós, o Altíssimo, Jesus Cristo, com o Espírito Santo, na glória de Deus Pai. Amém, amém, amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Ladainha de São Francisco",
   "t": "Ladainha de São Francisco",
   "l": "São Francisco, rogai por nós, intercedei a Deus por nós! (refrão)\nPregador do Evangelho – intercedei. Pelo povo abandonado – intercedei. Para sermos mensageiros da justiça e da esperança – intercedei.\nMestre sábio da verdade – intercedei. Pela Igreja peregrina – intercedei. Pelos lares em perigo – intercedei. Pelos jovens nordestinos – intercedei.\nVós, irmãos dos pequeninos – intercedei. Pelos pobres e doentes – intercedei. Pelos tristes e abatidos – intercedei. Pelos povos oprimidos – intercedei."
  },
  {
   "r": "Oferendas",
   "t": "Nas palmas de nossas mãos",
   "l": "Nas palmas de nossas mãos, trazemos a nossa oferta (2x), só para Te oferecer, Senhor (4x): o pão e o vinho, a nossa vida, nossa família, nosso trabalho."
  },
  {
   "r": "Oferendas",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nPão e vinho são pra Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nA minha vida é para Ti, Senhor. O meu trabalho é para Ti, Senhor. Minha casa é para Ti, Senhor."
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade! Cordeiro de Deus, que tirais o pecado do mundo, tende piedade! Cordeiro de Deus, que tirais o pecado do mundo, dai-nos a paz! Dai-nos a paz! Dai-nos a vossa paz! Dai-nos a paz!"
  },
  {
   "r": "Comunhão",
   "t": "Senhor, quando Te vejo no sacramento da Comunhão",
   "l": "Senhor, quando Te vejo no sacramento da Comunhão, sinto o céu se abrir e uma luz a me atingir, esfriando minha cabeça e esquentando meu coração. Senhor, graças e louvores sejam dadas a todo momento. Quero Te louvar na dor, na alegria e no sofrimento. E se, em meio à tribulação, eu me esquecer de Ti, ilumina minhas trevas com Tua luz.\nJesus, fonte de misericórdia que jorra do templo. Jesus, o Filho da Rainha. Jesus, rosto divino do homem. Jesus, rosto humano de Deus.\nChego muitas vezes em Tua casa, meu Senhor, triste, abatido, precisando de amor. Mas depois da Comunhão, Tua casa é meu coração, então sinto o céu dentro de mim. Não comungo porque mereço, isso eu sei, ó meu Senhor; comungo, pois preciso de Ti. Quando faltei à missa, eu fugia de mim e de Ti, mas agora eu voltei, por favor, aceita-me."
  },
  {
   "r": "Comunhão",
   "t": "Na comunhão, Jesus se dá no pão (O pão da vida és Tu, Jesus)",
   "l": "Na comunhão, Jesus se dá no pão, o Cordeiro imolado é refeição, nosso alimento de amor e salvação. Em torno deste altar somos irmãos.\nO pão da vida és Tu, Jesus, o pão do céu, o caminho, a verdade, via de amor, dom de Deus, nosso Redentor. (2x)\nToma e come, isto é o meu corpo, que do trigo se faz pão, é refeição. Na Eucaristia, o vinho se torna sangue, verdadeira bebida, nossa alegria."
  },
  {
   "r": "Hino a São Francisco",
   "t": "Salve, ó Francisco",
   "l": "Salve, ó Francisco, que do pé das fragas vens assinalado de sagradas chagas.\nCheio de amor, cheio de amor, as chagas trazes do Salvador.\nNaquelas alturas, ásperas ermidas, em ti santas chagas foram esculpidas.\nE ninguém sabia já dizer com veras se eras Francisco ou se Cristo eras.\nQuando tu oravas com tão grande ardor, quando tu choravas com tão grande dor.\nE com a presença do teu Redentor, todo monte viu-se com grande esplendor.\nO olhar potente do Senhor eterno encheu-te a alma de amor supremo.\nAs divinas chagas, de amor sinais, logo em ti formaram outras bem iguais.\nE que maravilha ser já transformado teu corpo e alma no Deus humanado.\nDe suas grandezas tu trazes o selo, semelhante a Cristo, és como modelo."
  },
  {
   "r": "Cânticos de Adoração",
   "t": "Podes reinar, Senhor Jesus",
   "l": "Senhor, eu sei que é Teu este lugar. Todos querem Te adorar, toma Tu a direção. Sim, ó vem, ó Santo Espírito, os espaços preencher. Reverência à Tua voz vamos fazer.\nPodes reinar, Senhor Jesus, ó sim! O Teu poder Teu povo sentirá. Que bom, Senhor, saber que estás presente aqui. Reina, Senhor, neste lugar!\nVisita cada irmão, ó meu Senhor, dá-lhe paz interior e razões pra Te louvar. Desfaz toda tristeza, incerteza, desamor, glorifica o Teu nome, ó meu Senhor.\nPodes reinar, Senhor Jesus, ó sim! O Teu poder Teu povo sentirá. Que bom, Senhor, saber que estás presente aqui. Reina, Senhor, neste lugar! Reina, Senhor, neste lugar!"
  },
  {
   "r": "Cânticos de Adoração",
   "t": "Bendito e louvado seja o Santíssimo Sacramento",
   "l": "Bendito e louvado seja, bendito e louvado seja o Santíssimo Sacramento!\nOs anjos, todos os anjos, louvem a Deus para sempre, amém!\nOs santos, todos os santos, louvem a Deus para sempre, amém!"
  },
  {
   "r": "Cânticos de Adoração",
   "t": "Jesus Cristo está realmente presente no altar",
   "l": "Jesus Cristo está realmente, de noite e de dia, presente no altar, esperando que cheguem as almas ansiosas, ferventes, para o visitar.\nJesus de Deus Pai, Jesus Redentor, Te adoramos na Eucaristia. Jesus de Maria, Jesus Rei do amor, Te adoramos na Eucaristia."
  },
  {
   "r": "Canto Extra",
   "t": "O que agrada a Deus",
   "l": "O que agrada a Deus, em minha pequena alma, é que eu ame minha pequenez e minha pobreza; é a esperança cega que tenho em sua misericórdia."
  },
  {
   "r": "Canto Extra",
   "t": "São Francisco milagroso",
   "l": "Que Santo milagroso, que Santo milagroso! São Francisco é de fato um Santo milagroso! (2x)\nMeu São Francisco, hoje eu vim rezar, falar contigo nesse dia de fé. E o meu coração se enche de alegria: é o dia mais bonito quando estou no Araçá.\nFelicidade é sentir a cura, com uma alma pura, um milagre receber. Felicidade é ver que essa multidão, cantando em oração, vem agradecer a você."
  }
 ],
 "Domingo da Páscoa — Ressurreição do Senhor": [
  {
   "r": "Canto de Entrada",
   "t": "Porque Ele vive",
   "l": "Deus enviou seu Filho amado para morrer no meu lugar. Na cruz pagou por meus pecados, mas o sepulcro vazio está, porque Ele vive.\nPorque Ele vive, eu posso crer no amanhã. Porque Ele vive, temor não há. Mas eu bem sei que o meu futuro está nas mãos do meu Jesus, que vivo está.\nUm dia eu vou cruzar os rios e verei, então, um céu de luz. E verei que lá, em plena glória, vitorioso, vive e reina o meu Jesus."
  },
  {
   "r": "Entrada do Círio",
   "t": "Deixa a luz do céu entrar",
   "l": "Tu anseias, eu bem sei, por salvação, tens desejo de banir a escuridão. Abre, pois, de par em par, teu coração e deixa a luz do céu entrar.\nDeixa a luz do céu entrar, deixa a luz do céu entrar. Abre bem as portas do teu coração e deixa a luz do céu entrar. (bis)\nCristo, a luz do céu, em ti quer habitar, para as trevas do pecado dissipar, teu caminho e coração iluminar, e deixa a luz do céu entrar."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória, glória, anjos nos céus",
   "l": "Glória, glória, anjos nos céus cantam todo o seu amor! E na terra, homens de paz: Deus merece o louvor!\nDeus e Pai, nós vos louvamos, adoramos, bendizemos. Damos glória ao vosso nome, nossos dons agradecemos.\n(Glória, glória…)\nSenhor nosso Jesus Cristo, Unigênito do Pai. Vós, de Deus Cordeiro Santo, nossas culpas perdoai.\n(Glória, glória…)\nVós que estais junto do Pai, como nosso intercessor, acolhei nossos pedidos, atendei nosso clamor!\n(Glória, glória…)\nVós somente sois o Santo, o Altíssimo, o Senhor, com o Espírito Divino, de Deus Pai no esplendor.\n(Glória, glória…)"
  },
  {
   "r": "Sequência Pascal",
   "t": "Cantai, cristãos, afinal (Vitimae Paschali)",
   "l": "Cantai, cristãos, afinal: salve, ó vítima pascal! Cordeiro inocente, o Cristo abriu-nos do Pai o aprisco.\nPor toda ovelha imolada, do mundo lava o pecado. Duelam forte e mais forte: é a vida que vence a morte.\nO Rei da vida, cativo, foi morto, mas reina vivo! Responde, pois, ó Maria: no caminho, o que havia?\nVi Cristo ressuscitado, o túmulo abandonado, os anjos da cor do sol, dobrado no chão o lençol.\nO Cristo, que leva aos céus, caminha à frente dos seus! Ressuscitou de verdade: ó Cristo Rei, piedade!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei! (3x)"
  },
  {
   "r": "Oferendas",
   "t": "Nas palmas de nossas mãos",
   "l": "Nas palmas de nossas mãos, trazemos a nossa vida. (2x)\nSó para te oferecer, Senhor, só para te oferecer.\nO pão e o vinho / a família / o Araçá."
  },
  {
   "r": "Comunhão",
   "t": "Prova de amor maior não há",
   "l": "Prova de amor maior não há que doar a vida pelo irmão! Prova de amor maior não há que doar a vida pelo irmão!\n1. Eis que eu vos dou o meu novo mandamento: amai-vos uns aos outros como eu vos tenho amado.\n2. Vós sereis os meus amigos se seguirdes meus preceitos: amai-vos uns aos outros como eu vos tenho amado.\n3. Como o Pai sempre me ama, assim também eu vos amei: amai-vos uns aos outros como eu vos tenho amado.\n4. E chegando a minha Páscoa, vos amei até o fim: amai-vos uns aos outros como eu vos tenho amado.\n5. Nisto todos saberão que vós sois os meus discípulos: amai-vos uns aos outros como eu vos tenho amado."
  },
  {
   "r": "Canto Final",
   "t": "Eis que faço novas todas as coisas",
   "l": "Eis que faço novas todas as coisas, que faço novas todas as coisas, que faço novas todas as coisas.\nÉ vida que brota da vida, é fruto que cresce do amor, é vida que vence a morte, é vida que vem do Senhor. (2x)\nEis que faço novas todas as coisas, que faço novas todas as coisas, que faço novas todas as coisas.\nDeixei o sepulcro vazio, a morte não me segurou. A pedra que então me prendia, no terceiro dia rolou. (2x)\nEis que faço novas todas as coisas, que faço novas todas as coisas, que faço novas todas as coisas.\nEu hoje lhe dou vida nova, renovo em ti o amor. Lhe dou uma nova esperança, tudo o que era velho passou. (2x)\nEis que faço novas todas as coisas, que faço novas todas as coisas, que faço novas todas as coisas."
  }
 ],
 "Cantos da Quaresma e da Quarta-feira de Cinzas": [
  {
   "r": "Canto de Entrada",
   "t": "Senhor, eis aqui o teu povo",
   "l": "Senhor, eis aqui o teu povo, que vem implorar teu perdão; é grande o nosso pecado, porém, é maior o teu coração.\n1. Sabendo que acolheste Zaqueu, o cobrador, e assim lhe devolveste tua paz e teu amor, também nos colocamos ao lado dos que vão buscar no teu altar a graça do perdão.\n2. Revendo em Madalena a nossa própria fé, chorando nossas penas diante dos teus pés, também nós desejamos o nosso amor te dar, porque só muito amor nos pode libertar.\n3. Motivos temos nós de sempre confiar, de erguer a nossa voz, de não desesperar, olhando aquele gesto que o bom ladrão salvou: não foi, também, por nós, teu sangue que jorrou?"
  },
  {
   "r": "Ato Penitencial (na Quarta-feira de Cinzas não há ato penitencial)",
   "t": "Eu confesso a Deus e a vós, irmãos",
   "l": "1. Eu confesso a Deus e a vós, irmãos, tantas vezes pequei, não fui fiel: pensamentos e palavras, atitudes e omissões, por minha culpa, tão grande culpa.\nSenhor piedade, Cristo piedade, tem piedade, ó Senhor! (bis)\n2. Peço à Virgem Maria, nossa Mãe, e a vós, meus irmãos, rogueis por mim a Deus Pai, que nos perdoa e nos sustenta em sua mão, por seu amor, tão grande amor."
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Louvor e glória a Ti, Senhor",
   "l": "Louvor e glória a Ti, Senhor, Cristo, Palavra de Deus! Cristo, Palavra de Deus!\nOxalá ouvísseis hoje a sua voz: não fecheis os corações como em Meriba!\n(Na liturgia, cada domingo tem uma antífona diferente, mas o refrão é sempre igual.)"
  },
  {
   "r": "Canto para a Distribuição das Cinzas",
   "t": "Pecador, agora é tempo",
   "l": "Pecador, agora é tempo de pesar e de temor: serve a Deus, despreza o mundo, já não sejas pecador! (2x)\nNeste tempo sacrossanto, o pecado faz horror: contemplando a cruz de Cristo, já não sejas pecador! (2x)\nVais pecando, vais pecando, vais de horror em mais horror: filho, acorda dessa morte, já não sejas pecador! (2x)\nPassam meses, passam anos, sem que busques teu Senhor: como um dia para o outro, assim morre o pecador! (2x)\nPecador arrependido, pobrezinho pecador, vem, abraça-te contrito com teu Pai, teu Criador! (2x)\nCompaixão, misericórdia vos pedimos, Redentor: pela Virgem, Mãe das Dores, perdoai-nos, Deus de amor! (2x)"
  },
  {
   "r": "Canto das Ofertas",
   "t": "Sê bendito, Senhor, para sempre",
   "l": "1. Sê bendito, Senhor, para sempre, pelos frutos das nossas jornadas! Repartidos na mesa do Reino, anunciam a paz almejada!\n# Refrão\nSenhor da vida, Tu és a nossa salvação! Ao prepararmos a Tua mesa, em Ti buscamos ressurreição!\n2. Sê bendito, Senhor, para sempre, pelos mares, os rios e as fontes! Nos recordam a Tua justiça, que nos levam a um novo horizonte!\n3. Sê bendito, Senhor, para sempre, pelas bênçãos qual chuva torrente! Tu fecundas o chão desta vida, que abriga uma nova semente!"
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo, Senhor Deus do universo! O céu e a terra proclamam a vossa glória! Hosana nas alturas, Hosana! (bis)\nBendito aquele que vem em nome do Senhor! (bis)"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade, tende piedade, tende piedade, piedade de nós! (bis)\nCordeiro de Deus, que tirais o pecado do mundo, dai-nos a paz, dai-nos a paz, dai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Comunhão",
   "t": "Eis o tempo de conversão",
   "l": "Eis o tempo de conversão. Eis o dia da salvação: ao Pai voltemos, juntos andemos. Eis o tempo de conversão!\n1. Os caminhos do Senhor são verdade, são amor: dirigi os passos meus; em vós espero, ó Senhor. Ele guia ao bom caminho quem errou e quer voltar: Ele é bom, fiel e justo, Ele busca e vem salvar!\n2. Viverei com o Senhor. Ele é o meu sustento. Eu confio, mesmo quando dor não mais aguento. Tem valor aos olhos Seus meu sofrer e meu morrer. Libertai o Vosso servo e fazei-o reviver!"
  },
  {
   "r": "Comunhão",
   "t": "Eu vim para que todos tenham vida",
   "l": "Eu vim para que todos tenham vida, que todos tenham vida plenamente.\n1. Reconstrói a tua vida em comunhão com teu Senhor; reconstrói a tua vida em comunhão com teu irmão: onde está o teu irmão, eu estou presente nele.\n2. “Eu passei fazendo o bem, eu curei todos os males.” Hoje és minha presença junto a todo sofredor: onde sofre o teu irmão, eu estou sofrendo nele.\n3. “Entreguei a minha vida pela salvação de todos.” Reconstrói, protege a vida de indefesos e inocentes: onde morre o teu irmão, eu estou morrendo nele.\n4. “Vim buscar e vim salvar o que estava já perdido.” Busca, salva e reconduze a quem perdeu toda a esperança: onde salvas teu irmão, tu me estás salvando nele."
  },
  {
   "r": "Pós-Comunhão",
   "t": "Alma de Cristo (Anima Christi)",
   "l": "Alma de Cristo, santificai-me.\nCorpo de Cristo, salvai-me.\nSangue de Cristo, inebriai-me.\nÁgua do lado de Cristo, lavai-me.\nPaixão de Cristo, confortai-me.\nÓ bom Jesus, ouvi-me.\nDentro das vossas chagas, escondei-me.\nNão permitais que eu me separe de vós.\nDo inimigo maligno, defendei-me.\nNa hora da minha morte, chamai-me\ne mandai-me ir para vós,\npara que, com os vossos santos, eu vos louve\npor todos os séculos dos séculos. Amém."
  },
  {
   "r": "Canto Final",
   "t": "Hino da Campanha da Fraternidade 2025",
   "l": "O Cristo-Deus se fez humano nesta terra e às criaturas deu valor e atenção. A vida plena, que no mundo já se espera, ganha sentido com a nossa redenção.\nAo entregar o Paraíso ao ser humano, Deus contemplou sua beleza e seus dons. Louvado seja nosso Pai, o Criador: Deus viu que tudo, tudo era muito bom!\nNo universo, tudo está interligado, nele vivemos e com todos somos um. Nesta Quaresma, à conversão somos chamados: cuidemos todos desta Casa, que é comum.\nAo entregar o Paraíso ao ser humano, Deus contemplou sua beleza e seus dons. Louvado seja nosso Pai, o Criador: Deus viu que tudo, tudo era muito bom!\nHá muito tempo, o louvor das criaturas já se ouvia em um canto universal. O seu autor, nova expressão ele inaugura: Fraternidade e Ecologia Integral."
  },
  {
   "r": "Canto Final",
   "t": "O povo de Deus no deserto andava",
   "l": "1. O povo de Deus no deserto andava, mas à sua frente Alguém caminhava. O povo de Deus era rico de nada, só tinha a esperança e o pó da estrada.\nTambém sou teu povo, Senhor, e estou nessa estrada: somente a Tua graça me basta e mais nada! (bis)\n2. O povo de Deus também vacilava, às vezes custava a crer no amor. O povo de Deus, chorando, rezava, pedia perdão e recomeçava.\nTambém sou teu povo, Senhor, e estou nessa estrada: perdoa se, às vezes, não creio em mais nada! (bis)\n3. O povo de Deus também teve fome e Tu lhe mandaste o pão lá do céu. O povo de Deus, cantando, deu graças, provou Teu amor, Teu amor que não passa.\nTambém sou teu povo, Senhor, e estou nessa estrada: Tu és alimento na longa jornada! (bis)"
  }
 ],
 "Tempo Comum — Julho, Mês do Dízimo": [
  {
   "r": "Canto de Entrada",
   "t": "Eis-me aqui, Senhor",
   "l": "Eis-me aqui, Senhor! Eis-me aqui, Senhor!\nPra fazer Tua vontade, pra viver no Teu amor.\nPra fazer Tua vontade, pra viver no Teu amor,\neis-me aqui, Senhor!\n1. O Senhor é o Pastor que me conduz,\npor caminho nunca visto me enviou.\nSou chamado a ser fermento, sal e luz\ne por isso respondi: aqui estou!\n2. Ele pôs em minha boca uma canção,\nme ungiu como profeta e trovador\nda história e da vida do meu povo\ne por isso respondi: aqui estou!"
  },
  {
   "r": "Canto de Entrada",
   "t": "Deixa a luz do céu entrar",
   "l": "Tu anseias, eu bem sei, por salvação, tens desejo de banir a escuridão. Abre, pois, de par em par, teu coração e deixa a luz do céu entrar.\nDeixa a luz do céu entrar, deixa a luz do céu entrar. Abre bem as portas do teu coração e deixa a luz do céu entrar. (bis)\nCristo, a luz do céu, em ti quer habitar, para as trevas do pecado dissipar, teu caminho e coração iluminar, e deixa a luz do céu entrar."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Ato Penitencial",
   "t": "Eu confesso a Deus e a vós, irmãos",
   "l": "1. Eu confesso a Deus e a vós, irmãos, tantas vezes pequei, não fui fiel: pensamentos e palavras, atitudes e omissões, por minha culpa, tão grande culpa.\nSenhor piedade, Cristo piedade, tem piedade, ó Senhor! (bis)\n2. Peço à Virgem Maria, nossa Mãe, e a vós, meus irmãos, rogueis por mim a Deus Pai, que nos perdoa e nos sustenta em sua mão, por seu amor, tão grande amor."
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória a Deus nas alturas",
   "l": "Glória a Deus nas alturas e paz na terra aos homens por Ele amados! (2x)\nSenhor Deus, Rei dos céus, Deus Pai todo-poderoso: nós vos louvamos, nós vos bendizemos, nós vos adoramos, nós vos glorificamos, nós vos damos graças por vossa imensa glória.\nSenhor Jesus Cristo, Filho Unigênito, Senhor Deus, Cordeiro de Deus, Filho de Deus Pai: vós que tirais o pecado do mundo, tende piedade de nós; vós que tirais o pecado do mundo, acolhei a nossa súplica; vós que estais à direita do Pai, tende piedade de nós.\nSó vós sois o Santo, só vós, o Senhor, só vós, o Altíssimo, Jesus Cristo, com o Espírito Santo, na glória de Deus Pai. Amém, amém, amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia",
   "l": "Aleluia, aleluia, aleluia, aleluia!"
  },
  {
   "r": "Ofertório",
   "t": "Bendito e louvado seja o Pai, nosso Criador",
   "l": "Bendito e louvado seja o Pai, nosso Criador. O pão que nós recebemos é prova do seu amor.\nO pão que nós recebemos é prova do seu amor, é o fruto de sua terra, do povo trabalhador.\nÉ o fruto de sua terra, do povo trabalhador: na missa é transformado no corpo do Salvador.\nBendito seja Deus, bendito seu amor! Bendito seja Deus, Pai onipotente, nosso Criador! (bis)\nBendito e louvado seja o Pai, nosso Criador. O vinho que nós recebemos é prova do seu amor.\nO vinho que nós recebemos é prova do seu amor, é o fruto de sua terra, do povo trabalhador.\nÉ o fruto de sua terra, do povo trabalhador: na missa é transformado no sangue do Salvador."
  },
  {
   "r": "Ofertório",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor! (3x) Meu coração é para Ti.\nPorque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (bis)\nPão e vinho são pra Ti, Senhor… O meu trabalho é para Ti, Senhor… Minha família é para Ti, Senhor…"
  },
  {
   "r": "Ofertório (Missa do Dízimo)",
   "t": "Tem que ser agora (Eu sou dizimista)",
   "l": "1. Tem que ser agora, já chegou a hora da condivisão. Deus é Pai da gente, fez-nos diferentes, mas nos quer irmãos.\nEu sou dizimista, eu sou, vou ser dizimista, vou. Vamos partilhar o que Deus nos dá, todo o nosso amor. (bis)\n2. Oh, que maravilha, festa da partilha, sem obrigação. Deus é Pai bondoso, é tão generoso, multiplica o pão.\nEu sou dizimista, eu sou, vou ser dizimista, vou. Vamos partilhar o que Deus nos dá, todo o nosso amor. (bis)\n3. Os irmãos carentes, pobres e doentes, se alegrarão, quando a nossa oferta for de mão aberta, for de coração.\nEu sou dizimista, eu sou, vou ser dizimista, vou. Vamos partilhar o que Deus nos dá, todo o nosso amor. (bis)"
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo! Senhor Deus do universo, o céu e a terra proclamam a vossa glória! Hosana nas alturas, Hosana! (2x)\nBendito aquele que vem em nome do Senhor! (2x)"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo, dai-nos a paz, dai-nos a paz, dai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Comunhão (de 7 a 21)",
   "t": "Vejam, eu andei pelas vilas",
   "l": "1. Vejam: eu andei pelas vilas, apontei as saídas, como o Pai me pediu. Portas, eu cheguei para abri-las, eu curei as feridas como nunca se viu.\nPor onde formos, também nós, que brilhe a tua luz. Fala, Senhor, na nossa voz, em nossa vida! Nosso caminho, então, conduz: queremos ser assim. Que o pão da vida nos revigore no nosso sim!\n2. Vejam: fiz de novo a leitura das raízes da vida, que meu Pai vê melhor. Luzes, acendi com brandura, para a ovelha perdida não medi meu suor.\n(refrão)\n3. Vejam: procurei bem aqueles que ninguém procurava e falei de meu Pai. Pobres, a esperança que é deles, eu não quis ser escravo de um poder que retrai.\n(refrão)\n4. Vejam: semeei consciência nos caminhos do povo, pois o Pai quer assim. Tramas, enfrentei prepotência dos que temem o novo, qual perigo sem fim.\n(refrão)\n5. Vejam: eu quebrei as algemas, levantei os caídos, do meu Pai fui as mãos. Laços, recusei os esquemas: eu não quero oprimidos, quero um povo de irmãos.\n(refrão)"
  },
  {
   "r": "Comunhão (de 21 a 27)",
   "t": "Ao recebermos, Senhor (Desamarrem as sandálias)",
   "l": "1. Ao recebermos, Senhor, Tua presença sagrada, pra confirmar Teu amor, faz de nós Tua morada. Surge um sincero louvor, brota a semente plantada. Faz-nos seguir Teu caminho, sempre trilhar Tua estrada.\nDesamarrem as sandálias e descansem: este chão é terra santa, irmãos meus! Venham, orem, comam, cantem, venham todos, e renovem a esperança no Senhor!\n2. O Filho de Deus com o Pai e o Espírito Santo, nesta Trindade um só ser, que pede a nós sermos santos. Dai-nos, Jesus, Teu poder de se doar sem medidas. Deixa que compreendamos que este é o sentido da vida.\n(refrão)\n3. Ao virmos Te receber, nós Te pedimos, ó Cristo: fazes vibrar nosso ser, indo ao encontro do Pai Santo. Sem descuidar dos irmãos, mil faces da Tua face, fazes que o coração sinta a força da caridade.\n(refrão)"
  },
  {
   "r": "Comunhão (de 28 a 31)",
   "t": "Dai-lhes vós mesmos de comer",
   "l": "1. Dai-lhes vós mesmos de comer a quem tem fome, a quem tem sede dai vós mesmos de beber. Não me agrada quem somente diz meu nome e não ajuda seu irmão a sobreviver.\nEu sou o pão que dá a vida, meu sangue é a bebida que vai te saciar. Eu sou também o irmão pobre, que teu amor descobre no sim que vais me dar.\n2. Dai-lhes vós mesmos de comer o pão da vida e, pra beber, dai o sangue, a doação. A sede, a fome deixam a gente comovida, não pode o povo conviver na privação.\n(refrão)\n3. Dai-lhes vós mesmos de comer a quem precisa de alimento, moradia e proteção. O desperdício e, de forma decisiva, o consumismo deixam muitos sem o pão.\n(refrão)\n4. Dai-lhes vós mesmos de comer a multidão que peregrina como ovelha sem pastor. Que nós possamos implorar de coração: o pão da vida dai-nos sempre, Deus de amor!\n(refrão)"
  },
  {
   "r": "Canto Final",
   "t": "Quero te dar a paz",
   "l": "Quero te dar a paz do meu Senhor, com muito amor! (bis)\nNa flor vejo manifestar o poder da criação; nos teus lábios eu vejo estar o sorriso de um irmão. Toda vez que eu te abraço e aperto a sua mão, sinto um forte poder do amor dentro do meu coração.\nDeus é Pai e nos protege, Cristo é Filho e salvação, Santo Espírito consolador: na Trindade somos irmãos. Toda vez que eu te abraço e aperto a sua mão, sinto um forte poder do amor dentro do meu coração."
  },
  {
   "r": "Canto Final",
   "t": "Paz, paz de Cristo",
   "l": "Paz, paz de Cristo! Paz, paz que vem do amor te desejo, irmão. Paz que é felicidade de ver em você Cristo, nosso irmão. (bis)\nSe algum dia na vida você de mim precisar, saiba que sou seu amigo, pode comigo contar.\nO mundo dá tantas voltas e a gente vai se encontrar. Quero, nas voltas da vida, a sua mão apertar."
  },
  {
   "r": "Canto Final",
   "t": "Tomado pela mão",
   "l": "Tomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nSe Jesus me diz: “Amigo, deixa tudo e vem comigo, onde tudo é mais formoso e mais feliz”. Se Jesus me diz: “Amigo, deixa tudo e vem comigo”, eu minha mão porei na sua e irei com Ele.\nTomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nEu te levarei, amigo, a um lugar comigo, onde o sol e as estrelas brilham mais. Eu te levarei, amigo, a um lugar comigo, onde tudo é mais formoso e mais feliz."
  }
 ],
 "Nossa Senhora Aparecida": [
  {
   "r": "Canto de Entrada",
   "t": "Maria de Nazaré",
   "l": "Maria de Nazaré, Maria me cativou, fez mais forte a minha fé e por filho me adotou. Às vezes eu paro e fico a pensar, e sem perceber me vejo a rezar, e meu coração se põe a cantar pra Virgem de Nazaré. Menina que Deus amou e escolheu pra mãe de Jesus, o Filho de Deus. Maria que o povo inteiro elegeu Senhora e Mãe do Céu.\nAve Maria, ave Maria, ave Maria, Mãe de Jesus!\nMaria que eu quero bem, Maria do puro amor. Igual a você, ninguém, mãe pura do meu Senhor. Em cada mulher que a terra criou, um traço de Deus Maria deixou. Um sonho de mãe Maria plantou pro mundo encontrar a paz. Maria que fez o Cristo falar, Maria que fez Jesus caminhar, Maria que só viveu pra seu Deus, Maria do povo meu."
  },
  {
   "r": "Ato Penitencial",
   "t": "Pelos pecados, erros passados",
   "l": "Pelos pecados, erros passados, por divisões na tua Igreja, ó Jesus.\nSenhor piedade! Senhor piedade! Senhor piedade! Piedade de nós! (2x)\nQuem não te aceita, quem te rejeita, pode não crer por ver cristãos que vivem mal.\nCristo piedade! Cristo piedade! Cristo piedade, piedade de nós! (2x)\nHoje se a vida é tão ferida, deve-se à culpa e à indiferença dos cristãos!\nSenhor piedade! Senhor piedade! Senhor piedade! Piedade de nós! (2x)"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória a Deus nos altos céus",
   "l": "Glória a Deus nos altos céus! Paz na terra aos seus amados. A vós louvam, Rei celeste, os que foram libertados!\nGlória a Deus lá nos céus e paz aos seus. Amém!\nDeus e Pai, nós vos louvamos, adoramos, bendizemos. Damos glória ao vosso nome, vossos dons agradecemos.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nSenhor nosso Jesus Cristo, Unigênito do Pai, vós, de Deus Cordeiro Santo, nossas culpas perdoai.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós, que estais junto do Pai, como nosso intercessor, acolhei nossos pedidos, atendei nosso clamor.\nGlória a Deus lá nos céus e paz aos seus. Amém!\nVós somente sois o Santo, o Altíssimo, o Senhor, com o Espírito Divino, de Deus Pai no esplendor!\nGlória a Deus lá nos céus e paz aos seus. Amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Ladainha de Nossa Senhora",
   "t": "Ladainha de Nossa Senhora",
   "l": "Ave, cheia de graça, ave, cheia de amor! Salve, ó Mãe de Jesus, a ti nosso canto e nosso louvor! (bis)\n1. Mãe do Criador, rogai. Mãe do Salvador, rogai. Do Libertador, rogai por nós. Mãe dos oprimidos, rogai. Mãe dos perseguidos, rogai. Dos desvalidos, rogai por nós.\n2. Mãe do boia-fria, rogai. Causa da alegria, rogai. Mãe das mães, Maria, rogai por nós. Mãe dos humilhados, rogai. Dos martirizados, rogai. Marginalizados, rogai por nós.\n3. Mãe dos despejados, rogai. Dos abandonados, rogai. Dos desempregados, rogai por nós. Mãe dos pecadores, rogai. Dos agricultores, rogai. Santos e Doutores, rogai por nós.\n4. Mãe do Céu clemente, rogai. Mãe dos doentes, rogai. Do menor carente, rogai por nós. Mãe dos operários, rogai. Dos presidiários, rogai. Dos sem-salários, rogai por nós."
  },
  {
   "r": "Oferendas",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor, porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor.\nPão e vinho são pra ti / a minha vida é para ti / minha família é para ti / o meu trabalho é para ti."
  },
  {
   "r": "Comunhão",
   "t": "O que agrada a Deus",
   "l": "O que agrada a Deus, em minha pequena alma, é que eu ame minha pequenez e minha pobreza; é a esperança cega que tenho em sua misericórdia."
  },
  {
   "r": "Canto Final (Hino)",
   "t": "Viva a Mãe de Deus e nossa (Hino a Nossa Senhora Aparecida)",
   "l": "Viva a Mãe de Deus e nossa, sem pecado concebida! Viva a Virgem Imaculada, a Senhora Aparecida!\n1. Aqui estão vossos devotos, cheios de fé incendida, de conforto e de esperança, ó Senhora Aparecida!\n2. Virgem santa, virgem bela, mãe amável, mãe querida, amparai-nos, socorrei-nos, ó Senhora Aparecida!\n3. Protegei a santa Igreja, ó mãe terna e compadecida, protegei a nossa pátria, ó Senhora Aparecida!\n4. Amparai a todo o clero e sua terrena lida, para o bem dos pecadores, ó Senhora Aparecida!\n5. Velai por nossas famílias, pela infância desvalida, pelo povo brasileiro, ó Senhora Aparecida!"
  },
  {
   "r": "Canto Final",
   "t": "Tomado pela mão",
   "l": "Tomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nSe Jesus me diz: “Amigo, deixa tudo e vem comigo, onde tudo é mais formoso e mais feliz”. Se Jesus me diz: “Amigo, deixa tudo e vem comigo”, eu minha mão porei na sua e irei com Ele.\nTomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nEu te levarei, amigo, a um lugar comigo, onde o sol e as estrelas brilham mais. Eu te levarei, amigo, a um lugar comigo, onde tudo é mais formoso e mais feliz."
  }
 ],
 "Cânticos de Maria": [
  {
   "r": "Canto de Entrada",
   "t": "Maria de Nazaré",
   "l": "Maria de Nazaré, Maria me cativou, fez mais forte a minha fé e por filho me adotou. Às vezes eu paro e fico a pensar, e sem perceber me vejo a rezar, e meu coração se põe a cantar pra Virgem de Nazaré. Menina que Deus amou e escolheu pra mãe de Jesus, o Filho de Deus. Maria que o povo inteiro elegeu Senhora e Mãe do Céu.\nAve Maria, ave Maria, ave Maria, Mãe de Jesus!\nMaria que eu quero bem, Maria do puro amor. Igual a você, ninguém, mãe pura do meu Senhor. Em cada mulher que a terra criou, um traço de Deus Maria deixou. Um sonho de mãe Maria plantou pro mundo encontrar a paz. Maria que fez o Cristo falar, Maria que fez Jesus caminhar, Maria que só viveu pra seu Deus, Maria do povo meu."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória, glória, anjos do céu",
   "l": "Glória, glória, anjos nos céus cantam todo o seu amor! E na terra, homens de paz: Deus merece o louvor!\nDeus e Pai, nós vos louvamos, adoramos, bendizemos. Damos glória ao vosso nome, nossos dons agradecemos.\n(Glória, glória…)\nSenhor nosso Jesus Cristo, Unigênito do Pai. Vós, de Deus Cordeiro Santo, nossas culpas perdoai.\n(Glória, glória…)\nVós que estais junto do Pai, como nosso intercessor, acolhei nossos pedidos, atendei nosso clamor!\n(Glória, glória…)\nVós somente sois o Santo, o Altíssimo, o Senhor, com o Espírito Divino, de Deus Pai no esplendor.\n(Glória, glória…)"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia",
   "l": "Aleluia, aleluia, aleluia, aleluia!"
  },
  {
   "r": "Ladainha de Nossa Senhora",
   "t": "Ladainha de Nossa Senhora",
   "l": "Ave, cheia de graça, ave, cheia de amor! Salve, ó Mãe de Jesus, a ti nosso canto e nosso louvor! (bis)\n1. Mãe do Criador, rogai. Mãe do Salvador, rogai. Do Libertador, rogai por nós. Mãe dos oprimidos, rogai. Mãe dos perseguidos, rogai. Dos desvalidos, rogai por nós.\n2. Mãe do boia-fria, rogai. Causa da alegria, rogai. Mãe das mães, Maria, rogai por nós. Mãe dos humilhados, rogai. Dos martirizados, rogai. Marginalizados, rogai por nós.\n3. Mãe dos despejados, rogai. Dos abandonados, rogai. Dos desempregados, rogai por nós. Mãe dos pecadores, rogai. Dos agricultores, rogai. Santos e Doutores, rogai por nós.\n4. Mãe do Céu clemente, rogai. Mãe dos doentes, rogai. Do menor carente, rogai por nós. Mãe dos operários, rogai. Dos presidiários, rogai. Dos sem-salários, rogai por nós."
  },
  {
   "r": "Ofertório (para novena)",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor! (3x) Meu coração é para Ti.\nPorque Tu me deste a vida, porque Tu me deste o existir, porque me deste carinho, me deste amor. (bis)\nPão e vinho / o meu trabalho / minha família."
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo,\ntende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo,\ndai-nos a paz! Dai-nos a paz!\nDai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Comunhão",
   "t": "Povo de Deus, foi assim",
   "l": "Povo de Deus, foi assim: Deus cumpriu a palavra que diz: “Uma virgem irá conceber”. E a visita de Deus me fez mãe.\nMãe do Senhor, nossa mãe, nós queremos contigo aprender a humildade, a confiança total, e escutar o teu Filho que diz:\nSenta comigo à minha mesa, nutre a esperança, reúne os irmãos! Planta meu reino, transforma a terra. Mas que coragem tens, minha mão!\nPovo de Deus, foi assim: nem monte, montanha ou distância qualquer me impediu de servir e sorrir. Visitei com meu Deus, fui irmã.\nMãe do Senhor, nossa mãe, nós queremos contigo aprender desapego, bondade, teu sim, e acolher o teu Filho que diz:\n(refrão)\nPovo de Deus, foi assim: meu menino cresceu e entendeu que a vontade do Pai conta mais, e a visita foi Deus quem nos fez.\nMãe do Senhor, nossa mãe, nós queremos contigo aprender a justiça, a vontade do Pai, entender o teu Filho que diz:\n(refrão)\nPovo de Deus, foi assim: da verdade jamais se afastou, veio a morte e ficou nosso pão, visitou-nos e espera por nós!\nMãe do Senhor, nossa mãe, nós queremos contigo aprender a verdade, a firmeza, o perdão, e seguir o teu Filho que diz:\n(refrão)"
  }
 ],
 "Missa de Ação de Graças": [
  {
   "r": "Canto de Entrada",
   "t": "Um dia escutei Teu chamado",
   "l": "Um dia escutei Teu chamado, divino recado batendo no coração. Deixei deste mundo as promessas e fui bem depressa no rumo da Tua mão.\nTu és a razão da jornada, Tu és minha estrada, meu guia, meu fim. No grito que vem do Teu povo, Te escuto de novo chamando por mim.\nOs anos passaram ligeiro, me fiz um obreiro do reino de paz e amor. Nos mares do mundo navego e às redes me entrego, tornei-me Teu pescador."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória, glória, anjos do céu",
   "l": "Glória, glória, anjos nos céus cantam todo o seu amor! E na terra, homens de paz: Deus merece o louvor!\nDeus e Pai, nós vos louvamos, adoramos, bendizemos. Damos glória ao vosso nome, nossos dons agradecemos.\n(Glória, glória…)\nSenhor nosso Jesus Cristo, Unigênito do Pai. Vós, de Deus Cordeiro Santo, nossas culpas perdoai.\n(Glória, glória…)\nVós que estais junto do Pai, como nosso intercessor, acolhei nossos pedidos, atendei nosso clamor!\n(Glória, glória…)\nVós somente sois o Santo, o Altíssimo, o Senhor, com o Espírito Divino, de Deus Pai no esplendor.\n(Glória, glória…)"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Oferendas",
   "t": "Um coração para amar",
   "l": "Um coração para amar, pra perdoar e sentir, para chorar e sorrir, ao me criar Tu me destes. Um coração pra sonhar, inquieto e sempre a bater, ansioso por entender as coisas que Tu disseste.\nEis o que eu venho Te dar, eis o que eu ponho no altar. Toma, Senhor, que ele é Teu: meu coração não é meu.\nQuero que o meu coração seja tão cheio de paz, que não se sinta capaz de sentir ódio ou rancor. Quero que a minha oração possa me amadurecer, leve-me a compreender as consequências do amor.\n(refrão)"
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo, tende piedade! (2x)\nCordeiro de Deus, que tirais o pecado do mundo, dai-nos a paz! Dai-nos a paz! Dai-nos a vossa paz! Dai-nos a paz!"
  },
  {
   "r": "Comunhão",
   "t": "Pescador de homens (Tu te abeiraste da praia)",
   "l": "Tu te abeiraste da praia, não buscaste nem sábios, nem ricos, somente queres que eu te siga. Senhor, Tu me olhaste nos olhos, a sorrir pronunciaste meu nome. Lá na praia, eu deixei o meu barco, junto a Ti buscarei outro mar.\nTu sabes bem que em meu barco eu não tenho espadas nem ouro, somente redes e o meu trabalho.\nTu, minhas mãos solicitas, meu cansaço que a outros descanse, amor que almeja seguir amando.\nTu, pescador de outros lagos, ânsia eterna de almas que esperam, bondoso amigo que assim me chamas."
  },
  {
   "r": "Homenagem",
   "t": "Te amarei, Senhor",
   "l": "Me chamaste para caminhar na vida contigo. Decidi, para sempre, seguir-Te, não voltar atrás. Me puseste uma brasa no peito e uma flecha na alma: é difícil, agora, viver sem lembrar-me de Ti.\nTe amarei, Senhor, te amarei, Senhor! Eu só encontro a paz e a alegria bem perto de Ti.\nEu pensei muitas vezes calar e não dar nem resposta. Eu pensei na fuga, esconder-me, ir longe de Ti. Mas Tua força venceu e, ao final, eu fiquei seduzido: é difícil, agora, viver sem saudades de Ti.\n(refrão)\nÓ Jesus, não me deixes jamais caminhar solitário, pois conheces a minha fraqueza e o meu coração. Vem, ensina-me a viver a vida na Tua presença, no amor dos irmãos, na alegria, na paz, na união.\n(refrão)"
  },
  {
   "r": "Canto Final",
   "t": "É missão de todos nós",
   "l": "O Deus que me criou, me quis, me consagrou para anunciar o Seu amor. O Deus que me criou, me quis, me consagrou para anunciar o Seu amor.\nEu sou como a chuva em terra seca, eu sou como a chuva em terra seca, pra saciar, fazer brotar. Eu vivo pra amar e pra servir. Pra saciar, fazer brotar, eu vivo pra amar e pra servir.\nÉ missão de todos nós: Deus chama, eu quero ouvir a Sua voz. É missão de todos nós: Deus chama, eu quero ouvir a Sua voz.\nO Deus que me criou, me quis, me consagrou para anunciar o Seu amor. Eu sou como a flor por sobre o muro, eu sou como a flor por sobre o muro. Eu tenho mel, sabor do céu. Eu vivo pra amar e pra servir. Eu tenho mel, sabor do céu, eu vivo pra amar e pra servir.\nÉ missão de todos nós: Deus chama, eu quero ouvir a Sua voz. É missão de todos nós: Deus chama, eu quero ouvir a Sua voz."
  },
  {
   "r": "Canto Final",
   "t": "Maria de Nazaré",
   "l": "Maria de Nazaré, Maria me cativou, fez mais forte a minha fé e por filho me adotou. Às vezes eu paro e fico a pensar, e sem perceber me vejo a rezar, e meu coração se põe a cantar pra Virgem de Nazaré. Menina que Deus amou e escolheu pra mãe de Jesus, o Filho de Deus. Maria que o povo inteiro elegeu Senhora e Mãe do Céu.\nAve Maria, ave Maria, ave Maria, Mãe de Jesus!\nMaria que eu quero bem, Maria do puro amor. Igual a você, ninguém, mãe pura do meu Senhor. Em cada mulher que a terra criou, um traço de Deus Maria deixou. Um sonho de mãe Maria plantou pro mundo encontrar a paz. Maria que fez o Cristo falar, Maria que fez Jesus caminhar, Maria que só viveu pra seu Deus, Maria do povo meu."
  }
 ],
 "Tempo Comum 02": [
  {
   "r": "Canto de Entrada",
   "t": "Todos reunidos na casa de Deus (Vamos celebrar)",
   "l": "Todos reunidos na casa de Deus, com cantos de alegria e grande louvor, vamos celebrar os feitos do Senhor e Sua bondade, que nunca tem fim. (2x)\n# Refrão\nVamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Vamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Ele está presente aqui.\nQuando estamos juntos, unidos a Ti, para elevar a nossa oração, um canto de alegria surge entre nós, em adoração ao Seu eterno amor. (2x)\n(refrão)"
  },
  {
   "r": "Canto de Entrada",
   "t": "Eis-me aqui, Senhor",
   "l": "Eis-me aqui, Senhor! Eis-me aqui, Senhor!\nPra fazer Tua vontade, pra viver no Teu amor.\nPra fazer Tua vontade, pra viver no Teu amor,\neis-me aqui, Senhor!\n1. O Senhor é o Pastor que me conduz,\npor caminho nunca visto me enviou.\nSou chamado a ser fermento, sal e luz\ne por isso respondi: aqui estou!\n2. Ele pôs em minha boca uma canção,\nme ungiu como profeta e trovador\nda história e da vida do meu povo\ne por isso respondi: aqui estou!"
  },
  {
   "r": "Canto de Entrada",
   "t": "Jesus, nosso grande amigo (Com muita alegria aqui viemos)",
   "l": "Com muita alegria aqui viemos, pois esta é a ceia do Senhor.\nJesus é o nosso grande amigo, sentimos por Ele muito amor. Jesus, Jesus amigo! Amigo do coração! Tu és a nossa vida, nossa força e proteção.\nJesus vive sempre bem pertinho, juntinho ao nosso coração. Com Ele vivemos tão felizes e nunca sentimos solidão.\nJesus é o nosso grande amigo, sentimos por Ele muito amor. Jesus, Jesus amigo! Amigo do coração! Tu és a nossa vida, nossa força e proteção.\nJesus gosta muito das crianças, mostrou que elas têm o seu lugar. Jesus fica sempre aqui conosco, na vida queremos sempre amar."
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes ao mundo para nos salvar (Kyrie eleison)",
   "l": "Senhor, que viestes ao mundo para nos salvar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)\nÓ Cristo, que continuais a nos visitar, tende piedade de nós.\nChriste, Christe, Christe eleison! (2x)\nSenhor, que vireis um dia para nos julgar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória a Deus nas alturas",
   "l": "Glória a Deus nas alturas e paz na terra aos homens por Ele amados! (2x)\nSenhor Deus, Rei dos céus, Deus Pai todo-poderoso: nós vos louvamos, nós vos bendizemos, nós vos adoramos, nós vos glorificamos, nós vos damos graças por vossa imensa glória.\nSenhor Jesus Cristo, Filho Unigênito, Senhor Deus, Cordeiro de Deus, Filho de Deus Pai: vós que tirais o pecado do mundo, tende piedade de nós; vós que tirais o pecado do mundo, acolhei a nossa súplica; vós que estais à direita do Pai, tende piedade de nós.\nSó vós sois o Santo, só vós, o Senhor, só vós, o Altíssimo, Jesus Cristo, com o Espírito Santo, na glória de Deus Pai. Amém, amém, amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "O evangelho é a palavra de Jesus",
   "l": "Aleluia, aleluia, aleluia! Aleluia, aleluia, aleluia!\nO evangelho é a palavra de Jesus, o evangelho nós devemos anunciar. O evangelho é nossa vida, é a luz, o evangelho nos ensina a amar.\nAleluia, aleluia, aleluia! Aleluia, aleluia, aleluia!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Oferendas",
   "t": "Nas palmas de nossas mãos",
   "l": "Nas palmas de nossas mãos, trazemos a nossa oferta (2x), só para Te oferecer, Senhor (4x): o pão e o vinho, a nossa vida, nossa família, nosso trabalho."
  },
  {
   "r": "Oferendas",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nPão e vinho são pra Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nA minha vida é para Ti, Senhor. O meu trabalho é para Ti, Senhor. Minha casa é para Ti, Senhor."
  },
  {
   "r": "Oferendas",
   "t": "Quero ofertar ao Senhor minha vida",
   "l": "Quero ofertar ao Senhor minha vida, quero ofertar meu trabalho e suor; o meu amor, o meu ser, minha lida, a alegria, a tristeza, o canto: louvar e bendizer o teu nome santo.\n# Refrão\nQuero doar o meu coração, me colocar a serviço do irmão. Quero sair pelo mundo, Senhor, para levar tua mensagem de amor.\nQue a jornada é difícil, eu bem sei, mas com tua ajuda, Senhor, vencerei. Vou segurar, ó Senhor, tua mão, com tua graça cumprir a missão: levar esperança, amor e perdão.\n(refrão)\nO teu Espírito então me dirá quais as palavras que devo dizer; como, aonde, pra quem vou pregar, a tua mensagem de amor anunciar: nas ruas, aos pobres e ricos, a todos clamar."
  },
  {
   "r": "Oferendas",
   "t": "Vinho e pão levamos ao altar",
   "l": "Vinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO pão que dá sustento e força para viver, depois de consagrado será vida em nosso ser.\nVinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO fruto da videira, com todo seu sabor, tornou-se em bebida, será sangue do Senhor!\nVinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO vinho e o pão tudo vão apresentar: a nossa vida inteira colocamos neste altar."
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo,\ntende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo,\ndai-nos a paz! Dai-nos a paz!\nDai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Comunhão",
   "t": "Vem e eu mostrarei",
   "l": "Vem, e eu mostrarei que o meu caminho te leva ao Pai. Guiarei os passos teus e junto a ti hei de seguir.\nSim, eu irei e saberei como chegar ao fim, de onde vim, aonde vou; por onde irás, irei também.\nVem, eu te direi o que ainda estás a procurar. A verdade é como o sol e invadirá teu coração.\nSim, eu irei e aprenderei minha razão de ser. Eu creio em Ti, que crês em mim, e à Tua luz verei a luz.\nVem, e eu te farei da minha vida participar. Viverás em mim aqui: viver em mim é o bem maior.\nSim, eu irei e viverei a vida inteira assim. Eternidade é, na verdade, o amor vivendo sempre em nós.\nVem, que a terra espera quem possa e queira realizar, com amor, a construção de um mundo novo, muito melhor!\nSim, eu irei e levarei Teu nome aos meus irmãos. Iremos nós, e o Teu amor vai construir, enfim, a paz."
  },
  {
   "r": "Comunhão",
   "t": "Pão vivo do céu",
   "l": "# Refrão\nPão vivo do céu! Pão rico de amor! Jesus, nosso Salvador! Jesus na Eucaristia é vida e comunhão, dá forças no dia a dia, é vida no coração!\nPão forte da paz! Pão da união! Transforma meu coração!\n(refrão)\nPão feito de dor, trabalho e suor: Jesus nele é o bem maior!\n(refrão)\nPão feito de fé, amor e oração: sinal de renovação!\n(refrão)\nPão da construção, que nos faz crescer: com ele não vou morrer!\n(refrão)\nPão vivo do céu, da libertação, do mundo a salvação!"
  },
  {
   "r": "Canto Final",
   "t": "Tomado pela mão",
   "l": "Tomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nSe Jesus me diz: “Amigo, deixa tudo e vem comigo, onde tudo é mais formoso e mais feliz”. Se Jesus me diz: “Amigo, deixa tudo e vem comigo”, eu minha mão porei na sua e irei com Ele.\nTomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nEu te levarei, amigo, a um lugar comigo, onde o sol e as estrelas brilham mais. Eu te levarei, amigo, a um lugar comigo, onde tudo é mais formoso e mais feliz."
  },
  {
   "r": "Canto Final",
   "t": "A missa já terminou",
   "l": "A missa já terminou, nós vamos voltar pra casa. Maria, nossa mãe querida, é quem nos conduz pela mão. Jesus, nosso irmãozinho, vai dentro do coração, pra iluminar nossa vida, pra ser nossa direção."
  },
  {
   "r": "Canto Final",
   "t": "Jesus é meu amigo",
   "l": "Jesus é meu amigo, Jesus está comigo e nunca vai me abandonar. (2x)\nSei que Ele me ama de verdade, sei que Ele me ama de verdade. Seu nome é Jesus, caminho, verdade e luz. Seu nome é Jesus, caminho, verdade e luz."
  }
 ],
 "Tempo Comum 03": [
  {
   "r": "Canto de Entrada",
   "t": "Todos reunidos na casa de Deus (Vamos celebrar)",
   "l": "Todos reunidos na casa de Deus, com cantos de alegria e grande louvor, vamos celebrar os feitos do Senhor e Sua bondade, que nunca tem fim. (2x)\n# Refrão\nVamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Vamos celebrar: Deus está aqui! Vamos celebrar: Deus está aqui no meio de nós! Ele está presente aqui.\nQuando estamos juntos, unidos a Ti, para elevar a nossa oração, um canto de alegria surge entre nós, em adoração ao Seu eterno amor. (2x)\n(refrão)"
  },
  {
   "r": "Canto de Entrada",
   "t": "Eis-me aqui, Senhor",
   "l": "Eis-me aqui, Senhor! Eis-me aqui, Senhor!\nPra fazer Tua vontade, pra viver no Teu amor.\nPra fazer Tua vontade, pra viver no Teu amor,\neis-me aqui, Senhor!\n1. O Senhor é o Pastor que me conduz,\npor caminho nunca visto me enviou.\nSou chamado a ser fermento, sal e luz\ne por isso respondi: aqui estou!\n2. Ele pôs em minha boca uma canção,\nme ungiu como profeta e trovador\nda história e da vida do meu povo\ne por isso respondi: aqui estou!"
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes salvar os corações arrependidos",
   "l": "Senhor, que viestes salvar os corações arrependidos: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nÓ Cristo, que viestes chamar os pecadores humilhados: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!\nSenhor, que intercedeis por nós, junto a Deus Pai que nos perdoa: piedade, piedade, piedade de nós! Piedade, piedade, piedade de nós!"
  },
  {
   "r": "Ato Penitencial",
   "t": "Senhor, que viestes ao mundo para nos salvar (Kyrie eleison)",
   "l": "Senhor, que viestes ao mundo para nos salvar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)\nÓ Cristo, que continuais a nos visitar, tende piedade de nós.\nChriste, Christe, Christe eleison! (2x)\nSenhor, que vireis um dia para nos julgar, tende piedade de nós.\nKyrie, Kyrie, Kyrie eleison! (2x)"
  },
  {
   "r": "Hino de Louvor",
   "t": "Glória a Deus nas alturas",
   "l": "Glória a Deus nas alturas e paz na terra aos homens por Ele amados! (2x)\nSenhor Deus, Rei dos céus, Deus Pai todo-poderoso: nós vos louvamos, nós vos bendizemos, nós vos adoramos, nós vos glorificamos, nós vos damos graças por vossa imensa glória.\nSenhor Jesus Cristo, Filho Unigênito, Senhor Deus, Cordeiro de Deus, Filho de Deus Pai: vós que tirais o pecado do mundo, tende piedade de nós; vós que tirais o pecado do mundo, acolhei a nossa súplica; vós que estais à direita do Pai, tende piedade de nós.\nSó vós sois o Santo, só vós, o Senhor, só vós, o Altíssimo, Jesus Cristo, com o Espírito Santo, na glória de Deus Pai. Amém, amém, amém!"
  },
  {
   "r": "Aclamação ao Evangelho",
   "t": "Aleluia, a minh'alma abrirei",
   "l": "Aleluia, aleluia, a minh'alma abrirei. Aleluia, aleluia, Cristo é meu Rei!"
  },
  {
   "r": "Oferendas",
   "t": "Nas palmas de nossas mãos",
   "l": "Nas palmas de nossas mãos, trazemos a nossa oferta (2x), só para Te oferecer, Senhor (4x): o pão e o vinho, a nossa vida, nossa família, nosso trabalho."
  },
  {
   "r": "Oferendas",
   "t": "Meu coração é para Ti, Senhor",
   "l": "Meu coração é para Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nPão e vinho são pra Ti, Senhor (4x), porque Tu me deste a vida, porque Tu me deste o existir, porque Tu me deste o carinho, me deste o amor. (2x)\nA minha vida é para Ti, Senhor. O meu trabalho é para Ti, Senhor. Minha casa é para Ti, Senhor."
  },
  {
   "r": "Oferendas",
   "t": "Quero ofertar ao Senhor minha vida",
   "l": "Quero ofertar ao Senhor minha vida, quero ofertar meu trabalho e suor; o meu amor, o meu ser, minha lida, a alegria, a tristeza, o canto: louvar e bendizer o teu nome santo.\n# Refrão\nQuero doar o meu coração, me colocar a serviço do irmão. Quero sair pelo mundo, Senhor, para levar tua mensagem de amor.\nQue a jornada é difícil, eu bem sei, mas com tua ajuda, Senhor, vencerei. Vou segurar, ó Senhor, tua mão, com tua graça cumprir a missão: levar esperança, amor e perdão.\n(refrão)\nO teu Espírito então me dirá quais as palavras que devo dizer; como, aonde, pra quem vou pregar, a tua mensagem de amor anunciar: nas ruas, aos pobres e ricos, a todos clamar."
  },
  {
   "r": "Oferendas",
   "t": "Vinho e pão levamos ao altar",
   "l": "Vinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO pão que dá sustento e força para viver, depois de consagrado será vida em nosso ser.\nVinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO fruto da videira, com todo seu sabor, tornou-se em bebida, será sangue do Senhor!\nVinho e pão levamos ao altar, em Jesus eles vão se transformar. (2x)\nO vinho e o pão tudo vão apresentar: a nossa vida inteira colocamos neste altar."
  },
  {
   "r": "Santo",
   "t": "Santo, Santo, Santo",
   "l": "Santo, Santo, Santo!\nSenhor Deus do universo,\no céu e a terra proclamam a vossa glória!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!\nBendito aquele que vem em nome do Senhor!\nBendito aquele que vem em nome do Senhor!\nHosana nas alturas, Hosana! Hosana nas alturas, Hosana!"
  },
  {
   "r": "Cordeiro de Deus",
   "t": "Cordeiro de Deus",
   "l": "Cordeiro de Deus, que tirais o pecado do mundo,\ntende piedade, tende piedade, tende piedade, piedade de nós! (2x)\nCordeiro de Deus, que tirais o pecado do mundo,\ndai-nos a paz! Dai-nos a paz!\nDai-nos a paz, Senhor, a vossa paz!"
  },
  {
   "r": "Comunhão",
   "t": "Vem e eu mostrarei",
   "l": "Vem, e eu mostrarei que o meu caminho te leva ao Pai. Guiarei os passos teus e junto a ti hei de seguir.\nSim, eu irei e saberei como chegar ao fim, de onde vim, aonde vou; por onde irás, irei também.\nVem, eu te direi o que ainda estás a procurar. A verdade é como o sol e invadirá teu coração.\nSim, eu irei e aprenderei minha razão de ser. Eu creio em Ti, que crês em mim, e à Tua luz verei a luz.\nVem, e eu te farei da minha vida participar. Viverás em mim aqui: viver em mim é o bem maior.\nSim, eu irei e viverei a vida inteira assim. Eternidade é, na verdade, o amor vivendo sempre em nós.\nVem, que a terra espera quem possa e queira realizar, com amor, a construção de um mundo novo, muito melhor!\nSim, eu irei e levarei Teu nome aos meus irmãos. Iremos nós, e o Teu amor vai construir, enfim, a paz."
  },
  {
   "r": "Comunhão",
   "t": "Na comunhão, Jesus se dá no pão (O pão da vida és Tu, Jesus)",
   "l": "Na comunhão, Jesus se dá no pão, o Cordeiro imolado é refeição, nosso alimento de amor e salvação. Em torno deste altar somos irmãos.\nO pão da vida és Tu, Jesus, o pão do céu, o caminho, a verdade, via de amor, dom de Deus, nosso Redentor. (2x)"
  },
  {
   "r": "Canto Final",
   "t": "Tomado pela mão",
   "l": "Tomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nSe Jesus me diz: “Amigo, deixa tudo e vem comigo, onde tudo é mais formoso e mais feliz”. Se Jesus me diz: “Amigo, deixa tudo e vem comigo”, eu minha mão porei na sua e irei com Ele.\nTomado pela mão, com Jesus eu vou. Sigo-o como ovelha que encontrou o pastor. (2x) Tomado pela mão, com Jesus eu vou aonde Ele for.\nEu te levarei, amigo, a um lugar comigo, onde o sol e as estrelas brilham mais. Eu te levarei, amigo, a um lugar comigo, onde tudo é mais formoso e mais feliz."
  },
  {
   "r": "Canto Final",
   "t": "A missa já terminou",
   "l": "A missa já terminou, nós vamos voltar pra casa. Maria, nossa mãe querida, é quem nos conduz pela mão. Jesus, nosso irmãozinho, vai dentro do coração, pra iluminar nossa vida, pra ser nossa direção."
  }
 ]
});

/* Folhas completas montadas pela Lume para todas as demais celebrações da
   lista, a pedido do Georje: mesmo formato das folhas da paróquia (momentos
   em sequência, letras inteiras), a partir das letras já guardadas no
   aplicativo e das fontes oficiais (folhetos da Arquidiocese Militar e
   folhetosdecanto.com). _c() busca a letra pelo título em CANTOS_LETRAS. */
function _normFolha(s){ return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
function _c(r, t){ return { r: r, t: t, l: (typeof CANTOS_LETRAS !== "undefined" ? CANTOS_LETRAS[_normFolha(t)] : "") || "" }; }
var _ALELUIA = { r: "Aclamação ao Evangelho", t: "Aleluia", l: "Aleluia, aleluia, aleluia, aleluia!" };
var _LOUVOR = { r: "Aclamação ao Evangelho", t: "Louvor e glória a Ti, Senhor", l: "Louvor e glória a Ti, Senhor, Cristo, Palavra de Deus! Cristo, Palavra de Deus! (2x)" };
Object.assign(FOLHAS_CANTO, {
"Sagrada Família": [
 _c("Canto de Entrada", "Família de Nazaré"),
 _c("Canto de Entrada", "Jesus, Maria e José"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "A nossa oferta apresentamos"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Onde há amor e caridade"),
 _c("Canto Final", "Salve, Rainha")
],
"Batismo do Senhor": [
 _c("Canto de Entrada e Aspersão", "Banhados em Cristo"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA,
 { r: "Aclamação ao Evangelho", t: "Aleluia — Abriram-se os céus", l: "Aleluia, aleluia, aleluia!\nAbriram-se os céus e fez-se ouvir a voz do Pai:\n“Este é o meu Filho muito amado; escutai-o!”" },
 _c("Ofertório", "A nossa oferta apresentamos"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Eu sou o caminho, a verdade e a vida"),
 _c("Canto Final", "Vem, Espírito Santo (sequência breve)")
],
"2º Domingo da Quaresma (Transfiguração)": [
 _c("Canto de Entrada", "Volta, meu povo, ao teu Senhor"),
 _FOLHA_ATO_KYRIE, _LOUVOR,
 _c("Ofertório", "A nossa oferta apresentamos"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Fica conosco, Senhor"),
 _c("Canto Final", "Criai em mim um coração puro")
],
"3º Domingo da Quaresma": [
 _c("Canto de Entrada", "Volta, meu povo, ao teu Senhor"),
 _FOLHA_ATO_KYRIE, _LOUVOR,
 _c("Ofertório", "Bendito sejais, Senhor Deus do universo"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Não só de pão vive o homem"),
 _c("Canto Final", "Criai em mim um coração puro")
],
"4º Domingo da Quaresma (Laetare)": [
 _c("Canto de Entrada", "Alegra-te, Jerusalém"),
 _FOLHA_ATO_KYRIE, _LOUVOR,
 _c("Ofertório", "A nossa oferta apresentamos"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Magnificat")
],
"5º Domingo da Quaresma": [
 _c("Canto de Entrada", "Volta, meu povo, ao teu Senhor"),
 _FOLHA_ATO_KYRIE, _LOUVOR,
 _c("Ofertório", "Se o grão de trigo não morrer"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Criai em mim um coração puro")
],
"Domingo de Ramos": [
 _c("Procissão de Entrada", "Hosana ao Filho de Davi"),
 _c("Procissão de Entrada", "Hosana nas alturas"),
 _FOLHA_ATO_KYRIE, _LOUVOR,
 _c("Ofertório", "Meu Deus, meu Deus, por que me abandonaste (salmo)"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Anima Christi"),
 _c("Canto Final", "Senhor, tende piedade de nós")
],
"2º Domingo da Páscoa — Divina Misericórdia": [
 _c("Canto de Entrada", "Dai graças ao Senhor, porque ele é bom"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "Eterna é a sua misericórdia"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Regina Caeli (Rainha do céu, alegrai-vos)")
],
"3º Domingo da Páscoa (Emaús)": [
 _c("Canto de Entrada", "Cristo ressuscitou, aleluia"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "Este é o dia que o Senhor fez para nós"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Fica conosco, Senhor"),
 _c("Canto Final", "Regina Caeli (Rainha do céu, alegrai-vos)")
],
"4º Domingo da Páscoa — Bom Pastor": [
 _c("Canto de Entrada", "Eu sou o Bom Pastor"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "A nossa oferta apresentamos"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Regina Caeli (Rainha do céu, alegrai-vos)")
],
"5º e 6º Domingos da Páscoa": [
 _c("Canto de Entrada", "Eu sou o caminho, a verdade e a vida"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA,
 { r: "Aclamação ao Evangelho", t: "Aleluia — Eu sou o Caminho, a Verdade e a Vida", l: "Aleluia, aleluia, aleluia!\nEu sou o Caminho, a Verdade e a Vida.\nNinguém chega ao Pai senão por mim. (Jo 14,6)" },
 _c("Ofertório", "Bendito sejais, Senhor Deus do universo"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Onde há amor e caridade"),
 _c("Canto Final", "Regina Caeli (Rainha do céu, alegrai-vos)")
],
"Ascensão do Senhor": [
 _c("Canto de Entrada", "O Senhor subiu ao céu, aleluia"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "Este é o dia que o Senhor fez para nós"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Regina Caeli (Rainha do céu, alegrai-vos)")
],
"Pentecostes": [
 _c("Canto de Entrada", "Vem, Espírito Santo"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Sequência de Pentecostes", "Dons do Espírito (sequência: Vem, Espírito Santo)"),
 _c("Ofertório", "A nossa oferta apresentamos"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Vem, Espírito Santo (sequência breve)")
],
"Santíssima Trindade": [
 _c("Canto de Entrada", "Glória ao Pai, ao Filho e ao Espírito"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "Bendito sejais, Senhor Deus do universo"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Santo, santo, santo é o Senhor")
],
"Corpus Christi": [
 _c("Canto de Entrada", "O pão da vida és tu, Jesus"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "Bendito sejais, Senhor Deus do universo"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "Anima Christi"),
 _c("Adoração", "Tão sublime sacramento"),
 _c("Canto Final", "Graças e louvores sejam dados (adoração)")
],
"Assunção de Nossa Senhora": [
 _c("Canto de Entrada", "Minha alma engrandece o Senhor"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "A nossa oferta apresentamos"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Salve, Rainha, Mãe de misericórdia")
],
"Cristo Rei do Universo": [
 _c("Canto de Entrada", "Hosana ao Filho de Davi"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "Bendito sejais, Senhor Deus do universo"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Santo, santo, santo é o Senhor")
],
"Todos os Santos e Finados": [
 _c("Canto de Entrada", "Este é o dia que o Senhor fez para nós"),
 _FOLHA_ATO_KYRIE, _FOLHA_GLORIA, _ALELUIA,
 _c("Ofertório", "Bem-aventurados os pobres de espírito"),
 _FOLHA_SANTO, _FOLHA_CORDEIRO,
 _c("Comunhão", "O pão da vida és tu, Jesus"),
 _c("Canto Final", "Salve, Rainha")
]
});

/* Conferência das folhas (dez/2026): algumas folhas chegaram sem um momento
   da missa. Os momentos que faltavam entram aqui, na posição certa da
   sequência, com os cantos do ordinário e as letras já guardadas no
   aplicativo — assim nenhuma folha fica com momento vazio nem canto sem
   letra: entrada, ato penitencial, aclamação, ofertório, Santo, Cordeiro,
   comunhão e canto final em todas as celebrações. */
(function(){
  function tem(f, re){
    for (var i = 0; i < f.length; i++){ if (re.test(f[i].r)) return true; }
    return false;
  }
  function inserirAntes(f, re, itens){
    for (var i = 0; i < f.length; i++){
      if (re.test(f[i].r)){ f.splice.apply(f, [i, 0].concat(itens)); return; }
    }
    itens.forEach(function(s){ f.push(s); });
  }
  /* Santo e Cordeiro que faltavam, logo antes da Comunhão */
  ["Natal 02", "Domingo da Páscoa — Ressurreição do Senhor",
   "Nossa Senhora Aparecida", "Celebração de Novena"].forEach(function(nome){
    var f = FOLHAS_CANTO[nome]; if (!f) return;
    if (!tem(f, /^Santo/)) inserirAntes(f, /Comunhão/, [_FOLHA_SANTO]);
    if (!tem(f, /Cordeiro/)) inserirAntes(f, /Comunhão/, [_FOLHA_CORDEIRO]);
  });
  /* Cânticos de Maria: faltavam o Santo e o canto final */
  var maria = FOLHAS_CANTO["Cânticos de Maria"];
  if (maria){
    if (!tem(maria, /^Santo/)) inserirAntes(maria, /Cordeiro/, [_FOLHA_SANTO]);
    if (!tem(maria, /Final/)) maria.push(_c("Canto Final", "Salve, Rainha"));
  }
  /* Advento: o 2º domingo sem ofertório e comunhão; o 3º sem comunhão */
  var adv2 = FOLHAS_CANTO["2º Domingo do Advento"];
  if (adv2){
    if (!tem(adv2, /Ofert|Oferendas/))
      inserirAntes(adv2, /^Santo/, [_c("Ofertório", "A nossa oferta apresentamos")]);
    if (!tem(adv2, /Comunhão/))
      inserirAntes(adv2, /Final/, [_c("Comunhão", "O pão da vida és tu, Jesus")]);
  }
  var adv3 = FOLHAS_CANTO["3º Domingo do Advento (Gaudete)"];
  if (adv3 && !tem(adv3, /Comunhão/))
    inserirAntes(adv3, /Final/, [_c("Comunhão", "Onde há amor e caridade")]);
  /* Novenário de São Francisco: o hino ao santo fecha a celebração */
  var novenario = FOLHAS_CANTO["Novenário de São Francisco"];
  if (novenario && !tem(novenario, /Final/)){
    for (var i = 0; i < novenario.length; i++){
      if (novenario[i].t === "São Francisco milagroso")
        novenario[i] = { r: "Canto Final", t: novenario[i].t, l: novenario[i].l };
    }
  }
})();
