// Giochi di gruppo con un telefono solo. Sta tutto qui: testi, regole, schermate e stile.
// index.html usa solo window.Giochi: head() e main() per la pagina, aperto() per sapere se si sta giocando.
// Nomi e partita in corso restano su questo telefono, nella chiave qui sotto, fuori dal backup.
(()=>{
const CHIAVE='mia-agenda-giochi';

/* ---------- Testi ---------- */
const PREF=`Poter volare, ma solo a un metro da terra|Essere invisibile, ma solo quando nessuno ti guarda
Sapere come morirai|Sapere quando morirai
Vivere senza musica|Vivere senza film e serie
Tornare indietro di dieci anni|Andare avanti di dieci anni
Mangiare solo pizza per un anno|Non mangiare mai più pizza
Avere sempre caldo|Avere sempre freddo
Dire sempre quello che pensi|Non poter più dire la tua
Perdere il telefono|Perdere il portafoglio
Non poter più usare i social|Non poter più guardare video
Parlare tutte le lingue del mondo|Parlare con gli animali
Vivere in montagna senza vicini|Vivere in centro sopra una discoteca
Essere famoso ma odiato|Essere sconosciuto ma felice
Leggere nel pensiero|Vedere il futuro
Avere un maggiordomo|Avere un autista
Cantare ogni volta che parli|Ballare ogni volta che cammini
Un viaggio nello spazio|Un viaggio in fondo all’oceano
Lavorare quattro ore al giorno tutti i giorni|Lavorare dodici ore per tre giorni
Che i tuoi leggano tutte le tue chat|Che le legga il tuo capo
Arrivare sempre con un’ora di anticipo|Arrivare sempre con venti minuti di ritardo
Rinunciare al caffè|Rinunciare ai dolci
Vincere un milione da solo|Vincere tre milioni da dividere con chi è qui
Dormire solo quattro ore senza sentirti stanco|Mangiare quanto vuoi senza ingrassare
Vivere un anno senza telefono|Vivere un anno senza amici
Avere la testa grande il doppio|Avere la testa grande la metà
Un cane che parla|Un gatto che ti obbedisce
Rifare la maturità|Rifare l’esame della patente
Non poterti più lavare i denti|Non poterti più lavare i capelli
Combattere contro cento galline|Combattere contro una gallina alta due metri
Sempre vestito elegante|Sempre in pigiama
Solo vacanze al mare|Solo vacanze in montagna
Sapere tutti i segreti dei tuoi amici|Che i tuoi amici sappiano tutti i tuoi
Restare bloccato in ascensore con il tuo ex|Restarci con il tuo peggior professore
Cena con il tuo idolo ma paghi tu|Cena con un tuo nemico ma offre lui
Avere un pulsante per la pausa|Avere un pulsante per tornare indietro
Mandare un messaggio alla persona sbagliata|Fare per sbaglio una videochiamata a tutta la rubrica
Rinunciare al formaggio|Rinunciare ai salumi
Avere sempre un sassolino nella scarpa|Avere sempre un calzino bagnato
Essere il più simpatico|Essere il più intelligente
Fare solo docce gelate|Fare una doccia calda alla settimana
Abitare in una casa stregata|Abitare con i tuoi suoceri
Vivere per sempre|Vivere due vite normali
Cambiare lavoro ogni mese|Fare lo stesso lavoro per tutta la vita
Mangiare un insetto|Leccare il pavimento di un treno
Che ogni tua foto sia venuta male|Non avere nessuna foto
Non ricordarti i nomi|Non ricordarti le facce
Un matrimonio con cinquecento invitati|Un matrimonio in due
Guidare solo in retromarcia|Camminare solo all’indietro
Ridere ai funerali|Piangere alle feste
Essere il primo ad arrivare a una festa|Essere l’ultimo ad andare via
Un’estate che non finisce mai|Un inverno con la neve tutti i giorni
Rinunciare al sale|Rinunciare allo zucchero
Avere tre braccia|Avere tre gambe
Parlare sempre in rima|Parlare sempre urlando
Sapere sempre chi mente|Non essere mai scoperto quando menti
Restare senza benzina di notte|Restare senza batteria in una città straniera
Fare il karaoke davanti a mille persone|Fare cabaret davanti a dieci
Il teletrasporto, ma arrivi nudo|La macchina del tempo, ma solo andata
Un amico sempre in ritardo|Un amico che annulla sempre
Mangiare la pizza con l’ananas|Mangiare la carbonara con la panna
Vivere in un film dell’orrore|Vivere in un reality`.split('\n').map(x=>x.split('|'));
const NHM=`mandato un messaggio alla persona sbagliata
finto di stare male per non uscire
guardato il telefono di qualcun altro di nascosto
detto «sto arrivando» quando ero ancora a casa
pianto per un film d’animazione
dimenticato il nome di qualcuno mentre ci parlavo
scritto a un ex dopo mezzanotte
fatto finta di non vedere qualcuno per strada
riciclato un regalo
dato la colpa a qualcun altro
dormito sui mezzi e saltato la fermata
mangiato qualcosa caduto per terra
cantato in macchina credendo che nessuno mi vedesse
controllato i social di un ex
mentito sulla mia età
rotto qualcosa a casa di altri senza dirlo
bloccato qualcuno per poi sbloccarlo
riso nel momento peggiore
perso le chiavi di casa
finto di aver visto un film famoso
passato una notte in bianco per una serie
preso una multa e nascosto la notizia
litigato per un gioco da tavolo
messo un vestito e poi restituito al negozio
avuto una cotta per un amico o un’amica
detto «ti amo» senza pensarlo
copiato a un esame
saltato la scuola di nascosto
parlato male di qualcuno che mi stava sentendo
finto una telefonata per scappare
mangiato il cibo di un coinquilino
baciato qualcuno di cui non sapevo il nome
dormito più di quindici ore di fila
fatto un bagno in mare di notte
speso troppo in una sera e rimpianto tutto il mattino dopo
sbagliato aula, treno o matrimonio
cercato il mio nome su internet
avuto paura del buio da adulto
ballato da solo davanti allo specchio
fatto finta di capire una battuta
letto una chat di gruppo e non risposto apposta
tradito la dieta il primo giorno
cambiato strada per non salutare qualcuno
fatto fare i compiti a qualcun altro
fatto un viaggio senza dirlo ai miei
aperto un pacco che non era mio
vomitato nella macchina di qualcuno
finto di lavorare
uscito con due persone nella stessa settimana
urlato contro un videogioco
creduto a una bufala e poi condivisa
fatto un taglio di capelli di cui mi sono pentito
piantato qualcuno con un messaggio
dato un nome falso
fatto un acquisto assurdo di notte
nascosto uno scontrino
registrato un vocale di più di cinque minuti
dimenticato un compleanno importante
rubato qualcosa da un hotel
fatto la spia`.split('\n');
const CHI=`si dimentichi il proprio compleanno
diventi famoso
si perda con il navigatore acceso
sopravviva a un’apocalisse zombie
si sposi per primo
finisca al telegiornale
si addormenti a una festa
spenda tutto lo stipendio in un giorno
pianga guardando una pubblicità
mandi un vocale di dieci minuti
faccia amicizia con uno sconosciuto in fila
arrivi in ritardo al proprio matrimonio
torni con un ex
si trasferisca all’estero
diventi milionario
diventi milionario e perda tutto
bruci la pasta
adotti dieci gatti
creda a una truffa online
vinca un reality
litighi con un cameriere
inciampi davanti a tutti
rida a un funerale
dica un segreto senza accorgersene
si faccia un tatuaggio di cui si pentirà
parli nel sonno
partecipi a un quiz e sbagli la prima domanda
si presenti alla festa il giorno sbagliato
mangi l’ultima fetta senza chiedere
viva fino a cent’anni
scappi alla vista di un ragno
diventi sindaco
molli tutto per aprire un bar sulla spiaggia
scriva all’ex stasera
perda il telefono stasera
stia mentendo in questo momento
faccia una dichiarazione d’amore in pubblico
non risponda ai messaggi per una settimana
si metta a dieta domani e la finisca domani
si faccia buttare fuori da un locale
vinca una gara di mangiate
si prenda una cotta per un cameriere
sopravviva da solo su un’isola
rovini una sorpresa
si iscriva in palestra e ci vada una volta
chieda lo sconto ovunque
faccia un discorso troppo lungo
abbia una doppia vita
canti meglio sotto la doccia
sbagli volo
parli con le piante
finisca in un film
organizzi una vacanza e poi non venga
legga questa domanda e pensi a sé
paghi il prossimo giro
si commuova stasera
tenga il broncio più a lungo
risponda al capo a tono
sappia più pettegolezzi
abbia già in mente la vendetta`.split('\n');
const VER=`Qual è l’ultima bugia che hai detto?
Chi qui dentro ti ha sorpreso di più quando l’hai conosciuto meglio?
Qual è la cosa più imbarazzante che hai fatto quest’anno?
Qual è la prima cosa che noti in una persona?
Hai mai avuto una cotta per qualcuno che è in questa stanza?
Qual è il messaggio di cui ti sei pentito di più?
Che cosa non hai mai detto ai tuoi?
Qual è il tuo difetto peggiore secondo te?
Di chi sei stato geloso l’ultima volta?
Qual è la figura peggiore che hai fatto a un appuntamento?
Qual è l’ultima cosa che hai cercato su internet?
Se potessi cambiare una cosa di te, quale sarebbe?
Qual è il regalo più brutto che hai ricevuto, e da chi?
Chi qui dentro chiameresti alle tre di notte?
Che cosa ti fa perdere subito l’interesse per qualcuno?
Qual è la spesa più stupida che hai fatto?
Qual è l’ultima volta che hai pianto?
Qual è la cosa più infantile che fai ancora?
Hai mai spiato il telefono di qualcuno?
Qual è un segreto che puoi dire solo adesso?
Che cosa pensavi di me la prima volta che mi hai visto? (Risponde a chi sta alla sua destra)
Qual è la scusa che usi più spesso per non uscire?
Con chi qui dentro faresti cambio di vita per un giorno?
Qual è la tua paura più ridicola?
Quante persone hai baciato?
Qual è la cosa peggiore che hai fatto da piccolo?
Che cosa ti piacerebbe che gli altri capissero di te?
Qual è il tuo piacere di cui ti vergogni un po’?
Qual è il soprannome peggiore che ti hanno dato?
Torneresti mai con un tuo ex? Con chi?
Qual è la cosa più coraggiosa che hai fatto?
Che cosa faresti se sapessi che nessuno lo scopre?
A chi devi ancora delle scuse?
Qual è la canzone che ascolti di nascosto?
Qual è il lavoro che non faresti mai?
Che voto daresti alla tua ultima settimana, e perché?
Chi qui dentro mente meglio?
Qual è il sogno più strano che ricordi?
Qual è la bugia più grossa che hai detto a scuola o al lavoro?
Che cosa ti dà più fastidio nel gruppo?`.split('\n');
const OBB=`Parla con un accento straniero fino al tuo prossimo turno.
Fai un complimento sincero a ogni persona nella stanza.
Imita qualcuno del gruppo finché non indovinano chi è.
Balla senza musica per trenta secondi.
Leggi ad alta voce l’ultimo messaggio che hai mandato.
Fai venti squat contando ad alta voce.
Canta il ritornello di una canzone scelta dal gruppo.
Lascia che la persona alla tua sinistra ti pettini.
Racconta una barzelletta. Se nessuno ride, raccontane un’altra.
Chiama un amico e cantagli tanti auguri.
Fai la pubblicità di un oggetto che hai vicino.
Cammina come una modella fino alla porta e ritorno.
Non parlare fino al tuo prossimo turno: solo gesti.
Fai la tua migliore faccia da foto della patente e tienila per un minuto.
Manda un cuore alla quinta persona della tua lista chat.
Racconta la tua giornata come un telecronista.
Mangia un cucchiaino di una salsa scelta dal gruppo.
Resta su una gamba sola fino al prossimo turno.
Fai il verso di tre animali scelti dagli altri.
Scambiati una cosa che indossi con chi hai a destra.
Fai una dichiarazione d’amore a una sedia.
Mostra la foto più vecchia che hai sul telefono.
Fai ridere qualcuno entro un minuto senza toccarlo.
Parla solo facendo domande fino al tuo prossimo turno.
Tieni un bicchiere d’acqua sulla testa per venti secondi.
Mima un film. Se nessuno lo indovina, ne mimi un altro.
Fatti fare una foto in posa scelta dal gruppo.
Di’ l’alfabeto al contrario partendo dalla H.
Prepara da bere a qualcuno scelto dal gruppo.
Fai un massaggio alle spalle di chi hai a sinistra per un minuto, se vuole.
Inventa una poesia di quattro versi su qualcuno del gruppo.
Fai dieci flessioni, o quante ne riesci.
Metti il telefono sul tavolo: per dieci minuti non lo tocchi.
Fai il cameriere del gruppo fino al tuo prossimo turno.
Descrivi chi hai di fronte come se fosse un vino.
Fai un discorso di ringraziamento per un premio inventato.
Fai indovinare una canzone solo fischiando.
Chiudi gli occhi e riconosci qualcuno toccandogli solo la mano.
Convinci il gruppo in trenta secondi che la Terra è un cubo.
Fai la statua finché qualcuno non ti fa ridere.`.split('\n');
const BOM=`Cose che si trovano in frigo
Marche di automobili
Città italiane con la P
Cose che si portano al mare
Film visti al cinema
Tipi di pasta
Scuse per arrivare in ritardo
Cantanti italiani
Cose che fanno rumore
Animali con quattro zampe
Capitali
Gusti di gelato
Cose che si perdono sempre
Squadre di calcio
Parole che finiscono in -zione
Cose rosse
Serie TV
Ingredienti per la pizza
Lavori con la divisa
Cose che si trovano in bagno
Nomi con la M
Sport senza palla
Cose che costano troppo
Cartoni animati
Verdure
Cose che si dicono al telefono
Personaggi storici
Cose appuntite
Parti del corpo
Cocktail
Mezzi di trasporto
Cose che si fanno la domenica
Isole
Strumenti musicali
Cose da mettere in valigia
Frasi da nonna
Supereroi e cattivi
Cose che puzzano
Marche di vestiti
Giochi da tavolo
Dolci di Natale
Cose che si attaccano al muro
Cose che trovi in una borsa
Fiumi, laghi e mari
Parole in inglese che usiamo sempre
Cose che si rompono facilmente
Animali che volano
Cose che si fanno di nascosto
Piatti della cucina romana
Cose bianche`.split('\n');
const PAR={
'Cibo':'Pizza,Carbonara,Gelato,Sushi,Lasagne,Tiramisù,Hamburger,Cioccolato,Arancino,Risotto,Panettone,Polenta,Mozzarella,Kebab,Pesto,Patatine fritte,Cornetto,Uovo sodo,Popcorn,Anguria,Tartufo,Nutella,Parmigiano,Minestrone,Cotoletta',
'Luoghi':'Spiaggia,Aeroporto,Ospedale,Palestra,Biblioteca,Discoteca,Cimitero,Supermercato,Cinema,Stadio,Museo,Scuola,Chiesa,Zoo,Autogrill,Castello,Isola deserta,Campeggio,Ascensore,Metropolitana,Fattoria,Prigione,Parrucchiere,Piscina,Casinò',
'Animali':'Leone,Pinguino,Giraffa,Squalo,Gatto,Cavallo,Serpente,Zanzara,Elefante,Pappagallo,Tartaruga,Lupo,Mucca,Delfino,Pipistrello,Gallina,Koala,Polpo,Riccio,Camaleonte,Formica,Cammello,Rana,Scoiattolo,Piccione',
'Oggetti':'Ombrello,Telecomando,Forbici,Specchio,Candela,Chitarra,Valigia,Orologio,Spazzolino,Cuscino,Bicicletta,Occhiali,Chiavi,Frigorifero,Scala,Zaino,Lampadina,Accendino,Aspirapolvere,Martello,Portafoglio,Phon,Cavatappi,Ventilatore,Calamita',
'Lavori':'Pompiere,Dentista,Idraulico,Cuoco,Pilota,Insegnante,Avvocato,Parrucchiere,Postino,Astronauta,Bagnino,Giornalista,Falegname,Veterinario,Tassista,Attore,Contadino,Arbitro,Mago,Poliziotto,Chirurgo,Fotografo,Cameriere,Notaio,Pescatore',
'Personaggi':'Babbo Natale,Dracula,Pinocchio,Cristoforo Colombo,Napoleone,Leonardo da Vinci,Sherlock Holmes,Batman,Cleopatra,Harry Potter,Superman,Dante,Giulio Cesare,Cenerentola,Topolino,Zorro,Robin Hood,Garibaldi,Shrek,Biancaneve,Frankenstein,Spider-Man,Mozart,Einstein,La Gioconda',
'Sport e tempo libero':'Calcio,Tennis,Sci,Nuoto,Pugilato,Pallavolo,Surf,Yoga,Scacchi,Bowling,Formula 1,Ciclismo,Golf,Arrampicata,Karaoke,Pesca,Briscola,Escursione,Biliardo,Videogiochi,Equitazione,Rugby,Danza classica,Freccette,Giardinaggio',
'Situazioni':'Matrimonio,Colloquio di lavoro,Primo appuntamento,Compleanno,Trasloco,Esame,Temporale,Coda in autostrada,Capodanno,Funerale,Vacanza,Blackout,Grigliata,Laurea,Concerto,Addio al celibato,Picnic,Visita medica,Luna di miele,Saldi,Sciopero dei treni,Pranzo di Natale,Riunione di condominio,Esame della patente,Gita scolastica'};
for(const k in PAR)PAR[k]=PAR[k].split(',');

/* Domande spinte: solo se accese, con il tasto nella pagina dei giochi */
const SPINTE={
pref:`Sesso con la luce accesa|Sesso solo al buio
Rinunciare al sesso per un anno|Rinunciare al telefono per un anno
Baciare la persona alla tua destra|Baciare la persona alla tua sinistra
Che i tuoi ti sorprendano sul più bello|Sorprendere tu i tuoi
Un partner bravissimo a letto ma noioso|Un partner divertentissimo ma negato a letto
Farlo in spiaggia|Farlo in macchina
Mandare per sbaglio una foto spinta al capo|Mandarla nella chat di famiglia
Sapere con quante persone è stato il tuo partner|Che lui o lei sappia con quante sei stato tu
Solo preliminari per sempre|Mai più preliminari
Una notte con un ex|Una notte con uno sconosciuto
Una notte con una celebrità senza poterlo dire|Non farlo ma tutti credono di sì
Essere troppo rumoroso|Fare il silenzio più totale
Fare il bagno nudo in mare con tutti i presenti|Leggere a tutti la tua chat più bollente
Un partner che ride durante|Un partner che commenta tutto
Dire il nome sbagliato a letto|Sentirti chiamare con il nome sbagliato
Sesso appena svegli|Sesso prima di dormire
Una storia segreta con un collega|Una storia segreta con un amico
Farlo sempre nello stesso posto|Farlo mai due volte nello stesso posto
Un vicino che sente tutto|Sentire tutto del vicino
Rinunciare ai baci|Rinunciare al sesso
Uno spogliarello davanti al gruppo|Guardare lo spogliarello di chi hai di fronte
Che si sappia la tua fantasia più strana|Sapere quella di tutti i presenti
Due minuti indimenticabili|Due ore così così
Una cosa a tre con due sconosciuti|Una cosa a tre con due amici
Essere lasciato subito dopo|Addormentarti durante`.split('\n').map(x=>x.split('|')),
nhm:`fatto sesso al primo appuntamento
fatto sesso in macchina
fatto sesso in un luogo pubblico
mandato una foto spinta
ricevuto una foto spinta che non avevo chiesto
detto il nome sbagliato a letto
finto un orgasmo
fatto un bagno nudo in compagnia
baciato due persone nella stessa sera
baciato qualcuno del mio stesso sesso
baciato qualcuno che è in questa stanza
fatto un sogno erotico su qualcuno che è in questa stanza
avuto un’amicizia con benefici
fatto sesso con un ex dopo la fine della storia
avuto una storia con un collega
usato un’app di incontri solo per una notte
comprato qualcosa in un sexy shop
usato le manette o una benda
fatto una cosa a tre
pensato a un’altra persona durante il sesso
tradito qualcuno
fatto da amante a qualcuno
rischiato di essere scoperto sul più bello
svegliato i vicini o i coinquilini
scritto messaggi bollenti mentre lavoravo
fatto uno spogliarello per qualcuno
avuto un succhiotto da nascondere
fatto sesso nella doccia
fatto sesso in casa dei miei con loro presenti
riso nel momento meno adatto a letto
avuto una cotta per il partner di un amico
lasciato casa di qualcuno prima che si svegliasse`.split('\n'),
chi:`faccia sesso stasera
abbia la fantasia più strana
sia stato con più persone
sia più rumoroso a letto
abbia un cassetto segreto sul comodino
mandi una foto spinta alla persona sbagliata
finisca a letto con un ex
faccia sesso al primo appuntamento
venga scoperto sul più bello
baci qualcuno di questa stanza
abbia già baciato qualcuno di questa stanza
dica il nome sbagliato a letto
si addormenti durante
si spogli per scommessa
finisca in una cosa a tre
abbia le chat più bollenti sul telefono
porti a casa un cameriere
abbia una storia segreta proprio adesso
faccia sesso nel posto più assurdo
duri meno di quanto racconta
racconti tutti i dettagli il giorno dopo
scappi prima di colazione
si innamori dopo una notte sola
faccia colpo senza accorgersene
abbia finto più spesso
proponga lui o lei di giocare con le manette
conosca meglio il sexy shop della zona
arrossisca per questa domanda`.split('\n'),
ver:`Qual è il posto più strano in cui hai fatto sesso?
Qual è la tua fantasia che non hai mai raccontato?
Chi baceresti in questa stanza?
Hai mai finto? Quante volte, più o meno?
Che cosa ti eccita subito?
Che cosa ti fa passare la voglia all’istante?
Con quante persone sei stato?
Qual è stata la tua notte peggiore?
Qual è stata la tua notte migliore? Senza fare nomi, se preferisci.
Hai mai tradito? È stato scoperto?
Hai mai pensato a qualcuno di questa stanza in quel senso?
Qual è l’ultima foto spinta che hai mandato?
Luce accesa o spenta, e perché?
Ti è mai scappato il nome sbagliato?
Che cosa vorresti che ti chiedessero più spesso a letto?
Che cosa non faresti mai a letto?
Quanto è passato dall’ultima volta?
Com’è stata la tua prima volta, in tre parole?
Qual è il complimento più bello che hai ricevuto a letto?
Hai mai avuto una storia segreta? Quanto è durata?
Quale parte del corpo guardi per prima?
Ti piace di più comandare o farti guidare?
Una cosa a tre: sì, no o già fatto?
Con quale ex rifaresti una notte?
Qual è il sogno erotico più assurdo che ricordi?
Qual è la figura peggiore che hai fatto sul più bello?
Qual è la scusa peggiore che hai usato per andartene il mattino dopo?
Che voto ti dai a letto, da uno a dieci?`.split('\n'),
obb:`Leggi ad alta voce il messaggio più bollente che puoi mostrare.
Bacia sulla guancia, molto lentamente, qualcuno che è d’accordo.
Sussurra una fantasia all’orecchio di chi hai a destra.
Balla in modo sensuale per trenta secondi.
Togliti un accessorio o i calzini come in uno spogliarello.
Imita il rumore che fai a letto, in versione cinema.
Fai un massaggio al collo a qualcuno che è d’accordo, per un minuto.
Guarda negli occhi chi hai di fronte per trenta secondi senza ridere.
Di’ a ogni persona qual è la cosa più attraente che ha.
Fai la tua migliore frase da rimorchio a chi sceglie il gruppo.
Leggi la lista della spesa con la voce più sexy che hai.
Mangia qualcosa nel modo più provocante possibile.
Descrivi il tuo bacio perfetto nei dettagli.
Siediti sulle ginocchia di qualcuno che è d’accordo fino al prossimo turno.
Mima la tua posizione preferita da solo.
Fai indovinare al gruppo la tua zona più sensibile.
Dai un bacio sulla mano a tutti, come in un film.
Racconta in un minuto il tuo appuntamento più bollente.
Fai un ballo lento con qualcuno che è d’accordo.
Ordina le persone nella stanza da chi bacia meglio a chi bacia peggio, secondo te.
Registra un vocale sensuale e fallo sentire al gruppo, poi cancellalo.
Bendati e indovina chi ti accarezza la mano.
Fai una telefonata erotica finta a una pizzeria immaginaria.
Scegli chi porteresti su un’isola deserta e spiega perché, senza censura.
Bacia chi vuoi, se vuole anche l’altra persona. Altrimenti offri da bere.`.split('\n')};

const R={l:['Lupo','Di notte scegli con gli altri lupi chi sbranare. Di giorno fai finta di niente.'],v:['Veggente','Ogni notte scopri se una persona è un lupo.'],g:['Guardia','Ogni notte proteggi una persona dai lupi, anche te. Non la stessa per due notti di fila.'],m:['Medium','Ogni notte scopri se la persona mandata al rogo il giorno prima era un lupo.'],c:['Contadino','Non hai poteri. Di giorno ragiona, parla e trova i lupi.']};

const GIOCHI={
 imp:{n:'L’impostore',d:'Tutti hanno la stessa parola, tranne uno.',min:3,r:'A turno ognuno dice una sola parola legata a quella segreta. L’impostore non la conosce e deve bluffare. Poi si vota.'},
 lup:{n:'Lupus in fabula',d:'I lupi si nascondono nel villaggio.',min:5,r:'Di notte i lupi sbranano qualcuno, di giorno il villaggio discute e manda al rogo un sospetto. Vince il villaggio se elimina tutti i lupi, vincono i lupi se diventano tanti quanti gli altri.'},
 pref:{n:'Preferiresti',d:'Due scelte, una sola risposta.'},
 nhm:{n:'Non ho mai',d:'Chi l’ha fatto lo ammette.'},
 chi:{n:'Chi è più probabile che…',d:'Al tre si indica qualcuno.'},
 ov:{n:'Obbligo o verità',d:'Il telefono sceglie a chi tocca.',min:2,r:'Il telefono sceglie a chi tocca. Se una domanda o una prova non va, si cambia.'},
 bom:{n:'La bomba',d:'Rispondi e passa il telefono prima che scoppi.'}};

/* ---------- Memoria ---------- */
let M={nomi:[],opz:{},mazzi:{},p:null};
try{const x=JSON.parse(localStorage.getItem(CHIAVE));if(x&&Array.isArray(x.nomi))M={nomi:x.nomi.filter(o=>o&&typeof o.n==='string'),opz:x.opz||{},mazzi:x.mazzi||{},p:x.p&&GIOCHI[x.p.g]?x.p:null}}catch{}
const salva=()=>{try{localStorage.setItem(CHIAVE,JSON.stringify(M))}catch{}};
const O=()=>M.opz={sp:false,imp:1,cat:'',ind:true,lupi:0,v:true,g:true,m:false,modo:'tel',...M.opz};

/* ---------- Attrezzi ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const caso=n=>Math.random()*n|0;
const mescola=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=caso(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
// Pesca senza ripetere finché il mazzo non è finito
const pesca=(k,L)=>{let m=M.mazzi[k];if(!m||m.n!==L.length||!m.l.length){const u=m?.u;m=M.mazzi[k]={n:L.length,l:mescola(L.map((_,i)=>i))};if(m.l.at(-1)===u)m.l.reverse()}m.u=m.l.pop();return L[m.u]};
const T=(a,t,c='',x='')=>`<button type="button" data-g="${a}" class="${c}" ${x}>${t}</button>`;
const ok=(a,t,x='')=>T(a,t,'ok',x),sec=(a,t,x='')=>T(a,t,'gsec',x);
const freccia='<svg class="i go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const elenco=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' e '+L.at(-1);
const attivi=()=>M.nomi.filter(o=>o.on).map(o=>o.n);

/* ---------- Finestra a schermo intero ---------- */
const css=document.createElement('style');css.textContent=`
#gio{width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:var(--bg);color:var(--ink);overflow:hidden;-webkit-user-select:none;user-select:none}#gio input{-webkit-user-select:text;user-select:text}
#gio[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
#gio>*{padding-inline:max(20px,env(safe-area-inset-left,0px),calc(50% - 280px)) max(20px,env(safe-area-inset-right,0px),calc(50% - 280px))}
#gio .gt{background:var(--top);color:#fff;padding-top:calc(6px + env(safe-area-inset-top,0px));padding-bottom:6px;display:flex;align-items:center;gap:12px}
#gio .gt span{flex:1;font-weight:600;font-size:17px}#gio .gt button{color:#fff;font-weight:600;padding-inline:4px}#gio .gt :focus-visible{outline-color:#fff}
#gio .gc{overflow-y:auto;overscroll-behavior:contain;padding-block:20px;display:flex;flex-direction:column;gap:14px}
#gio .gc>*{flex:none}#gio .gc.m::before,#gio .gc.m::after{content:"";flex:1 1 0}#gio .gc.m::before{order:-2}
#gio .gf{padding-block:8px calc(16px + env(safe-area-inset-bottom,0px));display:grid;gap:8px}#gio .gf:empty{padding-top:0}
#gio h2{font-size:28px;font-weight:600;letter-spacing:-.02em;line-height:1.2;overflow-wrap:anywhere;outline:0}#gio h3{font-size:17px;font-weight:600;margin-top:10px}
#gio .big{font-size:26px;line-height:1.3;font-weight:500;overflow-wrap:anywhere}
#gio .ok,#gio .gsec{min-height:52px;width:100%;text-align:center;border-radius:10px;padding:10px 16px;font-weight:600}#gio .gsec{color:var(--acc);background:var(--tint)}#gio .ok:disabled{background:var(--line);color:var(--dim);opacity:1}
#gio.pas,#gio.pas .gt{background:var(--top)}#gio.pas .gc,#gio.pas .gc .dim{color:#fff}#gio.pas .gc .dim{color:var(--on2)}#gio.pas .gf .ok{background:#fff;color:#123f4a}#gio.pas .gf .ok:disabled{background:#ffffff1f;color:#b5ced3}#gio.pas h2{font-size:40px}
#gio.bum,#gio.bum .gt{background:#a93219}#gio.bum .gc,#gio.bum .gc .dim{color:#fff}#gio.bum h2{font-size:64px}#gio.bum .gf .ok{background:#fff;color:#7d2310}
#gio .gn{display:flex;flex-wrap:wrap;gap:8px}#gio .gn button{padding:8px 16px;border-radius:10px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);max-width:100%;overflow-wrap:anywhere}
#gio .gn [aria-pressed=true]{background:var(--acc);color:var(--onacc);box-shadow:none;font-weight:600}
#gio .ga{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}#gio .ga>*{grid-column:auto}#gio .ga button{padding-inline:16px;width:auto;min-height:46px}
#gio .gl{background:var(--card);border-radius:14px;padding:0 16px}#gio .gl>*{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:54px;padding-block:8px;border-radius:0}#gio .gl>*+*{border-top:1px solid var(--line)}
#gio .gl label{font-size:16px;color:inherit}#gio .gl select{width:auto;max-width:62%}#gio .gl .st{display:flex;align-items:center;gap:4px}#gio .gl .st button{width:44px;text-align:center;font-size:22px;color:var(--acc)}#gio .gl .st button:disabled{color:var(--dim);opacity:.4}#gio .gl .st b{min-width:20px;text-align:center}
:is(#gio,#gio-pagina) .sw{flex:none;width:46px;height:28px;border-radius:28px;background:var(--dim);position:relative}:is(#gio,#gio-pagina) .sw::after{content:"";position:absolute;inset:3px auto 3px 3px;width:22px;border-radius:22px;background:#fff;transition:transform .15s}:is(#gio,#gio-pagina) [aria-checked=true] .sw{background:var(--acc)}:is(#gio,#gio-pagina) [aria-checked=true] .sw::after{transform:translateX(18px);background:var(--onacc)}
#gio .gp{display:grid;gap:12px}#gio .gp button{background:var(--card);border-radius:14px;padding:22px 18px;font-size:21px;line-height:1.3;font-weight:500;min-height:128px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;overflow-wrap:anywhere}#gio .gp .dim{font-weight:400}
#gio .gq{background:var(--card);border-radius:14px;padding:24px 18px}#gio .seg{background:var(--card);margin:0}#gio .seg [aria-pressed=true]{background:var(--acc);color:var(--onacc)}
#gio .cs{flex:1 1 auto;min-height:280px;position:relative;overflow:hidden;border-radius:18px;background:#fff;color:#152023}
#gio .cp{position:absolute;inset:auto 0 0;height:66%;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:16px 20px;text-align:center}#gio .cp b{font-size:32px;line-height:1.15;letter-spacing:-.02em;overflow-wrap:anywhere}#gio .cp span{color:#5a686b}
#gio .cv{position:absolute;inset:0;width:100%;border-radius:18px;background:#1d6376;color:#fff;padding:24px 20px;display:flex;flex-direction:column;gap:4px;touch-action:none;-webkit-touch-callout:none;cursor:grab;transition:transform .18s ease-out;opacity:1;outline-offset:-6px;will-change:transform}#gio .cv.su{transition:none;cursor:grabbing}#gio .cv:focus-visible{outline-color:#fff}
#gio .cd{color:#d5e6ea}#gio .cg{margin-top:auto;display:grid;justify-items:center;gap:6px;text-align:center}#gio .cg svg{width:32px;height:32px;color:#fff}
#gio .tm{font-size:56px;font-weight:600;letter-spacing:-.03em;line-height:1.1}
#gio details summary{padding:0}#gio details p{padding-block:4px}`;
document.head.append(css);
const D=document.createElement('dialog');D.id='gio';D.setAttribute('aria-labelledby','gio-t');document.body.append(D);
let pag=null,err='',tocco=0,veglia=null,orol=null;
// Schermata: t titolo, c contenuto, f tasti in basso, k classe (pas = da passare a qualcuno), m centrata
const mostra=({t,c='',f='',k='',m=false},fermo)=>{const y=fermo?D.querySelector('.gc')?.scrollTop:0,fo=fermo&&document.activeElement?.dataset?.g?[document.activeElement.dataset.g,document.activeElement.dataset.v]:null;
 D.className=k;const g=pag||M.p?.g;D.innerHTML=`<div class="gt"><span>${GIOCHI[g].n}</span>${T('esci','Esci')}</div><div class="gc${m?' m':''}">${t?`<h2 id="gio-t" tabindex="-1">${t}</h2>`:''}${c}</div><div class="gf">${f}</div>`;
 if(fermo){D.querySelector('.gc').scrollTop=y;if(fo)[...D.querySelectorAll('[data-g]')].find(b=>b.dataset.g===fo[0]&&b.dataset.v===fo[1])?.focus({preventScroll:true})}
 else{tocco=Date.now();D.querySelector('h2')?.focus({preventScroll:true})}};
const disegna=fermo=>{if(pag)mostra(prepara(),fermo);else if(M.p)mostra(S[M.p.g](M.p),fermo)};
const avanti=()=>{salva();disegna()};
const sveglio=async()=>{try{if(D.open&&!document.hidden)veglia=await navigator.wakeLock?.request('screen')}catch{}};
const apri=()=>{if(!D.open)D.showModal();sveglio();disegna()};
D.addEventListener('close',()=>{ferma();veglia?.release?.().catch(()=>{});veglia=null;pag=null;salva();const h=document.getElementById('gio-pagina');if(h)h.outerHTML=pagina()});
document.addEventListener('visibilitychange',()=>{if(!D.open)return;if(document.hidden){if(M.p?.g==='bom'&&M.p.f==='via'){ferma();M.p.f='pronti';avanti()}}else sveglio()});

/* ---------- Pagina dei giochi ---------- */
const riga=k=>`<button class="fm" data-g="gioco" data-v="${k}"><span class="row sp"><span><strong>${GIOCHI[k].n}</strong><span class="dim" style="display:block">${GIOCHI[k].d}${GIOCHI[k].min>2?` Da ${GIOCHI[k].min} persone in su.`:''}</span></span>${freccia}</span></button>`;
const pagina=()=>`<div id="gio-pagina">${M.p&&M.p.f!=='fine'&&GIOCHI[M.p.g].min?`<section><div class="row sp" style="min-height:52px"><span>Partita a ${GIOCHI[M.p.g].n} in corso</span>${T('riprendi','Riprendi','lnk')}</div></section>`:''}
<section><div class="row hd"><h2 class="g">Con un segreto</h2></div>${riga('imp')}${riga('lup')}</section>
<section><div class="row hd"><h2 class="g">Si parte subito</h2></div>${['pref','nhm','chi','ov','bom'].map(riga).join('')}</section>
<section><div class="row hd"><h2 class="g">Impostazioni</h2></div><button type="button" role="switch" class="row sp" style="width:100%;min-height:56px;padding-block:10px;border-top:1px solid var(--line);border-radius:0" aria-checked="${!!O().sp}" data-g="spinte"><span>Domande spinte<span class="dim" style="display:block">Solo tra adulti. Chi non vuole rispondere salta.</span></span><span class="sw"></span></button></section></div>`;

/* ---------- Chi gioca e opzioni ---------- */
const lupiOk=n=>n<7?1:n<11?2:3,lupiMax=n=>Math.max(1,(n-1)>>1);
const inter=(k,t,d='')=>`<button type="button" role="switch" aria-checked="${!!O()[k]}" data-g="opz" data-v="${k}"><span>${t}${d?`<span class="dim" style="display:block">${d}</span>`:''}</span><span class="sw"></span></button>`;
const passo=(k,t,v,mx)=>`<div><span>${t}</span><span class="st">${T('meno','−','',`data-v="${k}" aria-label="Meno" ${v<=1?'disabled':''}`)}<b>${v}</b>${T('piu','+','',`data-v="${k}" aria-label="Più" ${v>=mx?'disabled':''}`)}</span></div>`;
const nLupi=n=>Math.min(O().lupi||lupiOk(n),lupiMax(n)),nImp=n=>Math.min(O().imp,lupiMax(n));
function prepara(){const g=pag,G=GIOCHI[g],o=O(),A=attivi(),n=A.length,off=M.nomi.length-n,manca=G.min-n;
 const op=g==='imp'?`<h3>Regole</h3><div class="gl">${passo('imp','Impostori',nImp(n),lupiMax(n))}<label><span>Parole</span><select data-o="cat"><option value="">Miste</option>${Object.keys(PAR).map(k=>`<option ${o.cat===k?'selected':''}>${k}</option>`).join('')}</select></label>${inter('ind','Aiuta l’impostore','Gli dice di che genere è la parola')}</div>`:
 g==='lup'?`<h3>Chi conduce la notte?</h3><div class="seg">${[['tel','Il telefono'],['nar','Uno di noi']].map(([k,t])=>T('modo',t,'',`data-v="${k}" aria-pressed="${o.modo===k}"`)).join('')}</div><p class="dim">${o.modo==='tel'?'Giocate tutti: di notte il telefono fa il giro e ognuno sceglie in segreto.':'Il narratore tiene il telefono e legge ad alta voce. Non metterlo nell’elenco dei giocatori.'}</p><h3>Ruoli</h3><div class="gl">${passo('lupi','Lupi',nLupi(n),lupiMax(n))}${inter('v','Veggente','Scopre chi è un lupo')}${inter('g','Guardia','Protegge una persona ogni notte')}${inter('m','Medium','Scopre se chi è andato al rogo era un lupo')}</div>`:'';
 return{t:'Chi gioca?',c:`<p class="dim">${G.r}</p>${M.nomi.length?`<div class="gn">${M.nomi.map((x,i)=>T('nome',esc(x.n),'',`data-v="${i}" aria-pressed="${!!x.on}"`)).join('')}</div>`:''}<form class="ga" data-f="nome"><input id="gio-n" placeholder="Aggiungi un nome" aria-label="Aggiungi un nome" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="done"><button class="gsec">Aggiungi</button></form><p class="red" role="alert" ${err?'':'hidden'}>${esc(err)}</p>${off?`<p class="dim">Tocca un nome per farlo giocare o lasciarlo fuori. ${T('pulisci','Cancella chi è fuori','lnk')}</p>`:''}${op}`,
 f:ok('inizia',manca>0?(manca===1?'Manca 1 persona':`Mancano ${manca} persone`):`Inizia in ${n}`,manca>0?'disabled':'')}}
const nuova=g=>{const A=attivi(),n=A.length,o=O();
 if(g==='imp'){const c=o.cat&&PAR[o.cat]?o.cat:pesca('cat',Object.keys(PAR)),I=mescola(A.map((_,i)=>i)).slice(0,nImp(n));return{g,f:'dai',i:0,c,w:pesca('p-'+c,PAR[c]),ind:o.ind,gio:A.map((x,i)=>({n:x,r:I.includes(i)?'i':'c',v:true})),primo:caso(n),giro:1}}
 if(g==='lup'){const r=[...Array(nLupi(n)).fill('l'),...['v','g','m'].filter(k=>o[k])];while(r.length<n)r.push('c');const m=mescola(r);return{g,f:'dai',i:0,modo:o.modo,notte:1,az:{},gio:A.map((x,i)=>({n:x,r:m[i],v:true}))}}
 if(g==='ov')return{g,f:'tocca',gio:A.map(n=>({n})),i:caso(n)};
 if(g==='bom')return{g,f:'pronti',x:pesca('bom',BOM)};
 return carta({g})};
// Con le domande spinte accese ne escono circa due su tre
const scegliT=(k,L)=>O().sp&&caso(3)?pesca('sp-'+k,SPINTE[k]):pesca(k,L);
const MAZZO={pref:PREF,nhm:NHM,chi:CHI};
const carta=p=>{p.x=scegliT(p.g,MAZZO[p.g]);p.a=p.b=0;return p};

/* ---------- Schermate comuni ---------- */
const vivi=p=>p.gio.map((x,i)=>[x,i]).filter(([x])=>x.v);
const scelte=(L,s)=>`<div class="gn">${L.map(([x,i])=>T('sc',esc(x.n),'',`data-v="${i}" aria-pressed="${s===i}"`)).join('')}</div>`;
const passa=(n,x='Gli altri non devono guardare.')=>({t:esc(n),c:`<p class="dim" style="order:-1">Passa il telefono a</p><p class="dim">${x}</p>`,f:ok('mostra','Ci sono, fammi vedere'),k:'pas',m:true});
const ancora=ok('ancora','Un’altra partita')+sec('cambia','Cambia giocatori o regole');
let conto=0;
const mmss=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;

const S={
imp(p){const G=p.gio,I=G.filter(x=>x.r==='i').map(x=>esc(x.n)),piu=I.length>1;
 if(p.f==='dai'){const x=G[p.i],y=G[p.i+1],si=x.r==='i';
  return{c:`<div class="cs"><div class="cp" aria-hidden="true"><b>${si?'Sei l’impostore':esc(p.w)}</b><span>${si?(p.ind?`Indizio: ${esc(p.c)}`:'Ascolta e bluffa')+(piu?`. Siete in ${I.length}`:''):'È la parola segreta'}</span></div><button type="button" class="cv" data-carta aria-describedby="gio-c"><span class="cd">Tocca a</span><h2 id="gio-t">${esc(x.n)}</h2><span class="cd cg" id="gio-c"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>Tieni il dito sulla card e tirala su. Quando lo togli si richiude.</span></button></div>`,f:ok('nascondi',y?`Passa il telefono a ${esc(y.n)}`:'Tutti pronti, si gioca',p.visto?'':'disabled'),k:'pas'}}
 if(p.f==='gioca')return{t:`Inizia ${esc(G[p.primo].n)}`,c:`<p class="big">Uno alla volta, dite una parola legata a quella segreta.</p><p class="dim">Fate uno o due giri, poi discutete e votate. ${piu?`Gli impostori all’inizio erano ${I.length}.`:'L’impostore è uno solo.'}</p>`,f:ok('voto','Votiamo')+sec('svela','Svela tutto'),m:true};
 if(p.f==='voto')return{t:'Chi è l’impostore?',c:`<p class="dim">Votate per alzata di mano e toccate chi ha preso più voti.</p>${scelte(vivi(p),p.s)}`,f:ok('elimina','Conferma',p.s==null?'disabled':'')+sec('torna','Torniamo a parlare')};
 if(p.f==='esito'){const x=G[p.s],si=x.r==='i',N=G.filter(y=>y.v&&y.r==='i').length;
  return{t:si?`${esc(x.n)} era un impostore`:`${esc(x.n)} non era un impostore`,c:`<p class="big">${si?(N?`Ne ${N===1?'resta ancora uno':`restano ancora ${N}`}.`:'Ultima possibilità: se indovina la parola, vince lo stesso. L’ha indovinata?'):'Esce dal gioco e non può più parlare. '+(N>1?'Gli impostori sono ancora tra voi.':'L’impostore è ancora tra voi.')}</p>`,f:si&&!N?ok('indo','Sì, l’ha indovinata','data-v="1"')+sec('indo','No, ha sbagliato','data-v=""'):ok('giro','Un altro giro')+sec('svela','Svela tutto'),m:true}}
 return{t:p.vince==='i'?(piu?'Vincono gli impostori':'Vince l’impostore'):p.vince==='c'?'Vince il gruppo':'Ecco com’era',c:`<div class="gl"><div><span class="dim">La parola</span><b>${esc(p.w)}</b></div><div><span class="dim">${piu?'Gli impostori':'L’impostore'}</span><b>${elenco(I)}</b></div></div>`,f:ancora,m:true}},

lup(p){const G=p.gio,tel=p.modo==='tel',V=vivi(p);
 if(p.f==='dai'){const x=G[p.i];if(!p.ap)return passa(x.n);const c=G.filter((y,i)=>y.r==='l'&&i!==p.i).map(y=>esc(y.n));
  return{t:R[x.r][0],c:`<p class="big">${x.r==='l'&&!c.length?R.l[1].replace(' con gli altri lupi',''):R[x.r][1]}</p>${x.r==='l'&&G.filter(y=>y.r==='l').length>1?`<p>Con te: <strong>${elenco(c)}</strong>.</p>`:''}`,f:ok('nascondi','Ho visto, nascondi'),m:true}}
 if(p.f==='sera')return{t:`Notte ${p.notte}`,c:`<p class="big">${tel?'Il telefono fa il giro. Quando arriva a te, scegli e passalo.':p.notte===1?'Il telefono va al narratore. Gli altri chiudono gli occhi.':'Tutti chiudono gli occhi.'}</p><p class="dim">${tel?'Tutti toccano qualcosa, anche chi non ha poteri: così non si capisce chi è chi. Vietato parlare.':'Da qui in poi lo schermo lo guarda solo chi conduce.'}</p>`,f:ok('notte','Comincia la notte'),k:'pas',m:true};
 if(p.f==='notte'&&tel){const[x,i]=V[p.i];if(!p.ap)return passa(x.n,'È notte: nessuno parla.');const r=x.r,s=p.az[i];
  if(s!=null){const y=G[s];return r==='v'?{t:y.r==='l'?`${esc(y.n)} è un lupo`:`${esc(y.n)} non è un lupo`,c:'<p class="dim">Di giorno puoi usarlo, ma se ti scopri i lupi ti cercheranno.</p>',f:ok('nascondi','Ho visto, nascondi'),m:true}:{t:'Fatto',c:`<p class="big">${r==='l'?`Hai scelto ${esc(y.n)}.`:r==='g'?`Stanotte proteggi ${esc(y.n)}.`:`Sospetti di ${esc(y.n)}.`}</p>`,f:ok('nascondi','Nascondi e passa'),m:true}}
  const L=r==='l'?V.filter(([y])=>y.r!=='l'):r==='g'?V.filter(([,j])=>j!==p.prot):V.filter(([,j])=>j!==i),al=r==='l'?V.filter(([y,j])=>y.r==='l'&&p.az[j]!=null).map(([y,j])=>`${esc(y.n)} ha scelto ${esc(G[p.az[j]].n)}.`):[];
  return{t:{l:'Chi vuoi sbranare?',v:'Di chi vuoi sapere?',g:'Chi proteggi?',m:'Di chi sospetti?',c:'Di chi sospetti?'}[r],c:`${al.length?`<p>${al.join(' ')} Se non siete d’accordo vince chi ha più voti, e in parità decide l’ultimo lupo.</p>`:''}${r==='m'?`<p>${p.rogo==null?(p.notte===1?'Nessuno è ancora andato al rogo.':'Ieri nessuno è andato al rogo.'):`${esc(G[p.rogo].n)} ${G[p.rogo].r==='l'?'era':'non era'} un lupo.`}</p>`:''}${r==='c'||r==='m'?'<p class="dim">Questa scelta non cambia la partita: serve a non farti riconoscere.</p>':r==='g'?'<p class="dim">Puoi scegliere anche te, ma non chi hai protetto la notte scorsa.</p>':''}${scelte(L,p.s)}`,f:ok('scegli','Conferma',p.s==null?'disabled':'')}}
 if(p.f==='notte'){const r=p.ch[p.i],n=R[r][0],v=V.filter(([y])=>y.r===r),su=v.length>0,L=r==='l'?V.filter(([y])=>y.r!=='l'):r==='g'?V.filter(([,j])=>j!==p.prot):V.filter(([y])=>y.r!=='v'),piu=G.filter(x=>x.r==='l').length>1;
  const dire={l:piu?'Lupi, aprite gli occhi. Chi volete sbranare?':'Lupo, apri gli occhi. Chi vuoi sbranare?',v:'Veggente, apri gli occhi. Di chi vuoi sapere?',g:'Guardia, apri gli occhi. Chi proteggi stanotte?',m:'Medium, apri gli occhi. Ti dico se chi è andato al rogo era un lupo.'}[r];
  const giu=`«${r==='l'&&piu?'Lupi, chiudete':n+', chiudi'} gli occhi.»`,s=p.az[r];
  if(r==='m'||!su||s!=null)return{t:!su?'Aspetta qualche secondo':r==='m'?(p.rogo==null?'Nessuno è andato al rogo':G[p.rogo].r==='l'?'Era un lupo: pollice giù':'Non era un lupo: pollice su'):r==='v'?(G[s].r==='l'?'È un lupo: pollice giù':'Non è un lupo: pollice su'):esc(G[s].n),c:`${!su||r==='m'?`<p class="big">«${dire}»</p>`:''}<p>${!su?`Chi aveva questo ruolo non è più in gioco. Chiama lo stesso, per non farlo capire.`:r==='m'?(p.rogo==null?'Fai segno di no con la testa.':`Si parla di ${esc(G[p.rogo].n)}. Rispondi solo con il gesto.`):r==='v'?`Si parla di ${esc(G[s].n)}. Rispondi solo con il gesto.`:'Scelta segnata.'}</p><p class="big">Poi leggi: ${giu}</p>`,f:ok('chiama','Avanti'),m:true};
  return{t:`«${dire}»`,c:`<p class="dim">${n==='Lupo'&&piu?'Lupi':n}: ${elenco(v.map(([y])=>esc(y.n)))}. Tocca la persona che ti indicano.</p>${scelte(L,p.s)}`,f:ok('scegli','Conferma',p.s==null?'disabled':'')}}
 if(p.f==='alba')return{t:p.morto==null?'Nessuna vittima':esc(G[p.morto].n),c:`<p class="dim" style="order:-1">${p.morto==null?'È l’alba':'È l’alba. I lupi hanno sbranato'}</p><p class="big">${p.morto==null?'Stanotte il villaggio si è salvato.':'Esce dal gioco senza dire che ruolo aveva.'}</p>`,f:ok('giorno','Si discute'),m:true};
 if(p.f==='giorno')return{t:'Chi sono i lupi?',c:`<p class="tm" data-t>${mmss(Math.max(0,Math.ceil((p.t-Date.now())/1e3)))}</p><p>Discutete, accusate, difendetevi. Restano in gioco ${V.length} persone: ${elenco(V.map(([y])=>esc(y.n)))}.</p>${tel?'':ruoli(p)}`,f:ok('voto','Andiamo al voto'),m:true};
 if(p.f==='voto')return{t:'Chi va al rogo?',c:`<p class="dim">Votate per alzata di mano e toccate chi ha preso più voti. In parità, nessuno.</p>${scelte(V,p.s)}`,f:ok('elimina','Conferma',p.s==null?'disabled':'')+sec('nessuno','Nessuno')};
 if(p.f==='esito')return{t:p.rogo==null?'Nessuno va al rogo':`${esc(G[p.rogo].n)} va al rogo`,c:`<p class="big">${p.rogo==null?'I lupi ringraziano.':'Esce dal gioco senza dire che ruolo aveva.'} La partita continua.</p>`,f:ok('sera','Cala la notte'),m:true};
 return{t:p.vince==='l'?(G.filter(x=>x.r==='l').length>1?'Vincono i lupi':'Vince il lupo'):'Vince il villaggio',c:`<p>${p.ultimo}</p><div class="gl">${G.map(x=>`<div><span>${esc(x.n)}</span><b${x.r==='l'?' class="red"':''}>${R[x.r][0]}</b></div>`).join('')}</div>`,f:ancora}},

pref(p){const n=p.a+p.b,q=(k,t)=>T('conta',`<span>${esc(t)}</span><span class="dim">${n?`${p[k]} ${p[k]===1?'voto':'voti'}`:''}</span>`,'',`data-v="${k}"`);
 return{t:'Preferiresti…',c:`<div class="gp">${q('a',p.x[0])}${q('b',p.x[1])}</div><p class="dim">Toccate una risposta per ogni voto. Chi è in minoranza si deve spiegare.</p>`,f:ok('altra','Prossima'),m:true}},
nhm(p){return{t:'Non ho mai…',c:`<p class="big gq">${esc(p.x)}</p><p class="dim">Chi invece l’ha fatto alza la mano. Il gruppo può chiedere i dettagli.</p>`,f:ok('altra','Prossima'),m:true}},
chi(p){return{t:'Chi è più probabile che…',c:`<p class="big gq">${esc(p.x)}?</p><p class="dim">Contate fino a tre e indicate tutti insieme.</p>`,f:ok('altra','Prossima'),m:true}},
ov(p){const n=esc(p.gio[p.i].n);if(p.f==='tocca')return{t:n,c:'<p class="dim" style="order:-1">Tocca a</p>',f:ok('ov','Verità','data-v="ver"')+ok('ov','Obbligo','data-v="obb"'),m:true};
 return{t:`${n}, ${p.q==='ver'?'verità':'obbligo'}`,c:`<p class="big gq">${esc(p.x)}</p>`,f:ok('turno','Fatto, a chi tocca?')+sec('ov',p.q==='ver'?'Un’altra domanda':'Un’altra prova',`data-v="${p.q}"`),m:true}},
bom(p){if(p.f==='via')return{t:esc(p.x),c:'<p class="big">Di’ una risposta e passa il telefono. Veloce!</p>',k:'pas',m:true};
 if(p.f==='bum')return{t:'Boom!',c:'<p class="big">Chi ha il telefono in mano ha perso.</p>',f:ok('altrabomba','Un’altra bomba'),k:'bum',m:true};
 return{t:esc(p.x),c:'<p class="dim" style="order:-1">Il tema è</p><p>Chi ha il telefono dice una risposta e lo passa a chi ha accanto. Non si ripete. Nessuno sa quando scoppia.</p>',f:ok('accendi','Accendi la bomba')+sec('altrabomba','Cambia tema'),m:true}}};
const ruoli=p=>`<details><summary>Vedi i ruoli</summary>${p.gio.map(x=>`<p>${esc(x.n)}: ${R[x.r][0]}${x.v?'':', fuori dal gioco'}</p>`).join('')}</details>`;

/* ---------- Regole del lupus ---------- */
const lupFine=p=>{const V=p.gio.filter(x=>x.v),l=V.filter(x=>x.r==='l').length;p.vince=!l?'c':l>=V.length-l?'l':'';return!!p.vince};
const lupAlba=p=>{const lupi=vivi(p).filter(([x])=>x.r==='l').map(([,i])=>i);let vit;
 if(p.modo==='tel'){const c={};let ult;for(const i of lupi){ult=p.az[i];c[ult]=(c[ult]||0)+1}const mx=Math.max(...Object.values(c)),T=Object.keys(c).map(Number).filter(k=>c[k]===mx);vit=T.includes(ult)?ult:T[caso(T.length)];const g=vivi(p).find(([x])=>x.r==='g');p.prot=g?p.az[g[1]]:null}
 else{vit=p.az.l;p.prot=p.az.g??null}
 p.morto=vit===p.prot?null:vit;if(p.morto!=null)p.gio[p.morto].v=false;p.f='alba';p.s=null;
 if(lupFine(p)){p.f='fine';p.ultimo=`Stanotte i lupi hanno sbranato ${esc(p.gio[p.morto].n)}.`}};
const lupRogo=(p,s)=>{p.rogo=s;p.s=null;if(s!=null)p.gio[s].v=false;p.f='esito';if(lupFine(p)){p.f='fine';p.ultimo=s==null?'Nessuno è andato al rogo.':`Ultimo rogo: ${esc(p.gio[s].n)}.`}};

/* ---------- Tempo e suoni ---------- */
let au=null;const bip=(f,d,v=.2,t='sine')=>{try{if(!au)return;const o=au.createOscillator(),g=au.createGain(),n=au.currentTime;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(au.destination);o.start(n);o.stop(n+d)}catch{}};
const suona=()=>{try{au??=new(window.AudioContext||window.webkitAudioContext)();au.resume?.()}catch{}};
const ferma=()=>{clearTimeout(orol);orol=null};
const miccia=(fine,tot)=>{const r=fine-Date.now();if(!D.open||M.p?.f!=='via')return;if(r<=0){bip(70,.9,.6,'sawtooth');navigator.vibrate?.(600);M.p.f='bum';return avanti()}bip(880,.05,.15,'square');orol=setTimeout(()=>miccia(fine,tot),Math.min(r,Math.max(180,900*r/tot)))};
setInterval(()=>{const p=M.p,e=D.open&&p?.f==='giorno'&&D.querySelector('[data-t]');if(!e)return;const s=Math.max(0,Math.ceil((p.t-Date.now())/1e3)),x=s?mmss(s):'Tempo scaduto';if(e.textContent!==x){e.textContent=x;if(!s)bip(520,.6)}},250);

/* ---------- Tasti ---------- */
const A={
 gioco(v){if(GIOCHI[v].min){pag=v;err='';if(M.p&&!GIOCHI[M.p.g].min)M.p=null}else{pag=null;M.p=nuova(v);salva()}apri()},
 riprendi(){if(!M.p)return;if(M.p.modo!=='nar')M.p.ap=false;pag=null;apri()},
 spinte(){const o=O();o.sp=!o.sp;salva();document.querySelector('#gio-pagina [data-g=spinte]')?.setAttribute('aria-checked',o.sp)},
 esci(){D.close()},
 nome(v){const x=M.nomi[v];x.on=!x.on;err='';salva();disegna(true)},
 pulisci(){M.nomi=M.nomi.filter(x=>x.on);salva();disegna(true)},
 opz(v){const o=O();o[v]=!o[v];salva();disegna(true)},modo(v){O().modo=v;salva();disegna(true)},
 meno(v){pas(v,-1)},piu(v){pas(v,1)},
 inizia(){suona();M.p=nuova(pag);pag=null;avanti()},
 ancora(){const g=M.p.g;if(attivi().length<GIOCHI[g].min)return A.cambia();M.p=nuova(g);avanti()},cambia(){pag=M.p.g;err='';disegna()},
 mostra(p){M.p.ap=true;M.p.s=null;avanti()},
 nascondi(){const p=M.p;p.ap=p.visto=false;p.s=null;p.i++;
  if(p.f==='dai'&&p.i>=p.gio.length)p.f=p.g==='imp'?'gioca':'sera';else if(p.f==='notte'&&p.i>=vivi(p).length)lupAlba(p);avanti()},
 sc(v){M.p.s=M.p.s===+v?null:+v;salva();disegna(true)},
 voto(){M.p.f='voto';M.p.s=null;avanti()},torna(){M.p.f='gioca';avanti()},
 elimina(){const p=M.p;if(p.s==null)return;if(p.g==='lup'){lupRogo(p,p.s);return avanti()}
  p.gio[p.s].v=false;const V=p.gio.filter(x=>x.v),i=V.filter(x=>x.r==='i').length;p.f='esito';if(i&&i>=V.length-i){p.f='fine';p.vince='i'}avanti()},
 nessuno(){lupRogo(M.p,null);avanti()},
 giro(){const p=M.p,V=vivi(p);p.f='gioca';p.primo=V[caso(V.length)][1];p.s=null;avanti()},
 indo(v){M.p.vince=v?'i':'c';M.p.f='fine';avanti()},svela(){M.p.vince='';M.p.f='fine';avanti()},
 sera(){M.p.notte++;M.p.f='sera';avanti()},
 notte(){const p=M.p;p.f='notte';p.i=0;p.az={};p.s=null;p.ap=false;p.ch=['g','l','v','m'].filter(r=>p.gio.some(x=>x.r===r)&&!(r==='m'&&p.notte===1));avanti()},
 scegli(){const p=M.p;if(p.s==null)return;p.az[p.modo==='tel'?vivi(p)[p.i][1]:p.ch[p.i]]=p.s;p.s=null;avanti()},
 chiama(){const p=M.p;p.s=null;if(++p.i>=p.ch.length)lupAlba(p);avanti()},
 giorno(){suona();M.p.f='giorno';M.p.t=Date.now()+18e4;avanti()},
 altra(){carta(M.p);avanti()},conta(v){M.p[v]++;salva();disegna(true)},
 ov(v){const p=M.p;p.f='carta';p.q=v;p.x=scegliT(v,v==='ver'?VER:OBB);avanti()},
 turno(){const p=M.p,n=p.gio.length;p.i=(p.i+1+caso(n-1))%n;p.f='tocca';avanti()},
 accendi(){suona();M.p.f='via';avanti();const t=2e4+caso(45e3);miccia(Date.now()+t,t)},
 altrabomba(){M.p.x=pesca('bom',BOM);M.p.f='pronti';avanti()}};
const pas=(k,d)=>{const n=attivi().length,v=k==='lupi'?nLupi(n):nImp(n);O()[k]=Math.max(1,Math.min(lupiMax(n),v+d));salva();disegna(true)};
// Un doppio tocco non deve scoprire la schermata della persona dopo
const FERMI=['sc','conta','nome','opz','modo','meno','piu','pulisci','esci'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b||b.disabled)return;if(D.contains(b)&&!FERMI.includes(b.dataset.g)&&Date.now()-tocco<400)return;A[b.dataset.g]?.(b.dataset.v)});
D.addEventListener('submit',e=>{e.preventDefault();const n=D.querySelector('#gio-n').value.trim().replace(/\s+/g,' ');if(!n)return;const x=M.nomi.find(o=>o.n.toLowerCase()===n.toLowerCase());err='';if(x?.on)err=`${x.n} c’è già. Aggiungi l’iniziale del cognome.`;else if(x)x.on=true;else M.nomi.push({n,on:true});salva();disegna(true);const i=D.querySelector('#gio-n');if(err)i.value=n;i.focus()});
D.addEventListener('change',e=>{if(e.target.dataset.o){O()[e.target.dataset.o]=e.target.value;salva()}});

