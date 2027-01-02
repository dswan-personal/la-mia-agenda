// Giochi di gruppo con un telefono solo. Sta tutto qui: testi, regole, schermate e stile.
// index.html usa solo window.Giochi: head() e main() per la pagina, aperto() per sapere se si sta giocando.
// Nomi e partita in corso restano su questo telefono, nella chiave qui sotto, fuori dal backup.
(()=>{
const CHIAVE='mia-agenda-giochi';

/* ---------- Testi ---------- */
// Un testo per riga, divisi per gioco e categoria. «Spinte» esce solo se il tasto nella pagina dei giochi è acceso
const TESTI={
// domanda da sì o no|rilancio per continuare il discorso
rif:{
'Amicizia':`Faresti un anno di carcere al posto del tuo migliore amico?|E se fosse colpevole di qualcosa di grave?
Diresti a un amico che il suo partner lo tradisce?|E se ti avessero chiesto di stare zitto?
Perdoneresti un amico che ha parlato male di te?|E se quello che ha detto fosse vero?
Usciresti con l’ex di un tuo amico?|E se si fossero lasciati da cinque anni?
Presteresti tutti i tuoi risparmi a un amico in difficoltà?|E se sapessi che forse non te li ridarà?
Si può restare amici dopo essersi detti cose terribili?|Qual è la frase che non perdoneresti?
Un amico che senti due volte l’anno è un vero amico?|E uno che vedi tutti i giorni ma non sa niente di te?
Mentiresti alla polizia per coprire un amico?|Fino a che punto?
Diresti a un amico che sta sposando la persona sbagliata?|E se te lo chiedesse la sera prima delle nozze?
È possibile una vera amicizia tra ex?|E il nuovo partner deve accettarla?
Chiuderesti un’amicizia per le idee politiche?|Quale idea sarebbe troppo per te?
Lasceresti un partner che non piace a nessuno dei tuoi amici?|E se avessero tutti lo stesso motivo?
Un amico deve sempre dirti la verità, anche se fa male?|E quando non gliel’hai chiesta?
Ti è mai capitato di voler bene a un amico più di quanto te ne voglia lui?|Come te ne sei accorto?
Daresti un rene a un amico?|E a un amico che non senti da dieci anni?
Se un amico diventasse ricchissimo, il vostro rapporto cambierebbe?|E se il ricco fossi tu?
È giusto smettere di sentire un amico senza spiegare perché?|A te è mai successo?
Assumeresti il tuo migliore amico?|E lo licenzieresti, se lavorasse male?
Si può essere amici di qualcuno di cui non ci si fida?|Che cosa ti fa perdere la fiducia per sempre?
Hai un amico che oggi non sceglieresti più?|Che cosa vi tiene insieme?
Le amicizie nate da bambini valgono più delle altre?|O restano solo per abitudine?
Accetteresti che un amico avesse un altro migliore amico al posto tuo?|Glielo diresti?
Un segreto di un amico si può raccontare al partner?|E se il partner se ne accorge da solo?
Rinunceresti a un lavoro all’estero per restare vicino agli amici?|E loro lo farebbero per te?
Uomini e donne possono essere solo amici?|E se uno dei due in passato ha provato qualcosa?`,
'Amore e coppia':`Perdoneresti un tradimento?|E se fosse successo una volta sola, anni fa?
Vorresti sapere di essere stato tradito, se la storia va bene?|E chi dovrebbe dirtelo?
Un bacio è tradimento?|E un messaggio di troppo?
Si possono amare due persone insieme?|E dirlo a entrambe sarebbe giusto?
Lasceresti qualcuno che ami perché non vuole figli?|E se fossi tu a non volerli?
In coppia è giusto conoscere la password del telefono dell’altro?|E usarla di nascosto?
La gelosia è una prova d’amore?|Dov’è il limite?
Si può tornare insieme dopo un tradimento e fidarsi davvero?|Quanto tempo ci vuole?
Ti sposeresti senza aver mai convissuto?|E convivresti per sempre senza sposarti?
Lasceresti la tua città per amore?|E se dopo un anno finisse?
Il primo amore si dimentica?|E se tornasse domani?
È meglio stare soli che in una coppia tiepida?|Quando capisci che è diventata tiepida?
Chi guadagna di più deve pagare di più?|E decidere di più?
Un partner può chiederti di non vedere più una persona?|E se avesse ragione?
L’amore a distanza può durare?|Quanto resisteresti?
Diresti al partner una cosa che lo ferirebbe e che non scoprirebbe mai?|Lo faresti per lui o per te?
Si può amare qualcuno e scegliere lo stesso di lasciarlo?|Ti è mai successo?
Resteresti con una persona che ha smesso di prendersi cura di sé?|E se stesse attraversando un brutto periodo?
Esiste la persona giusta?|O diventa giusta con il tempo?
Dormire in stanze separate è un brutto segno?|E fare vacanze separate?
Sposeresti qualcuno che la tua famiglia non accetta?|E se dovessi scegliere?
Il sesso è indispensabile in una relazione?|E se a uno dei due non interessasse più?
Un ex può venire al tuo matrimonio?|E sedersi al tavolo degli amici?
Ti innamoreresti di una persona che non ti fa ridere?|Che cosa non può proprio mancare?
Diresti «ti amo» sapendo che l’altro non può risponderti lo stesso?|È coraggio o egoismo?`,
'Famiglia':`I genitori hanno sempre fatto del loro meglio?|Anche quando hanno sbagliato?
Un figlio deve qualcosa ai propri genitori?|E se non sono stati buoni genitori?
Leggeresti il diario o le chat di tuo figlio?|E se fossi preoccupato per lui?
Taglieresti i rapporti con un parente?|Che cosa dovrebbe fare per arrivarci?
Lasceresti il lavoro per assistere un genitore malato?|E per quanti anni?
È egoista non volere figli?|E volerli a tutti i costi?
I genitori hanno un figlio preferito?|Nella tua famiglia chi è?
Faresti crescere tuo figlio come sei cresciuto tu?|Che cosa cambieresti per prima?
È giusto dividere l’eredità in parti uguali?|Anche se uno solo si è occupato dei genitori?
Denunceresti un fratello per un reato grave?|E tua madre?
Diresti a tuo figlio che è stato adottato?|A che età?
Un genitore può essere amico di suo figlio?|O perde qualcosa?
La famiglia è quella in cui nasci?|O quella che ti scegli?
Resteresti in una coppia infelice per i figli?|I figli se ne accorgono?
Daresti il telefono a un bambino di dieci anni?|E se fosse l’unico in classe a non averlo?
Vorresti sapere tutto della giovinezza dei tuoi genitori?|Anche le cose peggiori?
I nonni devono aiutare con i nipoti?|E possono dire di no?
Uno schiaffo a un figlio può essere giusto?|Tu ne hai presi?
Hai mai provato vergogna per la tua famiglia?|E oggi la rivedi allo stesso modo?
Somigli ai tuoi genitori più di quanto vorresti?|In che cosa?
Manderesti un genitore in una casa di riposo?|E tu ci andresti?
A trent’anni è normale vivere con i genitori?|Fino a quando?
Perdoneresti un genitore che ti ha abbandonato, se tornasse?|E se tornasse perché ha bisogno?
Racconteresti ai tuoi un tuo fallimento?|Che cosa hai paura che dicano?
Ai pranzi di famiglia si può parlare di tutto?|Quale argomento li rovina sempre?`,
'Soldi e lavoro':`I soldi fanno la felicità?|Quanti ne servirebbero a te?
Faresti per sempre un lavoro che odi per tre volte il tuo stipendio?|E per dieci volte?
Se vincessi dieci milioni, continueresti a lavorare?|Che cosa faresti il secondo anno?
Restituiresti una borsa con cinquantamila euro?|E se fossero di uno spacciatore?
È giusto che un calciatore guadagni più di un chirurgo?|Chi dovrebbe deciderlo?
Diresti ai tuoi amici quanto guadagni?|Perché ci imbarazza così tanto?
Accetteresti una promozione che spettava a un collega?|E glielo diresti?
Chi nasce ricco ha dei meriti?|E chi nasce povero e ce la fa?
Lavorare tanto è un vanto?|O vuol dire che qualcosa non va?
Denunceresti il tuo capo se facesse qualcosa di illegale?|E se perdessi il posto?
È giusto lasciare la mancia a chi ti ha servito male?|E non lasciarla a chi è stato gentile?
Venderesti per un milione il ricordo più bello che hai?|E il più brutto lo regaleresti?
Con il merito si arriva dove si vuole?|Quanto conta la fortuna?
Un miliardario è immorale solo perché è miliardario?|E se desse via metà di tutto?
Useresti una raccomandazione per avere il lavoro dei tuoi sogni?|E se togliessi il posto a uno più bravo?
Seguire la propria passione è un buon consiglio?|Per tutti?
Pagheresti qualcuno in nero per risparmiare?|E accetteresti di essere pagato in nero?
È sbagliato lasciare un lavoro sicuro senza averne un altro?|Tu lo faresti domani?
Se nessuno lo sapesse mai, evaderesti le tasse?|Che cosa ti fermerebbe?
Presteresti soldi a un parente senza chiederli indietro?|E poi ci penseresti ogni volta che lo vedi?
Vorresti che i tuoi figli facessero il tuo lavoro?|E allora perché tu lo fai?
Il tempo vale più dei soldi?|A quanto venderesti un anno di vita?
Si può essere ambiziosi e buoni?|Conosci qualcuno che ci riesce?
Compreresti una cosa sapendo che è stata prodotta sfruttando qualcuno?|Quante ne hai già in casa?
Accetteresti di guadagnare meno per lavorare quattro giorni?|Che cosa ci faresti con il quinto?`,
'Giusto o sbagliato':`Ruberesti una medicina per salvare chi ami?|E se così mancasse a un’altra persona?
È giusto dire una bugia per non ferire qualcuno?|E se la scoprisse?
Tutti meritano una seconda possibilità?|Anche chi ha fatto del male apposta?
Sacrificheresti una persona per salvarne cinque?|E se quella persona la conoscessi?
La vendetta può essere giusta?|Ti ha mai fatto stare meglio?
Si può separare un artista dalle cose orribili che ha fatto?|Ascolti ancora qualcuno così?
Chi non fa niente davanti a un’ingiustizia è colpevole?|Quando è stata l’ultima volta che non hai fatto niente?
È giusto mangiare gli animali?|E se dovessi ucciderli tu?
Una buona azione fatta per farsi vedere vale lo stesso?|E se aiuta davvero qualcuno?
Il carcere serve a cambiare le persone?|E allora a che cosa serve?
Una persona cattiva può cambiare davvero?|Da che cosa lo capiresti?
Sei responsabile di quello che fai da ubriaco?|Allo stesso modo di quando sei sobrio?
Diresti la verità sapendo che rovinerà la vita a qualcuno?|E se tacere la rovinasse a te?
È sbagliato pensare una cosa terribile se non la fai?|Ti è mai capitato di spaventarti di un pensiero?
Fermeresti uno sconosciuto che tratta male il partner in pubblico?|E se fosse più grosso di te?
Infrangere una legge ingiusta è giusto?|Chi decide che è ingiusta?
Un malato grave deve sempre sapere la verità?|E se fosse un tuo genitore e non te l’avesse chiesto?
È giusto poter scegliere quando morire?|In quali casi?
Se nessuno potesse mai vederti, ti comporteresti bene lo stesso?|Qual è la prima cosa che faresti?
Dimenticare è più facile che perdonare?|E chi stai ancora cercando di perdonare?
È giusto giudicare una persona da quello che scriveva dieci anni fa?|E tu, che cosa cancelleresti?
Rispetti una persona solo perché è più anziana?|E se dice cose che trovi orribili?
Le buone intenzioni bastano?|E se il risultato è un disastro?
Terresti il resto sbagliato in un supermercato?|E in un negozietto di quartiere?
Esistono persone che non meritano aiuto?|Chi non aiuteresti?`,
'Il mondo e il futuro':`Metteresti al mondo un figlio oggi, con il mondo com’è?|È mai stato un momento migliore?
Si stava meglio prima dei telefoni?|Rinunceresti al tuo per un anno?
I social ci hanno reso più soli?|Che cosa ti hanno dato di buono?
Vorresti vivere duecento anni?|E se chi ami vivesse solo ottanta?
Potresti innamorarti di un’intelligenza artificiale?|E se un amico lo facesse, che cosa gli diresti?
Ti faresti operare da un robot senza un medico accanto?|E se sbagliasse meno di un medico?
Esiste vita su altri pianeti?|Dovremmo cercarla o restare nascosti?
Credi che ci sia qualcosa dopo la morte?|Vivresti in modo diverso se ne avessi la certezza?
Esiste il destino?|E allora le scelte a che cosa servono?
Il voto di una persona informata dovrebbe valere di più?|Chi stabilisce chi è informato?
Votare dovrebbe essere obbligatorio?|E chi non sa chi scegliere?
Rinunceresti alla privacy per vivere in un mondo senza crimini?|Chi controlla chi controlla?
Andresti su Marte sapendo di non tornare?|Chi ti convincerebbe a restare?
Le cose che fai tu per l’ambiente contano qualcosa?|E se nessun altro le facesse?
Una persona sola può cambiare il mondo?|Chi l’ha cambiato, in meglio o in peggio?
Cancelleresti Internet per sempre, potendo?|Che cosa ti mancherebbe per primo?
La scuola prepara alla vita?|Quale materia aggiungeresti?
Un robot che soffre avrebbe dei diritti?|Come capiresti se soffre davvero?
Vorresti sapere la data in cui finirà il mondo?|Lo diresti agli altri?
Siamo più liberi dei nostri nonni?|In che cosa lo siamo di meno?
La storia si ripete sempre?|Che cosa abbiamo imparato davvero?
Sceglieresti le caratteristiche di tuo figlio prima che nasca?|E solo per evitargli una malattia?
Si può essere felici senza essere liberi?|E liberi senza essere felici?
Le coincidenze esistono?|Qual è la più strana che ti è capitata?
Tra cent’anni qualcuno si ricorderà di noi?|Ti importa?`,
'Su di te':`Rifaresti tutte le scelte che hai fatto?|Quale cambieresti per prima?
Il te di dieci anni sarebbe fiero di te?|Che cosa gli diresti?
Mostri agli altri chi sei davvero?|Chi ti conosce meglio in questa stanza?
Ti piacerebbe avere te stesso come amico?|E come partner?
Hai più paura di fallire che di non provarci?|Che cosa non stai provando?
Ti pesa quello che gli altri pensano di te?|Il giudizio di chi conta di più?
Hai mai perso qualcuno per orgoglio?|Gli scriveresti stasera?
Sai chiedere aiuto?|Quando è stata l’ultima volta?
Stai vivendo la vita che vuoi tu?|O quella che gli altri si aspettano?
Se oggi fosse l’ultimo giorno, avresti dei rimpianti?|Quale puoi ancora sistemare?
Sei una brava persona?|Che cosa te lo fa pensare?
Hai mai finto di stare bene per mesi?|Qualcuno se n’è accorto?
Ti sei mai perdonato per la cosa peggiore che hai fatto?|Che cosa ti ha aiutato?
Riusciresti a stare un mese da solo, senza parlare con nessuno?|Che cosa scopriresti?
Vorresti sapere che cosa dicono di te quando non ci sei?|Che cosa immagini?
Sei più felice di cinque anni fa?|Che cosa è cambiato?
Hai un sogno di cui ti vergogni un po’?|Perché non lo dici mai?
Se potessi togliere un ricordo doloroso, lo faresti?|Saresti ancora la stessa persona?
Ti accontenti troppo facilmente?|In che cosa non dovresti?
Hai mai cambiato idea su una cosa importante?|Chi o che cosa ti ha convinto?
Ti fidi del tuo istinto?|Quando ti ha tradito?
Ti riconosci nelle foto di qualche anno fa?|Che cosa ti manca di quella persona?
Hai detto «ti voglio bene» a qualcuno questa settimana?|A chi dovresti dirlo?
Sei cambiato per piacere a qualcuno?|Ne è valsa la pena?
C’è una domanda che speri che nessuno ti faccia mai?|Te la senti di dire quale?`,
'E se succedesse':`Se potessi leggere nel pensiero per un giorno, lo faresti?|Da chi cominceresti?
Vorresti conoscere il tuo futuro, senza poterlo cambiare?|E se fosse bellissimo?
Premeresti un pulsante che ti dà un milione, se uno sconosciuto perdesse tutto?|E se non lo sapesse nessuno?
Tornando indietro a quindici anni con la testa di oggi, rifaresti lo stesso percorso?|Chi non incontreresti più?
Vivresti in una simulazione perfetta senza sapere che è finta?|E se lo sapessi?
Se tutti potessero vedere il tuo ultimo mese, ti andrebbe bene?|Quale giorno taglieresti?
Cambieresti vita con una persona famosa per sempre?|Con chi, e che cosa perderesti?
Se trovassi una lettera d’amore del tuo partner per un’altra persona, scritta prima di te, la leggeresti?|E poi glielo diresti?
Se il tuo cane potesse parlare, saresti tranquillo?|Che cosa racconterebbe?
Se potessi far innamorare di te chiunque, lo faresti?|Sarebbe amore vero?
Passeresti una notte da solo in una casa abbandonata per diecimila euro?|E per mille?
Salveresti il tuo gatto prima di un quadro famosissimo?|E prima di una persona che non sopporti?
Se restassi l’ultima persona sulla Terra, continueresti a vivere come adesso?|Quale sarebbe la prima cosa che smetteresti di fare?
Se avessi la certezza di non essere scoperto, faresti qualcosa di illegale?|Che cosa?
Prenderesti una pillola che toglie per sempre la tristezza?|Che cosa perderesti insieme?
Accetteresti di rivivere tutta la tua vita identica, dall’inizio?|Quale anno sarebbe il più duro?
Se domani perdessi tutto, sapresti chi chiamare per primo?|E lui chiamerebbe te?
Daresti cinque anni della tua vita a una persona cara?|A chi, senza pensarci?
Se potessi parlare un’ora con chi non c’è più, sceglieresti subito chi?|Qual è la prima cosa che gli diresti?
Accetteresti di diventare famosissimo per una cosa ridicola?|E se ti rendesse ricco?
Se i sogni si potessero registrare, li faresti vedere a qualcuno?|Quale non mostreresti mai?
Se tutti dicessero solo la verità per un giorno, il mondo reggerebbe?|Quale frase ti farebbe più paura?
Se potessi eliminare una sola invenzione, lo faresti?|Quale?
Su una nave che affonda, cederesti il tuo posto a uno sconosciuto?|E se fosse molto più giovane di te?
Se questa serata si ripetesse all’infinito, ti andrebbe bene?|Che cosa cambieresti?`,
'Il tempo che passa':`Se sapessi di avere un solo anno, cambieresti vita domani?|E allora perché non cambiarla adesso?
La morte dà senso alla vita?|Se fossimo eterni, ci importerebbe ancora di qualcosa?
Hai già vissuto il periodo più bello della tua vita?|Te ne sei accorto mentre lo vivevi?
Hai paura di invecchiare?|Che cosa temi di perdere per primo?
Ti capita di vivere più nei ricordi che nel presente?|Quale ricordo visiti più spesso?
Se una persona cara stesse per andarsene, avresti qualcosa da dirle che non le hai mai detto?|Che cosa ti trattiene dal dirlo oggi?
Si muore davvero solo quando nessuno ci ricorda più?|Chi tieni vivo tu, parlandone?
Il dolore per una perdita finisce?|O si impara soltanto a portarlo?
Vorresti assistere al tuo funerale?|Chi ti sorprenderebbe vedere lì?
Hai mai saputo, mentre succedeva, che era l’ultima volta?|E quale ultima volta ti è sfuggita?
Il tempo guarisce tutto?|Quale ferita è rimasta uguale?
Aspetti sempre che la vita vera cominci?|Dopo che cosa dovrebbe cominciare?
Ti spaventa di più morire che non aver vissuto abbastanza?|Che cosa vorrebbe dire «abbastanza»?
Diresti addio a una persona amata, sapendo che è l’ultima volta, invece di non saperlo?|Con quali parole?
Quello che hai perso ti ha dato qualcosa?|Lo ridaresti indietro per tornare a prima?
Da vecchio, sarai contento di come hai passato quest’anno?|Quale giorno ricorderai?
Una vita breve può essere una vita completa?|Che cosa la rende completa?
Ti pesa il tempo che hai sprecato?|Era davvero sprecato?
Vorresti che chi ami morisse dopo di te?|Non è lasciargli il dolore più grande?
Hai perdonato chi se n’è andato senza salutare?|Che cosa gli chiederesti?
Tornare in un posto dell’infanzia fa bene?|O è meglio che resti com’era nella memoria?
Il bambino che eri esiste ancora da qualche parte?|Quando esce fuori?
Faresti qualcosa di importante anche se nessuno lo ricordasse?|Per chi lo faresti, allora?
Parli della morte con chi ami?|Che cosa vorresti che sapessero?
Se potessi rivedere un solo giorno, senza cambiare niente, lo faresti?|Riusciresti poi a tornare?`,
'Dentro di te':`Sei la stessa persona quando nessuno ti guarda?|Quale delle due preferisci?
C’è una parte di te che nessuno in questa stanza conosce?|Che cosa succederebbe se la mostrassi?
Hai mai fatto del male a qualcuno sapendo di farlo?|Gliel’hai mai detto?
Ti sei mai sentito solo in mezzo alle persone che ami?|Avevano modo di accorgersene?
Il tuo carattere l’hai scelto tu?|Quanto viene da quello che ti hanno fatto?
Chiedi agli altri un amore che non riesci a darti da solo?|Che cosa cerchi di sentirti dire?
Porti ancora addosso una frase che ti hanno detto da piccolo?|Oggi ci credi ancora?
Ti nascondi dietro le battute?|Che cosa diresti, se non potessi scherzare?
Hai mai invidiato la vita di qualcuno in questa stanza?|Che cosa ti manca, di quello che ha?
Ti senti mai un impostore nella tua vita?|Che cosa hai paura che scoprano?
Hai costruito un muro dopo che ti hanno ferito?|Chi è rimasto fuori senza colpa?
Se smettessi di essere utile agli altri, ti amerebbero lo stesso?|Chi, sicuramente?
Sei più severo con te stesso che con chiunque altro?|Diresti a un amico quello che dici a te?
Hai mai scambiato la paura per prudenza?|Che cosa ti è costato?
Stai aspettando delle scuse che non arriveranno?|Riusciresti a lasciar perdere senza?
Ti sei mai vergognato di essere felice mentre un altro stava male?|È giusto trattenersi?
Il tuo lato peggiore ti ha mai salvato?|In che modo?
Sai che cosa vuoi davvero?|O sai solo che cosa non vuoi?
Hai mai perso te stesso per tenere qualcuno?|Come ti sei ritrovato?
Se potessi incontrare la persona che saresti potuto diventare, vorresti farlo?|Che cosa ti rimprovererebbe?
Ti è più facile dare che ricevere?|Che cosa ti mette a disagio nel ricevere?
Hai mai desiderato che qualcuno insistesse a chiederti «come stai»?|Che cosa avresti risposto?
Si può conoscere fino in fondo sé stessi?|Che cosa hai scoperto di te troppo tardi?
La rabbia che provi è spesso tristezza?|Per che cosa?
Se ti togliessero lavoro, amici e aspetto, resterebbe qualcosa che sei tu?|Che cosa?`,
'Amare e lasciare andare':`Si può amare qualcuno senza capirlo?|E lasciarlo libero di non farsi capire?
Amare vuol dire anche accettare che l’altro stia meglio senza di te?|Ci sei mai riuscito?
Hai mai amato l’idea di una persona più della persona?|Quando te ne sei accorto?
Si può odiare qualcuno che si ama ancora?|Quale dei due sentimenti finisce prima?
Resti legato a qualcuno solo perché sa chi eri?|E a chi sei oggi, chi ci tiene?
Un amore finito è un amore fallito?|Che cosa ti è rimasto di buono?
Ti sei mai lasciato amare meno di quanto meritavi?|Perché ti sembrava abbastanza?
Il perdono si deve a chi ce lo chiede?|E se lo chiede solo per stare meglio lui?
Si può voler bene a chi ci ha fatto del male?|È debolezza o forza?
Hai mai fatto soffrire qualcuno pur di non dire la verità?|La verità avrebbe fatto più male?
Vorresti che un tuo ex leggesse tutto quello che pensi di lui oggi?|Che cosa lo stupirebbe?
Si può essere gelosi del passato di qualcuno?|Che cosa ci toglie, davvero?
C’è una persona a cui pensi ancora e che non lo sa?|Cambierebbe qualcosa, se lo sapesse?
Amare tanto espone a farsi distruggere: ne vale la pena?|Lo rifaresti sapendo già come finisce?
Chi ti ha amato di più lo sa, quanto è stato importante?|Glielo hai detto in tempo?
Si può smettere di amare con la volontà?|E cominciare?
Preferiresti essere capito che essere amato?|Da chi ti senti capito?
Lasciar andare qualcuno è una forma d’amore?|O una scusa per non lottare?
Hai mai chiesto a qualcuno di restare?|È servito?
Le persone che entrano nella nostra vita per poco contano meno?|Chi ti ha cambiato in poche ore?
Diresti a tua madre o a tuo padre la cosa per cui ce l’hai ancora con loro?|Che cosa speri che rispondano?
Hai mai capito tardi quanto qualcuno ti volesse bene?|Da quale gesto?
Si può essere felici con qualcuno e sentire che manca qualcosa?|Manca a lui o a te?
Accetteresti di essere dimenticato da chi ami, se servisse a farlo stare bene?|Resteresti a guardare da lontano?
Il silenzio tra due persone è sempre un problema?|Con chi riesci a stare zitto senza disagio?`,
'Il senso delle cose':`La vita ha un senso?|O siamo noi a doverglielo dare?
Preferiresti una verità che ti distrugge a una bugia che ti rende felice?|Ne hai mai scelta una?
Si può essere felici sapendo che altri soffrono?|Quanto ti è lecito dimenticartene?
Il male esiste?|O esistono solo persone ferite?
Siamo davvero liberi di scegliere?|Quale tua scelta era già scritta da come sei cresciuto?
Soffrire rende migliori?|O è una cosa che ci raccontiamo?
La felicità è uno scopo giusto per una vita?|Che cosa metteresti al suo posto?
Se nascendo altrove avresti creduto in altro, le tue idee sono davvero tue?|Quale hai scelto da solo?
Credi in qualcosa che non puoi dimostrare?|Che cosa cambierebbe se fosse falso?
Esiste un gesto del tutto disinteressato?|Qual è il più vicino che hai visto?
Una persona vale per quello che fa?|E chi non può fare più niente?
Se nessuno ti avesse mai visto fare del bene, lo avresti fatto lo stesso?|E la volta in cui non l’hai fatto?
È più importante essere giusti che essere buoni?|Quando le due cose si sono scontrate?
Avresti il coraggio di chi ha detto no quando tutti dicevano sì?|O ti piace solo pensarlo?
Nati in un’altra epoca, avremmo accettato cose che oggi ci fanno orrore?|Quale nostra abitudine farà orrore a chi verrà?
Tutto quello che succede ha un motivo?|Lo diresti a chi ha appena perso qualcuno?
Si può vivere bene senza credere in niente?|A che cosa ti aggrappi quando va male?
Hai reso migliore la vita di qualcuno?|Te l’ha mai detto?
Bisogna toccare il fondo per cambiare davvero?|Che cosa ha fatto cambiare te?
Se la tua vita fosse un libro, ti interesserebbe leggerlo?|Quale capitolo salteresti?
La bellezza può salvare qualcuno?|Quale canzone, luogo o persona ha salvato te?
Avere tutto toglierebbe il gusto di desiderare?|Che cosa vuoi solo perché non puoi averlo?
Sapere di più rende più felici?|Che cosa vorresti non aver mai saputo?
L’essere umano è buono per natura?|Che cosa hai visto che te lo fa pensare?
Se qualcuno ti dicesse adesso che stai bene così come sei, gli crederesti?|Chi vorresti che te lo dicesse?`},
pref:{
'Assurde':`Poter volare, ma solo a un metro da terra|Essere invisibile, ma solo quando nessuno ti guarda
Cantare ogni volta che parli|Ballare ogni volta che cammini
Avere la testa grande il doppio|Avere la testa grande la metà
Combattere contro cento galline|Combattere contro una gallina alta due metri
Guidare solo in retromarcia|Camminare solo all’indietro
Avere tre braccia|Avere tre gambe
Parlare sempre in rima|Parlare sempre urlando
Il teletrasporto, ma arrivi nudo|La macchina del tempo, ma solo andata
Un cane che parla|Un gatto che ti obbedisce
Avere le dita al posto dei capelli|Avere i capelli al posto delle dita
Starnutire coriandoli|Piangere aranciata
Un clone che lavora per te ma è più simpatico di te|Nessun clone e il doppio del lavoro
Vivere in una casa sottosopra|Vivere in una casa senza porte, nemmeno in bagno
Avere una colonna sonora che sentono tutti|Avere le risate registrate a ogni tua frase
Avere la voce di un cartone animato|Avere la camminata di un pinguino
Fare un duello con uno struzzo|Fare una gara di nuoto con un ippopotamo
Diventare un gatto un giorno a settimana|Diventare un neonato un’ora al giorno
Avere un pulsante per la pausa|Avere un pulsante per tornare indietro
Sudare maionese|Avere l’alito che sa sempre di pesce
Che il tuo riflesso sia in ritardo di un secondo|Che la tua ombra faccia quello che vuole
Vivere con un fantasma educato|Vivere con un coinquilino vivo ma maleducato
Avere le gambe lunghe il doppio|Avere le braccia lunghe il doppio
Dormire appeso come un pipistrello|Dormire in piedi come un cavallo
Applaudire dopo ogni frase degli altri|Inchinarti dopo ogni tua frase
Che piova solo su di te|Che il vento soffi solo contro di te
Avere un drago grande come un criceto|Avere un criceto grande come un drago
Parlare con gli animali, ma sono tutti antipatici|Parlare con le piante, ma si lamentano sempre`,
'Vita di tutti i giorni':`Avere sempre caldo|Avere sempre freddo
Perdere il telefono|Perdere il portafoglio
Non poter più usare i social|Non poter più guardare video
Arrivare sempre con un’ora di anticipo|Arrivare sempre con venti minuti di ritardo
Lavorare quattro ore al giorno tutti i giorni|Lavorare dodici ore per tre giorni
Vivere senza musica|Vivere senza film e serie
Vivere in montagna senza vicini|Vivere in centro sopra una discoteca
Avere un maggiordomo|Avere un autista
Sempre vestito elegante|Sempre in pigiama
Solo vacanze al mare|Solo vacanze in montagna
Fare solo docce gelate|Fare una doccia calda alla settimana
Avere sempre un sassolino nella scarpa|Avere sempre un calzino bagnato
Cambiare lavoro ogni mese|Fare lo stesso lavoro per tutta la vita
Svegliarti sempre alle cinque|Andare a letto sempre alle cinque
Lavare i piatti per sempre|Stirare per sempre
Non pagare più l’affitto|Non pagare più la spesa
Avere sempre il telefono al dieci per cento|Avere sempre internet lentissimo
Fare un’ora di coda ogni giorno|Fare dieci piani di scale ogni giorno
Una casa enorme in periferia|Un monolocale in pieno centro
Rispondere solo con i vocali|Rispondere solo con le telefonate
Tre giorni di ferie ogni mese|Un mese intero di ferie una volta all’anno
Non dover più dormire|Non dover più mangiare
Avere un capo antipatico e uno stipendio alto|Avere un capo simpatico e uno stipendio normale
Trovare sempre parcheggio|Trovare sempre verde al semaforo
Perdere tutte le foto|Perdere tutti i contatti
Un inverno con la neve tutti i giorni|Un’estate che non finisce mai`,
'A tavola':`Mangiare solo pizza per un anno|Non mangiare mai più pizza
Rinunciare al caffè|Rinunciare ai dolci
Mangiare un insetto|Leccare il pavimento di un treno
Rinunciare al formaggio|Rinunciare ai salumi
Rinunciare al sale|Rinunciare allo zucchero
Mangiare la pizza con l’ananas|Mangiare la carbonara con la panna
Mangiare quanto vuoi senza ingrassare|Dormire quattro ore senza sentirti stanco
Solo colazione dolce|Solo colazione salata
Bere solo acqua per tutta la vita|Bere solo bibite e mai più acqua
Cucinare tutte le sere|Lavare i piatti tutte le sere
Pasta scotta|Pasta cruda
Cenare alle sei|Cenare alle undici
Rinunciare alla pasta|Rinunciare al pane
Mangiare tutto freddo|Mangiare tutto bollente
Gelato a dicembre in montagna|Polenta ad agosto in spiaggia
Un ristorante stellato all’anno|Una pizzeria ogni venerdì
Mangiare sempre con le mani|Mangiare sempre con le bacchette
Un cucchiaio di peperoncino|Un cucchiaio di aceto
Spezzare gli spaghetti davanti a tua nonna|Mettere il ketchup sulla pasta davanti a uno chef
Mangiare lo stesso pranzo per sempre|Non mangiare mai due volte la stessa cosa
Aglio in ogni piatto|Cipolla cruda in ogni piatto
Trovare un capello nel piatto|Trovare mezzo insetto nell’insalata
Offrire la cena a tutti stasera|Farti offrire la cena e doverla ricambiare dieci volte
Dividere il conto con chi ha preso l’aragosta|Prendere tu l’aragosta e sentirti osservato
Rinunciare al Natale con i parenti|Fare il pranzo di Natale ogni domenica
Non sentire più i sapori|Non sentire più gli odori`,
'Amici e amore':`Vivere un anno senza telefono|Vivere un anno senza amici
Che i tuoi leggano tutte le tue chat|Che le legga il tuo capo
Sapere tutti i segreti dei tuoi amici|Che i tuoi amici sappiano tutti i tuoi
Restare bloccato in ascensore con il tuo ex|Restarci con il tuo peggior professore
Cena con il tuo idolo ma paghi tu|Cena con un tuo nemico ma offre lui
Mandare un messaggio alla persona sbagliata|Fare per sbaglio una videochiamata a tutta la rubrica
Essere il più simpatico|Essere il più intelligente
Abitare in una casa stregata|Abitare con i tuoi suoceri
Un matrimonio con cinquecento invitati|Un matrimonio in due
Essere il primo ad arrivare a una festa|Essere l’ultimo ad andare via
Un amico sempre in ritardo|Un amico che annulla sempre
Vincere un milione da solo|Vincere tre milioni da dividere con chi è qui
Non ricordarti i nomi|Non ricordarti le facce
Un partner geloso|Un partner che non si accorge di niente
Lasciare con un messaggio|Essere lasciato davanti a tutti
Un amore grande e breve|Un amore tranquillo e lungo
Un partner che russa|Un partner che parla nel sonno
Uscire con qualcuno scelto dai tuoi amici|Uscire con qualcuno scelto da tua madre
Un amico che dice sempre la verità|Un amico che ti dà sempre ragione
Litigare spesso e fare pace subito|Non litigare mai e tenersi tutto dentro
Un partner che cucina benissimo|Un partner che fa morire dal ridere
Andare al matrimonio del tuo ex|Invitare il tuo ex al tuo
Condividere la posizione per sempre|Condividere la password per sempre
Dimenticare l’anniversario|Ricordartelo solo tu
Un viaggio con tutto questo gruppo|Un viaggio da solo, pagato
Dire tu «ti amo» per primo e sentire «grazie»|Sentirti dire «ti amo» al primo appuntamento`,
'Scelte difficili':`Sapere come morirai|Sapere quando morirai
Tornare indietro di dieci anni|Andare avanti di dieci anni
Dire sempre quello che pensi|Non poter più dire la tua
Parlare tutte le lingue del mondo|Suonare tutti gli strumenti
Essere famoso ma odiato|Essere sconosciuto ma felice
Leggere nel pensiero|Vedere il futuro
Un viaggio nello spazio|Un viaggio in fondo all’oceano
Rifare la maturità|Rifare l’esame della patente
Vivere per sempre|Vivere due vite normali
Che ogni tua foto sia venuta male|Non avere nessuna foto
Ridere ai funerali|Piangere alle feste
Sapere sempre chi mente|Non essere mai scoperto quando menti
Restare senza benzina di notte|Restare senza batteria in una città straniera
Fare il karaoke davanti a mille persone|Fare cabaret davanti a dieci
Vivere in un film dell’orrore|Vivere in un reality
Essere ricco senza tempo libero|Avere tutto il tempo ma pochi soldi
Cambiare il passato|Conoscere il futuro
Salvare cinque sconosciuti|Salvare una persona che conosci
Perdere tutti i ricordi vecchi|Non poterne creare di nuovi
Un anno su un’isola deserta|Un anno in una stazione spaziale
Essere il migliore in una cosa sola|Essere discreto in tutto
Vivere cento anni fa|Vivere tra cento anni
Avere sempre ragione senza essere creduto|Avere torto ma con tutti dalla tua
Rinunciare ai sogni di notte|Rinunciare alle vacanze
Che tutti sappiano quanto guadagni|Che tutti sappiano cosa cerchi su internet
Dimenticare come si legge|Dimenticare come si nuota, si guida e si va in bici`,
'Dilemmi tosti':`Sapere la verità su un tradimento|Non saperla mai e vivere sereno
Essere ricordato per un errore|Non essere ricordato affatto
Rivivere il giorno più bello|Cancellare il giorno più brutto
Perdere la vista|Perdere l’udito
Dire a un amico che il partner lo tradisce|Tacere e farti scoprire che lo sapevi
Rinunciare all’amore|Rinunciare all’amicizia
Essere amato più di quanto ami|Amare più di quanto sei amato
Conoscere la data della tua morte|Conoscere quella di chi ami
Una vita breve e piena|Una vita lunga e noiosa
Avere figli che ti odiano ma felici|Avere figli che ti adorano ma infelici
Salvare il tuo cane|Salvare uno sconosciuto
Prenderti la colpa per un amico|Lasciare che un innocente paghi per lui
Essere temuto|Essere ignorato
Perdonare chi non si è scusato|Non essere mai perdonato
Vivere in un mondo senza bugie|Vivere in un mondo senza segreti
Cambiare il tuo aspetto per sempre|Cambiare il tuo carattere per sempre
Essere il peggiore in un gruppo di geni|Essere il migliore in un gruppo di incapaci
Dimenticare il tuo primo amore|Essere dimenticato da lui
Sentire tutto quello che dicono di te|Non sapere mai cosa pensano di te
Rinunciare ai ricordi dell’infanzia|Rinunciare ai ricordi degli ultimi cinque anni
Seguire sempre la testa|Seguire sempre il cuore
Scoprire che la tua vita è un sogno|Scoprire che è un programma televisivo
Avere ragione e restare solo|Dare ragione agli altri e restare in compagnia
Vedere una volta chi non c’è più|Conoscere prima chi arriverà
Non poter più chiedere scusa|Non poter più dire grazie
Essere giudicato per il tuo giorno peggiore|Essere giudicato per i tuoi pensieri
Lasciare tutto e ricominciare da zero|Non poter mai più cambiare niente
Un segreto che ti rovina la vita|Un segreto che la rovina a un altro
Non provare più dolore|Non provare più paura
Avere una seconda possibilità con una persona|Avere una seconda possibilità con una scelta
Crescere senza fratelli né amici|Crescere senza mai un momento da solo
Che i tuoi sappiano tutto di te|Sapere tutto dei tuoi`,
'Soldi e lavoro':`Duemila euro al mese senza lavorare|Diecimila lavorando sei giorni su sette
Il lavoro dei tuoi sogni pagato poco|Un lavoro odioso pagato benissimo
Un milione adesso|Tremila euro al mese per sempre
Lavorare con il tuo migliore amico|Lavorare con il tuo partner
Essere il capo odiato da tutti|Essere il dipendente che nessuno ascolta
Trovare mille euro e restituirli|Perderne mille e non dirlo a nessuno
Lavorare solo di notte|Lavorare tutti i fine settimana
Una casa di proprietà in un posto brutto|L’affitto a vita in un posto bellissimo
Prestare diecimila euro a un amico|Chiederli in prestito a lui
Diventare ricco grazie a un’idea rubata|Restare povero mentre altri si arricchiscono con la tua
Vincere alla lotteria e dirlo a tutti|Vincere e non poterlo dire a nessuno
Fallire con la tua azienda|Non averci mai provato
Un collega che ti ruba il merito|Un collega che ti dà sempre la colpa
Andare in pensione a quarant’anni con poco|Andarci a settanta con tantissimo
Un anno sabbatico senza soldi|Un anno di lavoro con stipendio triplo
Che tutti vedano il tuo conto in banca|Che tutti vedano la tua cronologia
Pagare sempre tu la cena|Non poterla mai offrire
Un’auto di lusso senza soldi per la benzina|Una vecchia utilitaria con il pieno infinito
Lavorare all’estero e tornare due volte l’anno|Non poter mai uscire dalla tua regione
Licenziare un amico|Farti licenziare al posto suo
Avere un talento che non rende niente|Fare soldi con una cosa che ti annoia
Una cena da mille euro|Cento cene da dieci
Ereditare una villa infestata|Ereditare un debito piccolo
Fare un discorso davanti a tutta l’azienda|Pulire i bagni dell’azienda per una settimana
Avere tutto gratis ma di seconda mano|Avere tutto nuovo ma a prezzo doppio
Lavorare da casa per sempre|Non poter mai lavorare da casa
Guadagnare più di tutti i tuoi amici|Guadagnare tutti la stessa cifra media
Smettere di lavorare e annoiarti|Lavorare sempre e divertirti
Spendere tutto e godertela|Risparmiare tutto e sentirti al sicuro
Rispondere al capo in vacanza|Non andare mai in vacanza`,
'Spinte':`Sesso con la luce accesa|Sesso solo al buio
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
Essere lasciato subito dopo|Addormentarti durante`},
nhm:{
'Figuracce':`mandato un messaggio alla persona sbagliata
dimenticato il nome di qualcuno mentre ci parlavo
riso nel momento peggiore
parlato male di qualcuno che mi stava sentendo
vomitato nella macchina di qualcuno
sbagliato aula, treno o matrimonio
salutato qualcuno che in realtà salutava un altro
chiamato «mamma» un professore
spinto una porta con scritto «tirare» davanti a tutti
fatto cadere un vassoio pieno
mandato uno screenshot alla persona dello screenshot
messo per sbaglio un like a una foto di anni fa
girato mezza giornata con la zip aperta
sbattuto contro una porta a vetri
confuso una persona con un’altra e continuato a parlarle
chiesto a una donna non incinta quando nasceva
parlato con il microfono spento, o acceso quando non dovevo
risposto «anche a te» al cameriere che diceva «buon appetito»
strappato i pantaloni in pubblico
cantato a squarciagola le parole sbagliate
rotto qualcosa in un negozio
inciampato sulle scale davanti a un sacco di gente
dimenticato la battuta finale di una barzelletta
fatto suonare il telefono nel momento più silenzioso
abbracciato la persona sbagliata da dietro
detto una parolaccia davanti ai suoceri`,
'Bugie e segreti':`finto di stare male per non uscire
guardato il telefono di qualcun altro di nascosto
detto «sto arrivando» quando ero ancora a casa
riciclato un regalo
dato la colpa a qualcun altro
mentito sulla mia età
rotto qualcosa a casa di altri senza dirlo
finto di aver visto un film famoso
preso una multa e nascosto la notizia
finto una telefonata per scappare
fatto finta di capire una battuta
letto una chat di gruppo e non risposto apposta
fatto un viaggio senza dirlo ai miei
aperto un pacco che non era mio
dato un nome falso
nascosto uno scontrino
fatto la spia
detto che mi piaceva un regalo orribile
finto di non essere in casa quando suonavano
gonfiato il curriculum
raccontato una storia di altri come se fosse mia
detto «ho letto le condizioni» senza averle lette
ascoltato una conversazione da dietro la porta
inventato un impegno per non vedere qualcuno
tenuto un segreto che avrei dovuto dire
detto «cinque minuti» sapendo che erano trenta`,
'Amore e cotte':`scritto a un ex dopo mezzanotte
controllato i social di un ex
bloccato qualcuno per poi sbloccarlo
avuto una cotta per un amico o un’amica
detto «ti amo» senza pensarlo
baciato qualcuno di cui non sapevo il nome
uscito con due persone nella stessa settimana
piantato qualcuno con un messaggio
pianto per amore in un luogo pubblico
avuto una cotta per un professore o una professoressa
scritto una lettera d’amore
fatto il primo passo e preso un due di picche
sparito senza dare spiegazioni
usato una frase da rimorchio imbarazzante
dimenticato un anniversario
fatto ingelosire qualcuno apposta
conosciuto qualcuno su un’app
chiesto a un amico di scrivere un messaggio al posto mio
avuto un appuntamento così brutto da scappare
tenuto un regalo di un ex
fatto finta di essere fidanzato
cancellato un messaggio e poi negato
fatto chilometri solo per vedere qualcuno
dedicato una canzone a qualcuno
avuto una cotta per un personaggio dei cartoni
dato un bacio al cinema`,
'Fuori controllo':`passato una notte in bianco per una serie
dormito sui mezzi e saltato la fermata
fatto un bagno in mare di notte
speso troppo in una sera e rimpianto tutto il mattino dopo
fatto un taglio di capelli di cui mi sono pentito
fatto un acquisto assurdo di notte
dormito più di quindici ore di fila
rubato qualcosa da un hotel
saltato la scuola di nascosto
copiato a un esame
litigato per un gioco da tavolo
urlato contro un videogioco
perso un aereo o un treno per colpa mia
dormito in macchina
scavalcato un cancello
fatto l’alba e poi una giornata di lavoro
ballato su un tavolo
imbucato una festa
perso qualcuno del gruppo durante una serata
svegliato tutta la casa rientrando
fatto un viaggio deciso il giorno prima
mangiato un kebab alle quattro del mattino
fatto l’autostop
giocato soldi e perso tutto
preso il volo, il treno o il pullman sbagliato
fatto una scommessa stupida e pagato pegno`,
'Piccole vergogne':`pianto per un film d’animazione
mangiato qualcosa caduto per terra
cantato in macchina credendo che nessuno mi vedesse
cercato il mio nome su internet
avuto paura del buio da adulto
ballato da solo davanti allo specchio
tradito la dieta il primo giorno
cambiato strada per non salutare qualcuno
registrato un vocale di più di cinque minuti
dimenticato un compleanno importante
mangiato il cibo di un coinquilino
fatto fare i compiti a qualcun altro
messo un vestito e poi restituito al negozio
creduto a una bufala e poi condivisa
indossato le mutande al contrario
parlato da solo ad alta voce per strada
riso da solo per una cosa di anni prima
annusato un vestito per capire se era pulito
messo i vestiti sporchi dentro l’armadio
provato un discorso davanti allo specchio
saltato la doccia per più di due giorni
mangiato direttamente dalla pentola
finito un barattolo di crema in un giorno
guardato una serie di nascosto da chi la guardava con me
usato il telefono in bagno per più di mezz’ora
parlato con un animale come se mi rispondesse`,
'Cose rare':`vinto più di cento euro al gioco
visto l’alba e il tramonto nello stesso giorno senza dormire in mezzo
parlato con una persona famosa
dormito in una tenda sotto la pioggia
viaggiato da solo in un altro Paese
fatto un discorso davanti a più di cento persone
guidato per più di otto ore in un giorno
mangiato qualcosa senza sapere che cosa fosse, e continuato
trovato dei soldi per terra e cercato il proprietario
salvato un animale
cambiato una ruota
fatto da testimone a un matrimonio
passato un Capodanno da solo
preso un aereo senza bagaglio
visto un fantasma, o creduto di vederlo
recitato su un palco
dormito in aeroporto
donato il sangue
nuotato dove non si toccava e avuto paura
litigato con uno sconosciuto per un parcheggio
chiamato i soccorsi per qualcun altro
fatto più di trenta chilometri a piedi in un giorno
finito una partita a Monopoly
letto un libro intero in un giorno
passato un giorno intero senza telefono
vinto una coppa o una medaglia
scritto una canzone o una poesia
assaggiato il cibo del cane o del gatto
sbagliato casa ed entrato in quella di un altro
incontrato qualcuno del mio paese dall’altra parte del mondo
ricevuto un regalo da uno sconosciuto
fatto un sogno che poi è successo davvero`,
'Da confessare':`tifato perché un amico si lasciasse
votato qualcosa o qualcuno solo per non litigare
fatto pace solo perché mi serviva un favore
provato invidia per la felicità di un amico
cancellato una foto perché un altro era venuto meglio
dato un consiglio sbagliato apposta
lasciato che qualcuno si prendesse la colpa al posto mio
fatto finta di non ricordare una promessa
pensato di sparire e ricominciare da un’altra parte
letto un diario non mio
sperato che annullassero un appuntamento che avevo proposto io
fatto un regalo solo per ricevere qualcosa in cambio
detto «non sono arrabbiato» mentre lo ero moltissimo
raccontato il segreto di un amico
continuato una relazione solo per abitudine
finto di essere felice per qualcuno
preso il merito di un lavoro non mio
fatto piangere qualcuno e non chiesto scusa
rifiutato un invito dicendo la verità: non avevo voglia
fatto una cosa solo per poterla pubblicare
mentito al medico
cambiato opinione per piacere a qualcuno
tenuto il resto sbagliato senza dirlo
fatto ascoltare un vocale privato ad altri
pensato «ho sbagliato persona» durante una storia
evitato qualcuno per non restituirgli dei soldi
finto di dormire per non parlare
controllato la posizione di qualcuno
rimpianto un «no» per anni
lasciato una mancia misera e scappato via`,
'Spinte':`fatto sesso al primo appuntamento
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
lasciato casa di qualcuno prima che si svegliasse`},
chi:{
'Disastri':`si perda con il navigatore acceso
bruci la pasta
creda a una truffa online
inciampi davanti a tutti
perda il telefono stasera
sbagli volo
si presenti alla festa il giorno sbagliato
dimentichi il proprio compleanno
arrivi in ritardo al proprio matrimonio
chiuda le chiavi dentro casa
allaghi il bagno
rompa qualcosa entro mezzanotte
mandi un messaggio alla persona sbagliata
lasci il telefono nel frigo
finisca la benzina in autostrada
tamponi una macchina ferma
si addormenti al cinema
lavi i bianchi con un calzino rosso
perda i bagagli
dia fuoco alla cucina
confonda il sale con lo zucchero
cada dalla sedia
prenda tre multe in un giorno
si chiuda in bagno e resti bloccato
si scotti il primo giorno di mare
parta senza valigia`,
'Tra dieci anni':`diventi famoso
si sposi per primo
si trasferisca all’estero
diventi milionario
diventi milionario e perda tutto
adotti dieci gatti
viva fino a cent’anni
diventi sindaco
molli tutto per aprire un bar sulla spiaggia
finisca in un film
abbia più figli
viva ancora con i genitori
scriva un libro
si sposi tre volte
faccia il giro del mondo
viva in una casa in campagna con le galline
diventi il capo di tutti
finisca in politica
apra un ristorante
non sia cambiato per niente
diventi vegano
abbia la casa più ordinata
faccia lo stesso lavoro di oggi
racconti ancora le stesse storie
corra una maratona
vada in pensione per primo`,
'Stasera':`finisca al telegiornale
si addormenti per primo
mandi un vocale di dieci minuti
dica un segreto senza accorgersene
mangi l’ultima fetta senza chiedere
scriva all’ex
stia mentendo in questo momento
paghi il prossimo giro
si commuova
proponga di andare a ballare
dica «ultima e poi vado» e resti fino alle quattro
litighi per le regole del gioco
bari
guardi il telefono entro un minuto
sparisca senza salutare
faccia amicizia con uno sconosciuto
finisca a ballare su un tavolo
ordini da mangiare a mezzanotte
canti a squarciagola
voglia tornare a casa adesso
rovesci un bicchiere
faccia un discorso troppo lungo
rida fino alle lacrime
domani non si ricordi niente
convinca tutti a fare una cosa stupida
faccia più foto`,
'Carattere':`pianga guardando una pubblicità
litighi con un cameriere
non risponda ai messaggi per una settimana
rovini una sorpresa
chieda lo sconto ovunque
abbia una doppia vita
parli con le piante
tenga il broncio più a lungo
risponda al capo a tono
sappia più pettegolezzi
abbia già in mente la vendetta
si offenda per una battuta
dica «te l’avevo detto»
chieda scusa per primo
finga di sapere una cosa che non sa
dia consigli che non segue
faccia una lista per tutto
arrivi sempre in ritardo
cambi idea all’ultimo momento
spenda tutto lo stipendio in un giorno
organizzi una vacanza e poi non venga
si metta a dieta domani e la finisca domani
si iscriva in palestra e ci vada una volta
torni con un ex
si prenda una cotta per un cameriere
legga questa domanda e pensi a sé`,
'Situazioni assurde':`sopravviva a un’apocalisse zombie
muoia per primo in un film dell’orrore
vinca un reality
partecipi a un quiz e sbagli la prima domanda
scappi alla vista di un ragno
sopravviva da solo su un’isola
vinca una gara di mangiate
rapini una banca e lasci la carta d’identità
faccia amicizia con un alieno
venga scambiato per una persona famosa
finisca in prigione per un malinteso
parli nel sonno e riveli tutto
si faccia un tatuaggio di cui si pentirà
fondi una setta
diventi un supereroe con un potere inutile
venda ghiaccio al Polo Nord
faccia la spia sotto interrogatorio dopo un minuto
vinca la lotteria e perda il biglietto
diventi un meme
litighi con un piccione
si faccia adottare da una famiglia di orsi
trovi un tesoro e lo rivenda online
convinca tutti di essere un medico
si nasconda durante un’emergenza
diventi re di un’isola minuscola
rida a un funerale`,
'Spinte':`faccia sesso stasera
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
arrossisca per questa domanda`},
ver:{
'Per scaldarsi':`Qual è l’ultima cosa che hai cercato su internet?
Qual è la canzone che ascolti di nascosto?
Qual è il regalo più brutto che hai ricevuto, e da chi?
Qual è la spesa più stupida che hai fatto?
Qual è la tua paura più ridicola?
Qual è il soprannome peggiore che ti hanno dato?
Qual è il lavoro che non faresti mai?
Che voto daresti alla tua ultima settimana, e perché?
Qual è il sogno più strano che ricordi?
Qual è la cosa più infantile che fai ancora?
Qual è il film che ti fa piangere sempre?
Qual è la tua abitudine più strana?
Quanto tempo passi al telefono ogni giorno? Controlla e dillo.
Qual è l’ultima foto che hai scattato?
Che cosa compri sempre e non usi mai?
Quale cibo mangi solo quando non ti vede nessuno?
Qual è la moda che hai seguito e di cui ti vergogni?
Che cosa cancelleresti dal tuo telefono prima di prestarlo?
Qual è la tua scusa preferita per arrivare in ritardo?
In che cosa sei proprio negato?
Quale personaggio famoso ti somiglia, secondo te?`,
'Segreti e figuracce':`Qual è l’ultima bugia che hai detto?
Qual è la cosa più imbarazzante che hai fatto quest’anno?
Qual è il messaggio di cui ti sei pentito di più?
Che cosa non hai mai detto ai tuoi?
Hai mai spiato il telefono di qualcuno?
Qual è un segreto che puoi dire solo adesso?
Qual è la scusa che usi più spesso per non uscire?
Qual è la cosa peggiore che hai fatto da piccolo?
Qual è il tuo piacere di cui ti vergogni un po’?
Che cosa faresti se sapessi che nessuno lo scopre?
Qual è la bugia più grossa che hai detto a scuola o al lavoro?
Che cosa hai rotto senza mai confessarlo?
Hai mai preso qualcosa che non era tuo?
Qual è la volta in cui hai avuto più paura di essere scoperto?
Di quale tuo messaggio vocale ti vergogni di più?
Hai mai dato la colpa a un innocente?
Qual è la cosa più illegale che hai fatto? Va bene anche piccola.
Che cosa hai finto di sapere per anni?
Qual è il pettegolezzo più grosso che hai messo in giro?
Hai mai letto qualcosa che non dovevi leggere?
Qual è la figura peggiore che hai fatto davanti a un capo o a un professore?`,
'Amore':`Hai mai avuto una cotta per qualcuno che è in questa stanza?
Di chi sei stato geloso l’ultima volta?
Qual è la figura peggiore che hai fatto a un appuntamento?
Che cosa ti fa perdere subito l’interesse per qualcuno?
Quante persone hai baciato?
Torneresti mai con un tuo ex? Con chi?
Qual è la prima cosa che noti in una persona?
Com’è stato il tuo primo bacio?
Qual è la cosa più folle che hai fatto per amore?
Chi è stata la tua prima cotta?
Hai mai detto «ti amo» senza pensarlo?
Qual è il motivo più stupido per cui hai lasciato qualcuno?
Che cosa cerchi davvero in una persona?
Qual è il tuo difetto peggiore in una relazione?
Hai mai controllato i social di un ex? Quando l’ultima volta?
Qual è il messaggio più dolce che hai ricevuto?
Chi del passato vorresti risentire?
Sei mai uscito con qualcuno solo per noia?
Che cosa non perdoneresti mai?
Qual è l’appuntamento ideale per te?
Hai mai amato qualcuno senza dirglielo?`,
'Sul gruppo':`Chi qui dentro ti ha sorpreso di più quando l’hai conosciuto meglio?
Chi qui dentro chiameresti alle tre di notte?
Con chi qui dentro faresti cambio di vita per un giorno?
Chi qui dentro mente meglio?
Che cosa ti dà più fastidio nel gruppo?
Che cosa hai pensato di chi hai a destra la prima volta che l’hai visto?
A chi qui dentro presteresti mille euro?
A chi non li presteresti mai?
Chi qui dentro si veste meglio?
Con chi qui dentro non andresti mai in vacanza da solo?
Chi qui dentro avrebbe più successo da solo su un’isola?
Chi ti ha fatto ridere di più quest’anno?
Che cosa invidi a chi hai a sinistra?
Con chi qui dentro hai litigato l’ultima volta?
Chi qui dentro sa più cose di te?
A chi qui dentro devi delle scuse, anche piccole?
Chi terresti fuori da una rapina in banca?
Chi qui dentro sarebbe il coinquilino peggiore?
Qual è il ricordo più bello che hai con qualcuno di questa stanza?
Di chi qui dentro ti fidi a occhi chiusi?
Chi qui dentro dà i consigli peggiori?`,
'Profonde':`Se potessi cambiare una cosa di te, quale sarebbe?
Qual è il tuo difetto peggiore secondo te?
Qual è l’ultima volta che hai pianto?
Che cosa ti piacerebbe che gli altri capissero di te?
Qual è la cosa più coraggiosa che hai fatto?
A chi devi ancora delle scuse?
Qual è il complimento che ti ha fatto più piacere?
Di che cosa vai fiero e non lo dici mai?
Qual è la scelta che rifaresti in modo diverso?
Che cosa ti preoccupa di più in questo periodo?
Chi ti ha cambiato la vita?
Che consiglio daresti a te stesso a quindici anni?
Qual è il momento più felice che ricordi?
Che cosa ti manca di quando eri piccolo?
Che cosa vorresti saper fare e non hai mai imparato?
Quale sogno hai messo da parte?
Che cosa ti fa sentire a casa?
Qual è la critica che ti ha fatto più male?
Come vorresti essere ricordato?
Che cosa faresti domani se i soldi non contassero?
Di che cosa hai paura quando pensi al futuro?`,
'Spinte':`Qual è il posto più strano in cui hai fatto sesso?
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
Che voto ti dai a letto, da uno a dieci?`},
obb:{
'Facili':`Fai un complimento sincero a ogni persona nella stanza.
Lascia che la persona alla tua sinistra ti pettini.
Scambiati una cosa che indossi con chi hai a destra.
Prepara da bere a qualcuno scelto dal gruppo.
Metti il telefono sul tavolo: per dieci minuti non lo tocchi.
Fai il cameriere del gruppo fino al tuo prossimo turno.
Di’ l’alfabeto al contrario partendo dalla H.
Conta da cento a zero di sette in sette, finché non sbagli.
Tieni gli occhi chiusi fino al tuo prossimo turno.
Parla di te in terza persona per due turni.
Dai del lei a tutti fino al tuo prossimo turno.
Di’ tre cose belle successe oggi.
Metti la maglia al contrario fino alla fine del gioco.
Scegli un soprannome per ogni persona nella stanza.
Siediti per terra fino al prossimo turno.
Disegna chi hai di fronte in trenta secondi.
Scrivi il tuo nome con la mano sbagliata e mostralo.
Di’ uno scioglilingua tre volte di fila senza sbagliare.
Brinda a qualcuno con un discorso di tre frasi.
Fai scegliere al gruppo la prossima canzone e non lamentarti.
Rispondi «sì, capo» a chiunque ti parli per due turni.`,
'Recita':`Parla con un accento straniero fino al tuo prossimo turno.
Imita qualcuno del gruppo finché non indovinano chi è.
Fai la pubblicità di un oggetto che hai vicino.
Racconta la tua giornata come un telecronista.
Fai il verso di tre animali scelti dagli altri.
Fai una dichiarazione d’amore a una sedia.
Mima un film. Se nessuno lo indovina, ne mimi un altro.
Inventa una poesia di quattro versi su qualcuno del gruppo.
Descrivi chi hai di fronte come se fosse un vino.
Fai un discorso di ringraziamento per un premio inventato.
Convinci il gruppo in trenta secondi che la Terra è un cubo.
Racconta una barzelletta. Se nessuno ride, raccontane un’altra.
Fai le previsioni del tempo della stanza in cui siete.
Fai il venditore del mercato e vendi una scarpa.
Recita una scena drammatica con in mano una forchetta.
Fai la guida turistica del bagno di casa.
Litiga per un minuto con un oggetto che ti ha deluso.
Racconta una favola con dentro tutti i presenti.
Doppia una conversazione tra due persone della stanza.
Fai il politico in campagna elettorale: tre promesse assurde.
Racconta l’ultimo film visto come se fosse successo a te.`,
'Con il telefono':`Leggi ad alta voce l’ultimo messaggio che hai mandato.
Chiama un amico e cantagli tanti auguri.
Manda un cuore alla quinta persona della tua lista chat.
Mostra la foto più vecchia che hai sul telefono.
Fatti fare una foto in posa scelta dal gruppo.
Mostra l’ultima foto della tua galleria.
Leggi le ultime tre cose che hai cercato su internet.
Manda a un parente un messaggio con scritto solo «ho deciso».
Fai ascoltare la canzone che hai sentito di più quest’anno.
Mostra il tuo selfie peggiore.
Chiama qualcuno e parla per un minuto solo di formaggio.
Scrivi a un amico «ti ricordi cosa mi avevi promesso?» e leggi la risposta.
Manda un vocale in cui imiti una gallina a chi vuoi tu.
Fai leggere al gruppo la tua ultima nota salvata.
Mostra quante schede hai aperte nel browser.
Manda un complimento a qualcuno che non senti da mesi.
Fatti scegliere dal gruppo la foto del profilo per un giorno.
Leggi con voce teatrale l’ultimo messaggio di un gruppo di famiglia.
Mostra l’ultima cosa che hai comprato online.
Fai scrivere al vicino un messaggio a un tuo amico, poi decidi tu se mandarlo.
Mostra la tua emoji più usata e spiega perché.`,
'In movimento':`Balla senza musica per trenta secondi.
Fai venti squat contando ad alta voce.
Cammina come in passerella fino alla porta e ritorno.
Resta su una gamba sola fino al prossimo turno.
Tieni un bicchiere d’acqua sulla testa per venti secondi.
Fai dieci flessioni, o quante ne riesci.
Fai un massaggio alle spalle di chi hai a sinistra per un minuto, se vuole.
Fai cinque giri su te stesso e poi cammina dritto.
Insegna al gruppo un passo di danza inventato.
Fai la plank finché qualcuno non finisce di contare fino a trenta.
Attraversa la stanza come se il pavimento scottasse.
Fai il giro della stanza a passo di granchio.
Mima uno sport al rallentatore.
Tocca la punta dei piedi per venti secondi.
Balla un lento con un cuscino.
Fai il robot fino al tuo prossimo turno.
Cammina con un libro sulla testa fino alla cucina.
Fai la ola da solo per tre volte.
Sfida chi hai a destra a braccio di ferro.
Imita la corsa di tre persone del gruppo.
Fai una coreografia sulla prossima canzone, almeno per un ritornello.`,
'Senza vergogna':`Canta il ritornello di una canzone scelta dal gruppo.
Non parlare fino al tuo prossimo turno: solo gesti.
Fai la tua migliore faccia da foto della patente e tienila per un minuto.
Mangia un cucchiaino di una salsa scelta dal gruppo.
Fai ridere qualcuno entro un minuto senza toccarlo.
Parla solo facendo domande fino al tuo prossimo turno.
Fai indovinare una canzone solo fischiando.
Chiudi gli occhi e riconosci qualcuno toccandogli solo la mano.
Fai la statua finché qualcuno non ti fa ridere.
Saluta dalla finestra la prima persona che passa.
Canta tutto quello che dici fino al tuo prossimo turno.
Fatti truccare o disegnare un baffo da chi vuole il gruppo.
Ulula alla luna, anche se è giorno.
Racconta la tua figuraccia peggiore nei dettagli.
Lascia che il gruppo ti faccia una pettinatura e tienila per tre turni.
Ridi come un cattivo dei film per venti secondi.
Mangia un boccone senza usare le mani.
Fai il pianto di un bambino al supermercato.
Chiedi scusa in ginocchio a chi decide il gruppo, inventando il motivo.
Annusa tre oggetti a occhi chiusi e indovina che cosa sono.
Fai il verso del tuo animale ogni volta che qualcuno dice il tuo nome, per due turni.`,
'Spinte':`Leggi ad alta voce il messaggio più bollente che puoi mostrare.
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
Bacia chi vuoi, se vuole anche l’altra persona. Altrimenti offri da bere.`},
bom:{
'Facili':`Cose che si trovano in frigo
Marche di automobili
Tipi di pasta
Animali con quattro zampe
Gusti di gelato
Cose rosse
Ingredienti per la pizza
Cose che si trovano in bagno
Verdure
Parti del corpo
Mezzi di trasporto
Strumenti musicali
Cose da mettere in valigia
Animali che volano
Cose bianche
Frutti
Colori
Cose che si portano al mare
Cose che si trovano in cucina
Giochi da tavolo
Lavori
Cose che si trovano a scuola
Dolci
Cose rotonde
Vestiti`,
'Film, musica e sport':`Film visti al cinema
Cantanti italiani
Squadre di calcio
Serie TV
Sport senza palla
Cartoni animati
Supereroi e cattivi
Attori e attrici
Canzoni d’amore
Calciatori di ieri e di oggi
Film della Disney
Cantanti stranieri
Canzoni di Sanremo
Videogiochi
Programmi televisivi
Film che fanno paura
Gruppi musicali
Personaggi dei cartoni
Film di Natale
Campioni dello sport che non giocano a calcio
Canzoni dell’estate
Coppie famose
Cose che si vedono in un film d’azione
Attrezzi della palestra
Comici italiani`,
'Mondo e parole':`Città italiane con la P
Capitali
Parole che finiscono in -zione
Nomi con la M
Personaggi storici
Isole
Fiumi, laghi e mari
Parole in inglese che usiamo sempre
Regioni italiane
Città italiane con la C
Paesi dell’Europa
Paesi fuori dall’Europa
Parole che iniziano con SC
Animali con la C
Nomi con la G
Monumenti famosi
Parole che finiscono in -ino
Montagne e vulcani
Lingue
Mestieri con la P
Cose con la B che stanno in casa
Parole con la doppia Z
Città straniere
Nomi antichi
Parole romantiche`,
'Vita vera':`Scuse per arrivare in ritardo
Cose che si perdono sempre
Cose che costano troppo
Cose che si dicono al telefono
Cose che si fanno la domenica
Frasi da nonna
Cose che si fanno di nascosto
Cose che si rompono facilmente
Cose che trovi in una borsa
Cocktail
Cose che puzzano
Cose che fanno rumore
Motivi per litigare
Cose che si fanno allo specchio
Cose che si dicono a un primo appuntamento
Regali da non fare mai
Cose che danno fastidio al cinema
Cose che si dimenticano prima di partire
Scuse per non uscire
Cose che si fanno in coda
Cose che si comprano e non si usano
Frasi da capo ufficio
Cose che si trovano sotto il divano
Cose che fanno arrabbiare in macchina
Bugie che dicono tutti`}};
for(const k in TESTI)for(const c in TESTI[k])TESTI[k][c]=TESTI[k][c].split('\n').map(x=>k==='pref'||k==='rif'?x.split('|'):x);
// Impostore: parola|indizio. L'indizio lo vede solo l'impostore: deve aiutare a bluffare senza far indovinare subito
const PAROLE=`Titanic|Ghiaccio
Avatar|Blu
Il Padrino|Offerta
Matrix|Pillola
Inception|Sonno
Interstellar|Tempo
Jurassic Park|Recinto
Lo squalo|Bagnanti
Rocky|Scalinata
Il Gladiatore|Pollice
Forrest Gump|Panchina
Star Wars|Padre
Harry Potter|Cicatrice
Il Signore degli Anelli|Vulcano
Pulp Fiction|Valigetta
Fight Club|Regola
Ghostbusters|Zaino
Ritorno al futuro|Fulmine
E.T.|Bicicletta
King Kong|Grattacielo
Shrek|Cipolla
Il Re Leone|Eredità
Frozen|Guanti
Toy Story|Cameretta
Alla ricerca di Nemo|Pinna
Ratatouille|Cappello
Up|Palloncini
Cars|Pista
Mamma, ho perso l’aereo|Trappole
Pretty Woman|Shopping
Dirty Dancing|Angolo
Grease|Brillantina
Joker|Risata
Barbie|Rosa
Oppenheimer|Deserto
Top Gun|Occhiali da sole
Mission Impossible|Fune
Indiana Jones|Frusta
Pirati dei Caraibi|Bussola
Shining|Corridoio
L’esorcista|Letto
Scream|Telefono
Saw|Enigma
Django|Catena
La vita è bella|Punti
La grande bellezza|Terrazza
Perfetti sconosciuti|Eclissi
Tre uomini e una gamba|Viaggio
Fantozzi|Ragioniere
Bianco, rosso e Verdone|Elezioni
Quo vado?|Posto fisso
Amici miei|Zingarata
Il Grinch|Montagna
The Truman Show|Telecamera
Hunger Games|Arco
Twilight|Bosco
Fast & Furious|Famiglia
Wall-E|Rifiuti
La La Land|Pianoforte
Parasite|Seminterrato
Stranger Things|Lucine
La casa di carta|Tuta
Squid Game|Biglie
Breaking Bad|Camper
Game of Thrones|Inverno
Friends|Divano
Gomorra|Vele
Peaky Blinders|Berretto
Dexter|Doppia vita
Lost|Botola
Grey’s Anatomy|Ascensore
Dr. House|Bastone
The Walking Dead|Contagio
Black Mirror|Schermo
Mercoledì|Trecce
Bridgerton|Ballo
Mare fuori|Sbarre
Don Matteo|Bici
Il commissario Montalbano|Terrazzo sul mare
I Cesaroni|Bottiglieria
Boris|Set
The Office|Carta
The Big Bang Theory|Pianerottolo
How I Met Your Mother|Ombrello giallo
Prison Break|Tatuaggio
Lupin|Travestimento
The Crown|Etichetta
Narcos|Baffi
Vikings|Scudo
La signora in giallo|Macchina da scrivere
Baywatch|Rallentatore
I Simpson|Ciambella
I Griffin|Cane
South Park|Neve
Dragon Ball|Capelli
Pokémon|Collezione
One Piece|Paglia
Doraemon|Tasca
Peppa Pig|Fango
SpongeBob|Ananas
Scooby-Doo|Furgone
Holly e Benji|Campo infinito
Sailor Moon|Luna
Heidi|Capre
Leonardo da Vinci|Mancino
Napoleone|Isola
Giulio Cesare|Pugnale
Cleopatra|Naso
Cristoforo Colombo|Tre navi
Albert Einstein|Linguaccia
Galileo Galilei|Cannocchiale
Dante Alighieri|Alloro
Garibaldi|Mille
Mozart|Bambino prodigio
Van Gogh|Orecchio
Picasso|Quadrati
Michelangelo|Soffitto
Marilyn Monroe|Vento
Charlie Chaplin|Bombetta
Elvis Presley|Bacino
Michael Jackson|Guanto
Freddie Mercury|Canottiera
Madonna|Reggiseno a punta
Lady Gaga|Bistecca
Beyoncé|Diva
Taylor Swift|Braccialetti
Rihanna|Trucchi
Shakira|Fianchi
Eminem|Biondo
David Bowie|Alieno
Bob Marley|Treccine
John Lennon|Occhialini
Vasco Rossi|Cappellino
Ligabue|Emilia
Laura Pausini|Solitudine
Tiziano Ferro|Latina
Jovanotti|Ragazzo fortunato
Gianni Morandi|Mani grandi
Adriano Celentano|Molleggiato
Lucio Dalla|Caruso
Mina|Svizzera
Raffaella Carrà|Ombelico
I Måneskin|Eurofestival
Fedez|Tatuaggi
Sfera Ebbasta|Tuta firmata
Achille Lauro|Provocazione
Blanco|Fiori
Annalisa|Baci incrociati
Elodie|Coreografia
Cesare Cremonini|Vespa
Andrea Bocelli|Tenore
Luciano Pavarotti|Fazzoletto
Diego Armando Maradona|Mano
Pelé|Tre mondiali
Cristiano Ronaldo|Esultanza
Lionel Messi|Pulce
Francesco Totti|Cucchiaio
Roberto Baggio|Codino
Alessandro Del Piero|Linguaccia dopo il gol
Gianluigi Buffon|Guantoni
Zlatan Ibrahimović|Terza persona
Mario Balotelli|Cresta
Valentino Rossi|Quarantasei
Michael Schumacher|Rosso
Jannik Sinner|Carota
Roger Federer|Eleganza
Federica Pellegrini|Vasca
Usain Bolt|Saetta
Michael Jordan|Scarpe
Muhammad Ali|Farfalla
Mike Tyson|Morso
Leonardo DiCaprio|Statuetta attesa
Brad Pitt|Biondo da copertina
Johnny Depp|Bandana
Will Smith|Schiaffo
Tom Cruise|Corsa
Angelina Jolie|Labbra
Julia Roberts|Sorriso
Sylvester Stallone|Muscoli
Roberto Benigni|Sedie
Totò|Livella
Alberto Sordi|Spaghetti
Sophia Loren|Napoli
Monica Bellucci|Città di Castello
Carlo Verdone|Ipocondria
Checco Zalone|Incassi
Massimo Troisi|Bicicletta da postino
Bud Spencer|Fagioli
Steve Jobs|Dolcevita
Elon Musk|Razzi
Mark Zuckerberg|Dormitorio
Bill Gates|Finestre
Maria De Filippi|Buste
Gerry Scotti|Domande
Paolo Bonolis|Parlantina
Alessandro Borghese|Tavolata
Antonino Cannavacciuolo|Pacca
Gordon Ramsay|Urla
Chiara Ferragni|Occhio
Alberto Angela|Notte
Piero Angela|Divulgazione
Fiorello|Mattina presto
Amadeus|Festival
Regina Elisabetta|Cappellini
Lady Diana|Rosa inglese
Papa Francesco|Balcone
Barack Obama|Speranza
Che Guevara|Maglietta
Gandhi|Sale
Nelson Mandela|Prigione
Cenerentola|Ritardo
Biancaneve|Mela
Pinocchio|Legno
Peter Pan|Crescere
Cappuccetto Rosso|Cestino
Babbo Natale|Notte di lavoro
La Befana|Calza
Dracula|Aglio
Frankenstein|Bulloni
Sherlock Holmes|Pipa
James Bond|Smoking
Batman|Maggiordomo
Superman|Cabina
Spider-Man|Vicino di casa
Hulk|Pantaloncini
Iron Man|Cuore
Zorro|Segno
Robin Hood|Tasse
Tarzan|Liana
Super Mario|Tubo
Pac-Man|Fantasmi
Fortnite|Isola che si stringe
Minecraft|Blocchi
FIFA|Rivincita
Monopoly|Prigione senza processo
Uno|Cambio colore
Tombola|Fagioli sulle caselle
Briscola|Segnali
Scacchi|Orologio
Sudoku|Matita
Twister|Equilibrio
Colosseo|Anello
Torre di Pisa|Foto ridicole
Torre Eiffel|Ferro
Statua della Libertà|Fiaccola
Muraglia Cinese|Confine
Piramidi|Cammelli
Big Ben|Puntualità
Venezia|Ponti
Napoli|Caffè sospeso
Las Vegas|Fiches
Parigi|Baguette
Tokyo|Incrocio
Hollywood|Collina
Egitto|Sabbia
Islanda|Geyser
Pompei|Cenere
Gardaland|Coda
Ikea|Brugola
McDonald’s|Pagliaccio
Netflix|Password condivisa
Instagram|Filtro
TikTok|Balletto
WhatsApp|Spunte
Amazon|Pacco
Google|Risposta
Ferrari|Cavallo
Vespa|Casco
Nutella|Cucchiaino
Coca-Cola|Ricetta segreta
Lego|Piede nudo
PlayStation|Joystick
Carbonara|Pecorino
Tiramisù|Savoiardi
Sushi|Alga
Lasagne|Strati
Arancino|Discussione
Gelato|Cono
Panettone|Canditi
Kebab|Notte fonda
Popcorn|Buio
Peperoncino|Lacrime
Caffè|Moka
Spritz|Arancia
Champagne|Tappo
Anguria|Semi
Uovo|Guscio
Matrimonio|Riso
Primo appuntamento|Mani sudate
Colloquio di lavoro|Sedia
Trasloco|Scatoloni
Dentista|Bocca
Parrucchiere|Chiacchiere
Esame della patente|Specchietti
Coda in autostrada|Agosto
Riunione di condominio|Millesimi
Pranzo di Natale|Bis
Capodanno|Conto alla rovescia
Festival di Sanremo|Scale e fiori
Addio al celibato|Travestimenti
Sauna|Asciugamano
Campeggio|Zanzare
Palestra|Specchio e selfie
Discoteca|Timbro
Aeroporto|Bilancia
Ospedale|Camice
Cimitero|Silenzio
Biblioteca|Bisbiglio
Ascensore|Imbarazzo
Autogrill|Sosta
Spiaggia|Righe colorate
Luna park|Zucchero filato
Circo|Tendone
Prigione|Ora d’aria
Ombrello|Dimenticanza
Telecomando|Cuscini del divano
Specchio|Sette anni
Valigia|Rotelle
Candela|Cera
Spazzolino|Setole
Aspirapolvere|Rumore
Lavatrice|Calzino spaiato
Sveglia|Rimandare
Orologio|Polso
Portafoglio|Tasca posteriore
Chitarra|Falò
Pianoforte|Coda
Mongolfiera|Fuoco
Sottomarino|Pressione
Astronave|Oblò
Fulmine|Conto dei secondi
Arcobaleno|Pentola d’oro
Vulcano|Sonno lungo
Terremoto|Lampadario
Luna|Bandiera
Zanzara|Orecchio di notte
Pinguino|Frac
Pipistrello|Testa in giù
Camaleonte|Mimetica
Panda|Bambù
Giraffa|Collo alto
Tartaruga|Casa
Pavone|Vanità
Gallo|Alba
Unicorno|Corno
Poliziotto|Divisa
Pompiere|Palo
Astronauta|Tuta
Mago|Coniglio
Arbitro|Tasca
Bagnino|Fischietto
Tassista|Specchietto
Cameriere|Vassoio
Idraulico|Attesa
Notaio|Firma
Fantasma|Lenzuolo
Zombie|Fame
Sirena|Coda di pesce
Alieno|Rapimento
Calcio di rigore|Undici metri
Tennis|Righe bianche
Sci|Funivia
Surf|Attesa in acqua
Karaoke|Stonature
Tatuaggio|Ago
Selfie|Braccio lungo
Fidanzamento|Ginocchio
Oroscopo|Ascendente
Lotteria|Biglietto
Multa|Tergicristallo
Memento|Fotografie
Shutter Island|Faro
Il sesto senso|Freddo
American Beauty|Petali
Quasi amici|Autista
Il favoloso mondo di Amélie|Nano da giardino
Arancia meccanica|Latte
2001: Odissea nello spazio|Osso
Psycho|Doccia
Gli uccelli|Gabbia
Taxi Driver|Insonnia
Scarface|Mondo
Quei bravi ragazzi|Aglio tagliato sottile
Kill Bill|Lista
Le iene|Colori
Il silenzio degli innocenti|Chianti
Seven|Peccati
Donnie Darko|Coniglio
Her|Voce
Cast Away|Pallone
The Terminal|Passaporto
Prova a prendermi|Assegni
The Wolf of Wall Street|Penna
Whiplash|Bacchette
Il cigno nero|Piume
Black Panther|Artigli
La forma dell’acqua|Vasca da bagno
Edward mani di forbice|Siepi
Beetlejuice|Tre volte
La fabbrica di cioccolato|Biglietto
Kung Fu Panda|Ravioli
Inside Out|Emozioni
Coco|Chitarra e petali
Il pianista|Barattolo
Nuovo Cinema Paradiso|Baci tagliati
La dolce vita|Fontana
Ladri di biciclette|Manifesti
Johnny Stecchino|Banane
Non ci resta che piangere|Dogana
Lo chiamavano Trinità|Fagioli in padella
Il ciclone|Agriturismo
Smetto quando voglio|Laureati
Santa Maradona|Coinquilini
L’ultimo bacio|Trentenni
C’è ancora domani|Lettera
The Last of Us|Funghi
Chernobyl|Grafite
Westworld|Cappello bianco o nero
Sherlock|Palazzo mentale
Mad Men|Sigarette
Better Call Saul|Avvocato
House of Cards|Sguardo in camera
Suits|Memoria
The Mentalist|Tè
Colombo|Impermeabile
Happy Days|Giubbotto
Willy, il principe di Bel-Air|Spinta in piscina
Dawson’s Creek|Barca a remi
Emily in Paris|Basco
La regina degli scacchi|Pillole verdi
Romanzo criminale|Soprannomi
Suburra|Litorale
Freud|Lettino
Darwin|Fringuelli
Isaac Newton|Caduta
Nikola Tesla|Corrente
Marie Curie|Bagliore
Alan Turing|Codice
Archimede|Vasca
Pitagora|Lati
Socrate|Cicuta
Nerone|Lira
Marco Polo|Seta
Machiavelli|Fine
Casanova|Seduzione
Caravaggio|Ombra
Salvador Dalí|Orologi molli
Frida Kahlo|Sopracciglia
Andy Warhol|Barattolo di zuppa
Banksy|Bomboletta
Beethoven|Sordità
Vivaldi|Quattro
Fabrizio De André|Genova
Lucio Battisti|Bionda
Franco Battiato|Centro di gravità
Rino Gaetano|Cielo
Pino Daniele|Tazzina
Zucchero|Miele
Caparezza|Ricci
Ultimo|Classifica al contrario
Marco Mengoni|Falsetto
Mahmood|Barrio
Lazza|Cenere
Geolier|Dialetto
Marracash|Persona
Kurt Cobain|Camicia a quadri
Jimi Hendrix|Chitarra bruciata
Amy Winehouse|Eyeliner
Adele|Età
Daft Punk|Casco
Coldplay|Bracciali luminosi
Pink Floyd|Prisma
Federico Fellini|Sciarpa
Quentin Tarantino|Piedi
Alfred Hitchcock|Profilo
Stanley Kubrick|Simmetria
Paolo Villaggio|Nuvola
Renato Pozzetto|Campagna
Nanni Moretti|Vespa d’estate
Toni Servillo|Giacca gialla
Marco Pantani|Pelata
Alberto Tomba|Bomba
Pietro Mennea|Diciannove e settantadue
Andre Agassi|Parrucca
Kobe Bryant|Mamba
José Mourinho|Manette
Carlo Ancelotti|Sopracciglio
Arrigo Sacchi|Pressing
Gianluca Vacchi|Vestaglia
Miuccia Prada|Triangolo
Giorgio Armani|Blu e greige
Rita Levi-Montalcini|Capelli candidi
Margherita Hack|Gatti e stelle
Samantha Cristoforetti|Capelli all’insù
Déjà-vu|Glitch
Effetto placebo|Zucchero in pillola
Karma|Boomerang
Lunedì|Lentezza
Ora legale|Lancetta
Burocrazia|Marca da bollo
Silenzio|Neve
Nostalgia|Scatola in soffitta
Jet lag|Colazione di notte
Insonnia|Soffitto
Prurito|Contagioso
Solletico|Impossibile da soli
Singhiozzo|Spavento
Ombra|Mezzogiorno
Eco|Montagna
Miraggio|Asfalto
Origami|Gru
Labirinto|Filo
Clessidra|Capovolgere
Bussola|Magnete
Cassaforte|Orecchio attento
Semaforo|Pazienza
Rotonda|Precedenza
Scala mobile|Tenere la destra
Tapis roulant|Fermi in corsa
Metal detector|Spiccioli
Parafulmine|Tetto
Passaporto|Foto seria
Scontrino|Inchiostro che sparisce
Testamento|Ultima parola
Fototessera|Tendina
Asta|Martelletto
Asteroide|Dinosauri
Aurora boreale|Verde
Buco nero|Non si torna
Marea|Attrazione
Iceberg|Parte nascosta
Triangolo delle Bermuda|Rotta
Atlantide|Sommersa
Area 51|Divieto
Stonehenge|Solstizio
Machu Picchu|Lama
Petra|Canyon
Alcatraz|Correnti
Venere di Milo|Braccia
Gioconda|Furto
Urlo di Munch|Ponte
Sagrada Família|Lavori infiniti
Uovo di Colombo|Semplicità
Cavallo di Troia|Dono
Tallone d’Achille|Punto debole
Vaso di Pandora|Curiosità
Medusa|Sguardo
Icaro|Troppo in alto
Narciso|Riflesso
Bradipo|Fretta
Ornitorinco|Mosaico
Lucciola|Intermittenza
Mantide|Cena fatale
Salmone|Controcorrente
Cicala|Estate senza pensieri
Tardigrado|Indistruttibile
Wasabi|Naso
Tartufo|Fiuto
Liquirizia|Radice
Zafferano|Oro
Fonduta|Forchetta lunga
Pasta madre|Rinfresco
Gorgonzola|Muffa
Assenzio|Fata`.split('\n').map(x=>x.split('|'));

const R={l:['Lupo','Di notte scegli con gli altri lupi chi sbranare. Di giorno fai finta di niente.'],v:['Veggente','Ogni notte scopri se una persona è un lupo.'],g:['Guardia','Ogni notte proteggi una persona dai lupi, anche te. Non la stessa per due notti di fila.'],m:['Medium','Ogni notte scopri se la persona mandata al rogo il giorno prima era un lupo.'],c:['Contadino','Non hai poteri. Di giorno ragiona, parla e trova i lupi.']};

const GIOCHI={
 imp:{n:'L’impostore',d:'Tutti hanno la stessa parola, tranne uno.',min:3,r:'A turno ognuno dice una sola parola legata a quella segreta. L’impostore non la conosce e deve bluffare. Poi si vota.'},
 lup:{n:'Lupus in fabula',d:'I lupi si nascondono nel villaggio.',min:5,r:'Di notte i lupi sbranano qualcuno, di giorno il villaggio discute e manda al rogo un sospetto. Vince il villaggio se elimina tutti i lupi, vincono i lupi se diventano tanti quanti gli altri.'},
 rif:{n:'Sì o no?',d:'Domande che fanno riflettere e discutere.',r:'Ognuno vota sì o no, poi se ne parla. Se il discorso si spegne, toccate Rilancia.'},
 pref:{n:'Preferiresti',d:'Due scelte, una sola risposta.',r:'Ognuno sceglie. Chi è in minoranza si deve spiegare.'},
 nhm:{n:'Non ho mai',d:'Chi l’ha fatto lo ammette.',r:'Si legge la frase. Chi l’ha fatto alza la mano.'},
 chi:{n:'Chi è più probabile che…',d:'Al tre si indica qualcuno.',r:'Si legge la domanda e al tre tutti indicano una persona.'},
 ov:{n:'Obbligo o verità',d:'Il telefono sceglie a chi tocca.',min:2,r:'Il telefono sceglie a chi tocca. Se una domanda o una prova non va, si cambia.'},
 bom:{n:'La bomba',d:'Rispondi e passa il telefono prima che scoppi.',r:'Si dà una risposta sul tema e si passa il telefono. Perde chi ce l’ha in mano quando scoppia.'}};

/* ---------- Memoria ---------- */
let M={nomi:[],opz:{},mazzi:{},p:null};
try{const x=JSON.parse(localStorage.getItem(CHIAVE));if(x&&Array.isArray(x.nomi))M={...(x.mie?{mie:x.mie}:{}),nomi:x.nomi.filter(o=>o&&typeof o.n==='string'),opz:x.opz||{},mazzi:Object.fromEntries(Object.entries(x.mazzi||{}).filter(([k])=>k.includes('/'))),p:x.p&&GIOCHI[x.p.g]?x.p:null}}catch{}
const salva=()=>{try{localStorage.setItem(CHIAVE,JSON.stringify(M))}catch{}};
const O=()=>M.opz={sp:false,tema:'',no:{},imp:1,cat:'',ind:true,lupi:0,v:true,g:true,m:false,modo:'tel',...M.opz};

/* ---------- Attrezzi ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const caso=n=>Math.random()*n|0;
const mescola=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=caso(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
// Pesca senza ripetere finché il mazzo non è finito
const pesca=(k,L)=>{let m=M.mazzi[k];if(!m||m.n!==L.length||!m.l.length){const u=m?.u;m=M.mazzi[k]={n:L.length,l:mescola(L.map((_,i)=>i))};if(m.l.at(-1)===u)m.l.reverse()}m.u=m.l.pop();return L[m.u]};
// Domande scritte da chi usa l'app: {gioco: [[testo, secondo testo]]}. Stanno nei dati dell'agenda, così finiscono nel backup.
// index.html le collega con Giochi.collega; senza collegamento restano nella memoria dei giochi
const NOS='Le nostre';
let deposito={leggi:()=>M.mie||{},scrivi:o=>{M.mie=o;salva()}};
const mie=k=>(deposito.leggi()?.[k]||[]).filter(q=>q[0]&&(k!=='pref'||q[1]));
const mieScrivi=(k,L)=>{deposito.scrivi({...deposito.leggi(),[k]:L});delete M.mazzi[k+'/'+NOS];salva()};
const testi=(k,c)=>c!==NOS?TESTI[k]?.[c]||[]:mie(k).map(q=>k==='pref'||k==='rif'||k==='imp'?q:q[0]);
// Categorie di un gioco: si ricordano quelle tolte, così le nuove partono accese
const MZ={rif:['rif'],pref:['pref'],nhm:['nhm'],chi:['chi'],ov:['ver','obb'],bom:['bom']};
const tutte=k=>[...(mie(k).length?[NOS]:[]),...Object.keys(TESTI[k]).filter(c=>c!=='Spinte'||O().sp)],accese=k=>k==='rif'&&testi('rif',O().tema).length?[O().tema]:tutte(k).filter(c=>!O().no[k]?.includes(c));
const resto=(k,c)=>{const m=M.mazzi[k+'/'+c],n=testi(k,c).length;return m&&m.n===n?m.l.length:n};
// Pesca tra le categorie accese, in proporzione a quanto resta. Finite tutte, si ricomincia
const pescaC=k=>{let A=accese(k);if(!A.length)A=tutte(k);if(!A.some(c=>resto(k,c)))for(const c of A)delete M.mazzi[k+'/'+c];
 // Le nostre sono poche: una volta su quattro si pesca da lì, finché ce ne sono
 let x=caso(A.reduce((s,c)=>s+resto(k,c),0));const c=A.includes(NOS)&&resto(k,NOS)&&!caso(4)?NOS:A.find(c=>(x-=resto(k,c))<0);return{x:pesca(k+'/'+c,testi(k,c)),c}};
const pescaP=()=>{const n=testi('imp',NOS),sole=O().sole&&n.length;return sole||n.length&&resto('imp',NOS)&&!caso(4)?pesca('imp/'+NOS,n):pesca('imp/tutte',PAROLE)};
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
#gio .gt span{flex:1;font-weight:600;font-size:17px}#gio .gt button{color:#fff;font-weight:600;padding-inline:8px;margin-right:-4px;min-width:48px}#gio .gt :focus-visible{outline-color:#fff}
#gio .gc{overflow-y:auto;overscroll-behavior:contain;padding-block:20px;display:flex;flex-direction:column;gap:14px}
#gio .gc>*{flex:none}#gio .gc.m::before,#gio .gc.m::after{content:"";flex:1 1 0}#gio .gc.m::before{order:-2}
#gio .gf{padding-block:8px calc(16px + env(safe-area-inset-bottom,0px));display:grid;gap:8px}#gio .gf:empty{padding-top:0}
#gio h2{font-size:28px;font-weight:600;letter-spacing:-.02em;line-height:1.2;overflow-wrap:anywhere;outline:0}#gio h3{font-size:17px;font-weight:600;margin-top:10px}
#gio .big{font-size:26px;line-height:1.3;font-weight:500;overflow-wrap:anywhere}
#gio .ok,#gio .gsec{min-height:52px;width:100%;text-align:center;border-radius:10px;padding:10px 16px;font-weight:600}#gio .gsec{color:var(--acc);background:var(--tint)}#gio .gsec:disabled{color:var(--dim);opacity:.6}#gio .ok:disabled{background:var(--line);color:var(--dim);opacity:1}
#gio.pas,#gio.pas .gt{background:var(--top)}#gio.pas .gc,#gio.pas .gc .dim{color:#fff}#gio.pas .gc .dim{color:var(--on2)}#gio.pas .gf .ok{background:#fff;color:var(--top)}#gio.pas .gf .ok:disabled{background:#ffffff1f;color:#b5ced3}#gio.pas h2{font-size:40px}
#gio.bum,#gio.bum .gt{background:#a93219}#gio.bum .gc,#gio.bum .gc .dim{color:#fff}#gio.bum h2{font-size:64px}#gio.bum .gf .ok{background:#fff;color:#7d2310}
#gio .gn{display:flex;flex-wrap:wrap;gap:8px}#gio .gn button{padding:8px 16px;border-radius:10px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);max-width:100%;overflow-wrap:anywhere}
#gio .gn [aria-pressed=true]{background:var(--acc);color:var(--onacc);box-shadow:none;font-weight:600}
#gio .gk{opacity:.75;font-size:14px;font-weight:400;margin-left:4px}
#gio .ga{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}#gio .ga>*{grid-column:auto}#gio .ga button{padding-inline:16px;width:auto;min-height:46px}
#gio .gl{background:var(--card);border-radius:14px;padding:0 16px}#gio .gl>*{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:54px;padding-block:8px;border-radius:0}#gio .gl>*+*{border-top:1px solid var(--line)}
#gio .gl label{font-size:16px;color:inherit}#gio .gl select{width:auto;max-width:62%}#gio .gl .st{display:flex;align-items:center;gap:4px}#gio .gl .st button{width:44px;text-align:center;font-size:22px;color:var(--acc)}#gio .gl .st button:disabled{color:var(--dim);opacity:.4}#gio .gl .st b{min-width:20px;text-align:center}
:is(#gio,#gio-pagina) .sw{flex:none;width:46px;height:28px;border-radius:28px;background:var(--dim);position:relative}:is(#gio,#gio-pagina) .sw::after{content:"";position:absolute;inset:3px auto 3px 3px;width:22px;border-radius:22px;background:#fff;transition:transform .15s}:is(#gio,#gio-pagina) [aria-checked=true] .sw{background:var(--acc)}:is(#gio,#gio-pagina) [aria-checked=true] .sw::after{transform:translateX(18px);background:var(--onacc)}
#gio .gp{display:grid;gap:12px}#gio .gp button{background:var(--card);border-radius:14px;padding:22px 18px;font-size:21px;line-height:1.3;font-weight:500;min-height:128px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;overflow-wrap:anywhere}#gio .gp .dim{font-weight:400}
section+#gio-pagina{margin-top:12px}
#gio .gmf{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:0}#gio .gm{display:grid;gap:6px;font-size:15px;color:var(--ink)}#gio .gl .lnk{flex:none}#gio .gl>div>span{overflow-wrap:anywhere}
#gio .sn{grid-template-columns:1fr 1fr}#gio .sn button{min-height:88px;font-weight:600}
#gio .gq{background:var(--card);border-radius:14px;padding:24px 18px}#gio .seg{background:var(--card);margin:0}#gio .seg [aria-pressed=true]{background:var(--acc);color:var(--onacc)}
#gio .cs{flex:1 1 auto;min-height:280px;position:relative;overflow:hidden;border-radius:18px;background:#fff;color:#152023}
#gio .cp{position:absolute;inset:auto 0 0;height:66%;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:16px 20px;text-align:center}#gio .cp b{font-size:32px;line-height:1.15;letter-spacing:-.02em;overflow-wrap:anywhere}#gio .cp span{color:#5a686b}
#gio .cv{position:absolute;inset:0;width:100%;border-radius:18px;background:var(--cv,#1d6376);color:#fff;padding:24px 20px;display:flex;flex-direction:column;gap:4px;touch-action:none;-webkit-touch-callout:none;cursor:grab;transition:transform .18s ease-out;opacity:1;outline-offset:-6px;will-change:transform}#gio .cv.su{transition:none;cursor:grabbing}#gio .cv:focus-visible{outline-color:#fff}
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
D.addEventListener('close',()=>{ferma();veglia?.release?.().catch(()=>{});veglia=null;pag=null;scr='';tolta=null;err='';salva();const h=document.getElementById('gio-pagina');if(h)h.outerHTML=pagina()});
document.addEventListener('visibilitychange',()=>{if(!D.open)return;if(document.hidden){if(M.p?.g==='bom'&&M.p.f==='via'){ferma();M.p.f='pronti';avanti()}}else sveglio()});

/* ---------- Pagina dei giochi ---------- */
const riga=k=>`<button class="fm" data-g="gioco" data-v="${k}"><span class="row sp"><span><strong>${GIOCHI[k].n}</strong><span class="dim" style="display:block">${GIOCHI[k].d}${GIOCHI[k].min>2?` Da ${GIOCHI[k].min} persone in su.`:''}</span></span>${freccia}</span></button>`;
const pagina=()=>`<div id="gio-pagina">${M.p&&M.p.f!=='fine'&&GIOCHI[M.p.g].min?`<section><div class="row sp" style="min-height:52px"><span>Partita a ${GIOCHI[M.p.g].n} in corso</span>${T('riprendi','Riprendi','lnk')}</div></section>`:''}
<section><div class="row hd"><h2 class="g">Con un segreto</h2></div>${riga('imp')}${riga('lup')}</section>
<section><div class="row hd"><h2 class="g">Si parte subito</h2></div>${['rif','pref','nhm','chi','ov','bom'].map(riga).join('')}</section>
<section><div class="row hd"><h2 class="g">Impostazioni</h2></div><button type="button" role="switch" class="row sp" style="width:100%;min-height:56px;padding-block:10px;border-top:1px solid var(--line);border-radius:0" aria-checked="${!!O().sp}" data-g="spinte"><span>Domande spinte<span class="dim" style="display:block">Solo tra adulti. Chi non vuole rispondere salta.</span></span><span class="sw"></span></button></section></div>`;

/* ---------- Chi gioca e opzioni ---------- */
const lupiOk=n=>n<7?1:n<11?2:3,lupiMax=n=>Math.max(1,(n-1)>>1);
const inter=(k,t,d='')=>`<button type="button" role="switch" aria-checked="${!!O()[k]}" data-g="opz" data-v="${k}"><span>${t}${d?`<span class="dim" style="display:block">${d}</span>`:''}</span><span class="sw"></span></button>`;
const passo=(k,t,v,mx)=>`<div><span>${t}</span><span class="st">${T('meno','−','',`data-v="${k}" aria-label="Meno" ${v<=1?'disabled':''}`)}<b>${v}</b>${T('piu','+','',`data-v="${k}" aria-label="Più" ${v>=mx?'disabled':''}`)}</span></div>`;
const nLupi=n=>Math.min(O().lupi||lupiOk(n),lupiMax(n)),nImp=n=>Math.min(O().imp,lupiMax(n));
const MIE={
 rif:{v:'Aggiungi le vostre domande',t:'Le vostre domande',a:['La domanda, da sì o no','Presteresti la macchina a chiunque qui dentro?',160],b:['Rilancio, se vuoi','E se te la riportasse graffiata?',160]},
 pref:{v:'Aggiungi le vostre domande',t:'Le vostre domande',a:['Preferiresti…','Cucinare per tutti',110],b:['Oppure…','Lavare i piatti di tutti',110,1]},
 nhm:{v:'Aggiungi le vostre frasi',t:'Le vostre frasi',a:['Non ho mai…','perso le chiavi in vacanza',140]},
 chi:{v:'Aggiungi le vostre domande',t:'Le vostre domande',a:['Chi è più probabile che…','arrivi per ultimo',140]},
 ver:{v:'Aggiungi le vostre verità',t:'Le vostre verità',a:['La domanda','Qual è la tua scusa preferita?',160]},
 obb:{v:'Aggiungi i vostri obblighi',t:'I vostri obblighi',a:['La prova','Fai un brindisi in rima.',160]},
 bom:{v:'Aggiungi i vostri temi',t:'I vostri temi',a:['Il tema','Posti dove siamo stati insieme',90]},
 imp:{v:'Aggiungi le vostre parole',t:'Le vostre parole',a:['La parola segreta','Il bar sotto casa',40],b:['Indizio per l’impostore, se vuoi','Colazione',40]}};
let scr='',tolta=null;
function mieS(){const m=MIE[scr],L=mie(scr),campo=(i,[l,p,mx])=>`<label class="gm">${l}<input id="gio-q${i}" placeholder="${p}" maxlength="${mx}" autocomplete="off" enterkeyhint="${m.b&&!i?'next':'done'}"></label>`;
 return{t:m.t,c:`<form class="gmf" data-f="mie">${campo(0,m.a)}${m.b?campo(1,m.b):''}<p class="red" role="alert" ${err?'':'hidden'}>${esc(err)}</p><button class="gsec">Aggiungi</button></form>${scr==='imp'?'<p class="dim">Chi scrive le parole poi le conosce: scrivetene tante, un po’ per uno.</p>':''}${tolta?`<p role="status">Tolta. ${T('rimetti','Rimettila','lnk')}</p>`:''}${L.length?`<div class="gl">${L.map((q,i)=>`<div><span>${esc(q[0])}${q[1]?`<span class="dim" style="display:block">${scr==='pref'?'oppure: ':''}${esc(q[1])}</span>`:''}</span>${T('togli','Togli','lnk',`data-v="${i}" aria-label="Togli: ${esc(q[0])}"`)}</div>`).join('')}</div>`:'<p class="dim">Non ce ne sono ancora. Restano salvate nell’app e finiscono nel backup.</p>'}`,f:ok('fatto','Fatto')}}
const aggiungiMia=()=>{const m=MIE[scr],v=[0,1].map(i=>(D.querySelector('#gio-q'+i)?.value||'').trim().replace(/\s+/g,' ')),L=mie(scr);let i=0;tolta=null;
 if(scr==='nhm')v[0]=v[0].replace(/^non ho mai\s*(…|\.{3})?\s*/i,'');if(scr==='chi')v[0]=v[0].replace(/^chi è più probabile che\s*(…|\.{3})?\s*/i,'').replace(/\s*\?+$/,'');
 if(!v[0])err='Scrivi qualcosa prima di aggiungere.';else if(m.b?.[3]&&!v[1]){err='Serve anche la seconda scelta.';i=1}else if(L.some(q=>q[0].toLowerCase()===v[0].toLowerCase()&&(scr!=='pref'||q[1].toLowerCase()===v[1].toLowerCase())))err='Questa c’è già.';else err='';
 if(!err)mieScrivi(scr,[v[1]?v:[v[0]],...L]);disegna(true);if(err)v.forEach((x,j)=>{const e=D.querySelector('#gio-q'+j);if(e)e.value=x});D.querySelector('#gio-q'+i)?.focus()};
function prepara(){if(scr)return mieS();const g=pag,G=GIOCHI[g],o=O(),A=attivi(),n=A.length,off=M.nomi.length-n,manca=(G.min||0)-n,K=MZ[g]||[];
 const mio=k=>`<div class="gl"><button type="button" data-g="mie" data-v="${k}"><span>${MIE[k].v}</span><span class="end"><span class="dim">${mie(k).length||''}</span>${freccia}</span></button>${k==='imp'&&mie('imp').length?inter('sole','Solo le nostre parole'):''}</div>`,nos=g==='lup'?'':g==='ov'?mio('ver')+mio('obb'):mio(g);
 const cat=K.map(k=>`<h3>${{ver:'Verità',obb:'Obblighi'}[k]||'Categorie'}</h3><div class="gn">${tutte(k).map(c=>T('cat',`${c} <span class="gk">${testi(k,c).length}</span>`,'',`data-v="${k}/${c}" aria-pressed="${accese(k).includes(c)}"`)).join('')}</div>`).join(''),vuota=K.some(k=>!accese(k).length);
 if(g==='rif'){const R=(v,t,k)=>`<button type="button" data-g="tema" data-v="${v}"><span>${t}</span><span class="end"><span class="dim">${k}</span>${freccia}</span></button>`,N=tutte('rif');return{t:'Di cosa si parla?',c:`<p class="dim">${G.r}</p><div class="gl">${R('','<b>Tutte miste</b>',N.reduce((s,c)=>s+testi('rif',c).length,0))}${N.map(c=>R(c,c,testi('rif',c).length)).join('')}</div>${nos}`}}
 if(!G.min)return{t:'Di cosa si parla?',c:`<p class="dim">${G.r}</p>${cat}<p class="dim">Tocca una categoria per toglierla o rimetterla.</p>${nos}`,f:ok('inizia',vuota?'Scegli una categoria':'Inizia',vuota?'disabled':'')};
 const op=g==='imp'?`<h3>Regole</h3><div class="gl">${passo('imp','Impostori',nImp(n),lupiMax(n))}${inter('ind','Aiuta l’impostore','Gli dà un indizio, ma non troppo facile')}</div>`:
 g==='lup'?`<h3>Chi conduce la notte?</h3><div class="seg">${[['tel','Il telefono'],['nar','Uno di noi']].map(([k,t])=>T('modo',t,'',`data-v="${k}" aria-pressed="${o.modo===k}"`)).join('')}</div><p class="dim">${o.modo==='tel'?'Giocate tutti: di notte il telefono fa il giro e ognuno sceglie in segreto.':'Il narratore tiene il telefono e legge ad alta voce. Non metterlo nell’elenco dei giocatori.'}</p><h3>Ruoli</h3><div class="gl">${passo('lupi','Lupi',nLupi(n),lupiMax(n))}${inter('v','Veggente','Scopre chi è un lupo')}${inter('g','Guardia','Protegge una persona ogni notte')}${inter('m','Medium','Scopre se chi è andato al rogo era un lupo')}</div>`:cat;
 return{t:'Chi gioca?',c:`<p class="dim">${G.r}</p>${M.nomi.length?`<div class="gn">${M.nomi.map((x,i)=>T('nome',esc(x.n),'',`data-v="${i}" aria-pressed="${!!x.on}"`)).join('')}</div>`:''}<form class="ga" data-f="nome"><input id="gio-n" placeholder="Aggiungi un nome" aria-label="Aggiungi un nome" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="done"><button class="gsec">Aggiungi</button></form><p class="red" role="alert" ${err?'':'hidden'}>${esc(err)}</p>${off?`<p class="dim">Tocca un nome per farlo giocare o lasciarlo fuori. ${T('pulisci','Cancella chi è fuori','lnk')}</p>`:''}${op}${nos}`,
 f:ok('inizia',manca>0?(manca===1?'Manca 1 persona':`Mancano ${manca} persone`):vuota?'Scegli una categoria':`Inizia in ${n}`,manca>0||vuota?'disabled':'')}}
const nuova=g=>{const A=attivi(),n=A.length,o=O();
 if(g==='imp'){const[w,h='']=pescaP(),I=mescola(A.map((_,i)=>i)).slice(0,nImp(n));return{g,f:'dai',i:0,w,h,ind:o.ind,gio:A.map((x,i)=>({n:x,r:I.includes(i)?'i':'c',v:true})),primo:caso(n),giro:1}}
 if(g==='lup'){const r=[...Array(nLupi(n)).fill('l'),...['v','g','m'].filter(k=>o[k])];while(r.length<n)r.push('c');const m=mescola(r);return{g,f:'dai',i:0,modo:o.modo,notte:1,az:{},gio:A.map((x,i)=>({n:x,r:m[i],v:true}))}}
 if(g==='ov')return{g,f:'tocca',gio:A.map(n=>({n})),i:caso(n)};
 if(g==='bom')return{g,f:'pronti',...pescaC('bom')};
 return carta({g})};
const conta=k=>{const A=accese(k),n=A.reduce((s,c)=>s+testi(k,c).length,0);return[Math.max(1,n-A.reduce((s,c)=>s+resto(k,c),0)),n]};
const carta=p=>{Object.assign(p,pescaC(p.g));p.a=p.b=0;p.ril=false;p.num=conta(p.g);return p};
// Domande già viste in questa partita, con i loro voti: prima = quelle dietro, dopo = quelle davanti se si è tornati indietro
const foto=p=>({x:p.x,c:p.c,a:p.a,b:p.b,ril:p.ril,num:p.num});

/* ---------- Schermate comuni ---------- */
const vivi=p=>p.gio.map((x,i)=>[x,i]).filter(([x])=>x.v);
const scelte=(L,s)=>`<div class="gn">${L.map(([x,i])=>T('sc',esc(x.n),'',`data-v="${i}" aria-pressed="${s===i}"`)).join('')}</div>`;
const passa=(n,x='Gli altri non devono guardare.')=>({t:esc(n),c:`<p class="dim" style="order:-1">Passa il telefono a</p><p class="dim">${x}</p>`,f:ok('mostra','Ci sono, fammi vedere'),k:'pas',m:true});
const occhio=(k,p)=>{if(!p.c)return'';const[i,n]=p.num||conta(k);return`<p class="dim" style="order:-1">${p.c}. Domanda ${i} di ${n}</p>`};
const avantiIndietro=p=>ok('altra','Prossima')+sec('indietro','Torna alla precedente',p.prima?.length?'':'disabled');
const ancora=ok('ancora','Un’altra partita')+sec('cambia','Cambia giocatori o regole');
let conto=0;
const mmss=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;

const S={
imp(p){const G=p.gio,I=G.filter(x=>x.r==='i').map(x=>esc(x.n)),piu=I.length>1;
 if(p.f==='dai'){const x=G[p.i],y=G[p.i+1],si=x.r==='i';
  return{c:`<div class="cs"><div class="cp" aria-hidden="true"><b>${si?'Sei l’impostore':esc(p.w)}</b><span>${si?(p.ind&&(p.h||p.c)?`Indizio: ${esc(p.h||p.c)}`:'Ascolta e bluffa')+(piu?`. Siete in ${I.length}`:''):'È la parola segreta'}</span></div><button type="button" class="cv" data-carta aria-describedby="gio-c"><span class="cd">Tocca a</span><h2 id="gio-t">${esc(x.n)}</h2><span class="cd cg" id="gio-c"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>Tieni il dito sulla card e tirala su. Quando lo togli si richiude.</span></button></div>`,f:ok('nascondi',y?`Passa il telefono a ${esc(y.n)}`:'Tutti pronti, si gioca',p.visto?'':'disabled'),k:'pas'}}
 if(p.f==='gioca')return{t:`Inizia ${esc(G[p.primo].n)}`,c:`<p class="big">Uno alla volta, dite una parola legata a quella segreta.</p><p class="dim">Fate uno o due giri, poi discutete e votate. ${piu?`Gli impostori all’inizio erano ${I.length}.`:'L’impostore è uno solo.'}</p>`,f:ok('voto','Votiamo')+sec('svela','Svela tutto'),m:true};
 if(p.f==='voto')return{t:'Chi è l’impostore?',c:`<p class="dim">Votate per alzata di mano e toccate chi ha preso più voti.</p>${scelte(vivi(p),p.s)}`,f:ok('elimina','Conferma',p.s==null?'disabled':'')+sec('torna','Torniamo a parlare')};
 if(p.f==='esito'){const x=G[p.s],si=x.r==='i',N=G.filter(y=>y.v&&y.r==='i').length;
  return{t:si?`${esc(x.n)} era un impostore`:`${esc(x.n)} non era un impostore`,c:`<p class="big">${si?(N?`Ne ${N===1?'resta ancora uno':`restano ancora ${N}`}.`:'Ultima possibilità: se indovina la parola, vince lo stesso. L’ha indovinata?'):'Esce dal gioco e non può più parlare. '+(N>1?'Gli impostori sono ancora tra voi.':'L’impostore è ancora tra voi.')}</p>`,f:si&&!N?ok('indo','Sì, l’ha indovinata','data-v="1"')+sec('indo','No, ha sbagliato','data-v=""'):ok('giro','Un altro giro')+sec('svela','Svela tutto'),m:true}}
 return{t:p.vince==='i'?(piu?'Vincono gli impostori':'Vince l’impostore'):p.vince==='c'?'Vince il gruppo':'Ecco com’era',c:`<div class="gl"><div><span class="dim">La parola</span><b>${esc(p.w)}</b></div>${p.ind&&(p.h||p.c)?`<div><span class="dim">L’indizio</span><b>${esc(p.h||p.c)}</b></div>`:''}<div><span class="dim">${piu?'Gli impostori':'L’impostore'}</span><b>${elenco(I)}</b></div></div>`,f:ancora,m:true}},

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

rif(p){const v=(k,t)=>T('conta',`<span>${t}</span><span class="dim">${p[k]} ${p[k]===1?'voto':'voti'}</span>`,'',`data-v="${k}"`),n=p.a+p.b;
 return{c:`${occhio('rif',p)}<h2 id="gio-t" tabindex="-1" class="gq">${esc(p.x[0])}</h2><div class="gp sn">${v('a','Sì')}${v('b','No')}</div>${p.ril?`<p class="big" role="status">${esc(p.x[1])}</p>`:p.x[1]?`<div>${T('rilancia','Rilancia','lnk')}</div>`:''}<p class="dim">${n<2?'Toccate una risposta per ogni voto.':p.a===p.b?'Pari: ognuno convinca l’altra metà.':p.a&&p.b?`In minoranza c’è chi ha detto ${p.a<p.b?'sì':'no'}: parla per primo.`:'Tutti d’accordo: qualcuno provi a difendere l’altra risposta.'}</p>`,f:avantiIndietro(p),m:true}},
pref(p){const n=p.a+p.b,q=(k,t)=>T('conta',`<span>${esc(t)}</span><span class="dim">${n?`${p[k]} ${p[k]===1?'voto':'voti'}`:''}</span>`,'',`data-v="${k}"`);
 return{t:'Preferiresti…',c:`${occhio('pref',p)}<div class="gp">${q('a',p.x[0])}${q('b',p.x[1])}</div><p class="dim">Toccate una risposta per ogni voto. Chi è in minoranza si deve spiegare.</p>`,f:avantiIndietro(p),m:true}},
nhm(p){return{t:'Non ho mai…',c:`${occhio('nhm',p)}<p class="big gq">${esc(p.x)}</p><p class="dim">Chi invece l’ha fatto alza la mano. Il gruppo può chiedere i dettagli.</p>`,f:avantiIndietro(p),m:true}},
chi(p){return{t:'Chi è più probabile che…',c:`${occhio('chi',p)}<p class="big gq">${esc(p.x)}?</p><p class="dim">Contate fino a tre e indicate tutti insieme.</p>`,f:avantiIndietro(p),m:true}},
ov(p){const n=esc(p.gio[p.i].n);if(p.f==='tocca')return{t:n,c:'<p class="dim" style="order:-1">Tocca a</p>',f:ok('ov','Verità','data-v="ver"')+ok('ov','Obbligo','data-v="obb"'),m:true};
 return{t:`${n}, ${p.q==='ver'?'verità':'obbligo'}`,c:`${occhio(p.q,p).replace('Domanda',p.q==='ver'?'Domanda':'Prova')}<p class="big gq">${esc(p.x)}</p>`,f:ok('turno','Fatto, a chi tocca?')+sec('ov',p.q==='ver'?'Un’altra domanda':'Un’altra prova',`data-v="${p.q}"`),m:true}},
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
 gioco(v){pag=v;err='';if(M.p&&!GIOCHI[M.p.g].min)M.p=null;apri()},
 riprendi(){if(!M.p)return;if(M.p.modo!=='nar')M.p.ap=false;pag=null;apri()},
 spinte(){const o=O();o.sp=!o.sp;salva();document.querySelector('#gio-pagina [data-g=spinte]')?.setAttribute('aria-checked',o.sp)},
 esci(){D.close()},
 nome(v){const x=M.nomi[v];x.on=!x.on;err='';salva();disegna(true)},
 pulisci(){M.nomi=M.nomi.filter(x=>x.on);salva();disegna(true)},
 cat(v){const[k,c]=v.split('/'),N=O().no,L=N[k]||[];N[k]=L.includes(c)?L.filter(x=>x!==c):[...L,c];salva();disegna(true)},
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
 mie(v){scr=v;err='';tolta=null;disegna()},fatto(){scr='';err='';tolta=null;disegna()},
 togli(v){const L=mie(scr);tolta={i:+v,q:L[v]};err='';mieScrivi(scr,L.filter((_,i)=>i!==+v));disegna(true)},rimetti(){if(!tolta)return;const L=mie(scr);L.splice(tolta.i,0,tolta.q);tolta=null;mieScrivi(scr,L);disegna(true)},
 tema(v){O().tema=v;pag=null;M.p=nuova('rif');avanti()},rilancia(){M.p.ril=true;salva();disegna(true)},
 altra(){const p=M.p;p.prima=[...(p.prima||[]),foto(p)].slice(-100);if(p.dopo?.length)Object.assign(p,p.dopo.pop());else carta(p);avanti()},
 indietro(){const p=M.p;if(!p.prima?.length)return;(p.dopo??=[]).push(foto(p));Object.assign(p,p.prima.pop());avanti()},conta(v){M.p[v]++;salva();disegna(true)},
 ov(v){const p=M.p;p.f='carta';p.q=v;Object.assign(p,pescaC(v));avanti()},
 turno(){const p=M.p,n=p.gio.length;p.i=(p.i+1+caso(n-1))%n;p.f='tocca';avanti()},
 accendi(){suona();M.p.f='via';avanti();const t=2e4+caso(45e3);miccia(Date.now()+t,t)},
 altrabomba(){Object.assign(M.p,pescaC('bom'));M.p.f='pronti';avanti()}};
const pas=(k,d)=>{const n=attivi().length,v=k==='lupi'?nLupi(n):nImp(n);O()[k]=Math.max(1,Math.min(lupiMax(n),v+d));salva();disegna(true)};
// Un doppio tocco non deve scoprire la schermata della persona dopo
const FERMI=['togli','rimetti','cat','sc','conta','nome','opz','modo','meno','piu','pulisci','esci'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b||b.disabled)return;if(D.contains(b)&&!FERMI.includes(b.dataset.g)&&Date.now()-tocco<400)return;A[b.dataset.g]?.(b.dataset.v)});
D.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.f==='mie')return aggiungiMia();const n=D.querySelector('#gio-n').value.trim().replace(/\s+/g,' ');if(!n)return;const x=M.nomi.find(o=>o.n.toLowerCase()===n.toLowerCase());err='';if(x?.on)err=`${x.n} c’è già. Aggiungi l’iniziale del cognome.`;else if(x)x.on=true;else M.nomi.push({n,on:true});salva();disegna(true);const i=D.querySelector('#gio-n');if(err)i.value=n;i.focus()});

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

window.Giochi={head:()=>'<p class="dim" style="margin-top:4px">Si gioca in gruppo con un telefono solo.</p>',main:pagina,aperto:()=>D.open,collega:d=>{deposito=d}};
})();