// La card dell'impostore: segue il dito verso l'alto e ricade appena lo si toglie
let dito=null;
const alza=(c,y)=>{const h=c.offsetHeight,d=Math.max(-h*.7,Math.min(0,y));c.style.transform=d?`translateY(${d}px)`:'';if(d<-h*.45&&M.p&&!M.p.visto){M.p.visto=true;salva();const b=D.querySelector('.gf .ok');if(b)b.disabled=false}};
const cala=()=>{const c=D.querySelector('.cv');dito=null;if(!c)return;c.classList.remove('su');c.style.transform='';D.querySelector('.cp').setAttribute('aria-hidden','true')};
D.addEventListener('pointerdown',e=>{const c=e.target.closest('.cv');if(!c||dito||e.button)return;dito={id:e.pointerId,y:e.clientY,c};c.classList.add('su');try{c.setPointerCapture(e.pointerId)}catch{}});
D.addEventListener('pointermove',e=>{if(dito?.id===e.pointerId)alza(dito.c,e.clientY-dito.y)});
for(const t of['pointerup','pointercancel','lostpointercapture'])D.addEventListener(t,e=>{if(dito?.id===e.pointerId)cala()});
D.addEventListener('contextmenu',e=>{if(e.target.closest('.cv'))e.preventDefault()});
// Con la tastiera: la card resta su finché si tiene premuto Spazio o Invio
D.addEventListener('keydown',e=>{const c=e.target.closest('.cv');if(c&&/^( |Enter|ArrowUp)$/.test(e.key)){e.preventDefault();alza(c,-c.offsetHeight);D.querySelector('.cp').removeAttribute('aria-hidden')}});
D.addEventListener('keyup',e=>{if(e.target.closest('.cv'))cala()});D.addEventListener('focusout',e=>{if(e.target.closest?.('.cv'))cala()});
window.addEventListener('blur',cala);document.addEventListener('visibilitychange',cala);

window.Giochi={head:()=>'<p class="dim" style="margin-top:4px">Si gioca in gruppo con un telefono solo.</p>',main:pagina,aperto:()=>D.open};
})();
