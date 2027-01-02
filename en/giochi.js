// Giochi di gruppo con un telefono solo. Sta tutto qui: testi, regole, schermate e stile.
// index.html usa solo window.Giochi: head() e main() per la pagina, aperto() per sapere se si sta giocando.
// Nomi e partita in corso restano su questo telefono, nella chiave qui sotto, fuori dal backup.
(()=>{
const CHIAVE='mia-agenda-giochi';

/* ---------- Testi ---------- */
// Un testo per riga, divisi per gioco e categoria. “Spinte” esce solo se il tasto nella pagina dei giochi è acceso
const TESTI={
rif:{
'Friendship':`Would you spend a year in prison to save your best friend from it?|What if they were guilty of something serious?
Would you tell a friend that their partner is cheating?|What if you had been asked to keep quiet?
Would you forgive a friend who talked behind your back?|What if what they said was true?
Would you date a friend’s ex?|What if they broke up five years ago?
Would you lend all your savings to a friend in trouble?|What if you might never get them back?
Is someone you talk to twice a year a real friend?|And someone you see every day who knows nothing about you?
Would you lie to the police to protect a friend?|How far would you go?
Would you tell a friend they’re marrying the wrong person?|What if they asked you the night before the wedding?
Can you stay friends after saying terrible things to each other?|Which words would you never forgive?
Do you have a friend who knows everything about you?|Is there something you’ve never told them?
Is it better to have two close friends than twenty good ones?|Who would you call at four in the morning?
Have you ever ended a friendship on purpose?|Would you do it the same way today?`,
'Love and couples':`Would you forgive someone for cheating on you?|What if it happened only once, years ago?
Should couples know each other’s phone passwords?|Is it trust or control?
Would you move to another country for love?|What if you had to leave your job?
Do you believe in love at first sight?|Has it ever happened to you?
Can you love two people at the same time?|And would you tell them?
Is it possible to be friends with an ex?|How would your partner take it?
Is jealousy a sign of love?|When does it become too much?
Would you stay with someone your family can’t stand?|What if they turned out to be right?
Should the first date be split fifty-fifty?|Does it change how you see the other person?
Is it better to have loved and lost than never loved at all?|Do you still think so right after a break-up?
Would you marry without living together first?|What would you want to know beforehand?
Can love last a lifetime?|What keeps it alive?`,
'Family':`Did your parents always do their best?|Even when they got it wrong?
Would you read your parents’ old love letters?|And let them read yours?
Should you always forgive a relative?|What can’t be forgiven, even in a family?
Would you raise your children the way you were raised?|What would you change first?
Are brothers and sisters friends for life?|Do you have to work at it?
Would you look after your parents at home when they’re old?|What if it meant changing your life?
Do you look more like your mother than your father?|Is that a compliment?
Is there a family secret you wish you’d never found out?|Or one you’d still like to know?
Should parents be their children’s friends?|Where is the line?
Would you lend money to a relative?|And ask for it back at Christmas lunch?
Can friends be a real family?|Who is in yours?
Would you tell your parents every truth about you?|What would surprise them most?`,
'Money and work':`Does money make you happy?|How much would you need?
Would you do a job you hate for twice the pay?|For how many years?
Would you keep working if you won the lottery?|What would you do on the first Monday?
Should everyone know what their colleagues earn?|Would you say yours right now?
Would you return a wallet full of cash?|What if nobody had seen you?
Would you work four days a week for less money?|What would you do with the free day?
Is it right to inherit a fortune without working?|What would you do with yours?
Would you start a business with your best friend?|What could go wrong?
Would you take your friend’s dream job if it were offered to you?|Would you tell them first?
Is it worth saving for tomorrow instead of living today?|Where do you draw the line?
Would you quit without having another job?|What would it take?
Should tips be abolished?|What if everything cost a bit more?`,
'Right or wrong':`Would you steal medicine to save someone you love?|What if another person then went without it?
Is a white lie ever the right thing?|Would you want to be told one?
Would you report a colleague who steals?|What if they really needed it?
Is it right to eat animals?|Would you eat one you had to kill yourself?
Should everyone give part of their income to those in need?|How much?
Would you read someone’s diary if you found it?|What if it were about you?
Is revenge ever fair?|Have you ever enjoyed it?
Does everyone deserve a second chance?|And a third?
Is breaking a stupid rule okay?|Who decides that it’s stupid?
Would you save five strangers instead of one friend?|Could you explain it to the five families?
Should you be able to choose when to die?|Who should have a say?
Is staying silent the same as lying?|When did you last stay silent?`,
'The world and the future':`Would you bring a child into today’s world?|Has there ever been a better time?
Would you move to Mars, knowing you’d never come back?|Who would you take with you?
Will robots do your job one day?|Would you be sorry?
Would you live in a world without phones?|What would you miss first?
Are we alone in the universe?|Which answer is scarier?
Would you want to live to two hundred?|What if everyone else did too?
Was life better fifty years ago?|For whom?
Would you give up flying for the planet?|What else would you give up?
Would you let an AI make an important choice for you?|Which one, never?
Should voting be compulsory?|And should there be a test first?
Would you like to know the date the world ends?|What would you do tomorrow?
Will people be kinder in a hundred years?|What makes you think so?`,
'About you':`Would you make all the same choices again?|Which would you change first?
Are you the person you wanted to be as a child?|What would that child say to you?
Do you find it easy to apologise?|Who do you still owe one to?
Do you care what others think of you?|Whose opinion matters most?
Could you live alone for a year?|What would you talk to?
Do you trust people straight away?|Has it cost you?
Are you happier now than five years ago?|What made the difference?
Would you like to be famous?|For what?
Do you ever pretend to be fine?|Who can always tell?
Are you proud of yourself today?|When did you last say it out loud?
Would you want a friend just like you?|What would you fight about?
Is there something you’ve always wanted to try?|What’s stopping you?`,
'What if':`If you could read minds for a day, would you?|Who would you start with?
If you could erase a memory, would you?|Would you still be you?
Would you press a button that gives you a million but takes it from a stranger?|What if you knew their name?
If you could go back to being ten, knowing what you know now, would you?|What would you do differently?
Would you swap lives with someone in this room for a week?|Who, and why?
If you could know how your story ends, would you read the last page?|And if you couldn’t change it?
Would you take a pill that removes fear?|Which fear protects you?
If you were invisible for an hour, would you behave well?|Be honest: where would you go?
Would you want to hear what people say about you when you’re not there?|From whom would it hurt most?
If you could bring back one person for a day, would you?|What would you tell them?
If you had to leave tonight with one suitcase, could you?|What goes in first?
Would you live the same day forever, if it were perfect?|Which day?`,
'Time passing':`If you knew you had one year left, would you change your life tomorrow?|Then why not change it now?
Are you afraid of getting old?|What scares you most about it?
Do you waste too much time?|On what?
Is there a day you’d like to live again?|Just to enjoy it, or to change it?
Does time really heal everything?|What hasn’t it healed yet?
Do you think about the past more than the future?|Which one weighs more?
Would you like to stop at a certain age?|Which one?
Have you already lived the best years of your life?|How can you tell?
Do you keep putting something off?|For how long now?
Is it ever too late to start again?|At what age would you say so?
Would you open a letter from yourself twenty years from now?|What do you hope it says?
Did the last year fly by?|What do you remember about it?`,
'Inside you':`Are you the same person when nobody’s watching?|Which of the two do you prefer?
Do you cry easily?|When was the last time?
Do you forgive yourself for your mistakes?|Which one is the hardest?
Is there something you’ve never said to anyone?|Would you feel lighter if you did?
Do you follow your heart more than your head?|Which has been wrong more often?
Can you be happy for someone who has what you want?|Every time?
Are you afraid of being alone?|Or of being alone among people?
Do you know what makes you truly calm?|When did you last do it?
Do you find it hard to ask for help?|What are you afraid they’ll think?
Have you ever felt like a fraud?|Did anyone notice?
Is there an anger you still carry?|Who is it really for?
Do you love yourself?|What did you have to learn first?`,
'Loving and letting go':`Can you love someone without understanding them?|And leave them free not to be understood?
Is letting go a form of love?|How do you know it isn’t giving up?
Would you want to know why it ended?|Even if the reason hurt?
Do you ever really forget a great love?|Would you want to?
Is it better to be left than to leave?|Which have you done more?
Would you write to someone you’ve lost touch with tonight?|What would the first line be?
Is missing someone a good sign?|When does it stop?
Can you love someone and choose to be apart?|Who pays the higher price?
Do you keep things that remind you of the past?|What would happen if you threw them out?
Have you ever loved without being loved back?|Was it still worth it?
Is saying goodbye easier in person?|Is there a goodbye you still owe?
Do you still hope someone will come back?|What would you do if they rang the bell?`,
'The meaning of things':`Does life have a meaning?|Or is it up to us to give it one?
Does everything happen for a reason?|Even the worst things?
Do you believe in destiny?|Then what are choices for?
Is there something after death?|Does your answer change how you live?
Is a quiet life better than a great one?|Which are you living?
Would you rather be right than happy?|When did you last choose?
Are people good by nature?|What made you think so?
Can you be happy all the time?|Would it still be happiness?
Is it important to leave a mark?|Who should remember you?
Is there something worth dying for?|And something worth living for?
Does luck matter more than hard work?|Which one helped you more?
Would a life without pain be a better life?|What did pain teach you?`},
pref:{
'Absurd':`Be able to fly, but only three feet off the ground|Be invisible, but only when nobody’s looking
Talk to animals, but they’re all rude|Speak every language, but with a silly voice
Have fingers as long as legs|Have legs as long as fingers
Laugh every time someone cries|Cry every time someone laughs
Always be followed by a duck|Always be followed by a marching band
Sneeze glitter|Sweat ketchup
Have a theme song that plays when you enter|Have applause every time you leave
Only walk backwards|Only whisper
Fight one horse-sized duck|Fight a hundred duck-sized horses
Have hair that glows in the dark|Have a shadow that waves at people
Live in a house made of cheese|Live in a house made of ice
Know every ending|Never remember any beginning`,
'Everyday life':`Always be too hot|Always be too cold
Always arrive an hour early|Always arrive twenty minutes late
Give up music|Give up films and series
Live without a dishwasher|Live without a washing machine
Sleep four hours and feel great|Sleep ten hours and feel okay
Never have to queue again|Always find a parking space
Live by the sea|Live in the mountains
Only shower in cold water|Never have coffee again
Lose your keys every week|Lose your phone once a month
Live in a noisy city centre|Live an hour away from everything
Have a personal chef|Have a personal driver
Wake up at five every day|Go to bed at three every night`,
'Food':`Eat only pizza for a year|Never eat pizza again
Give up sweet things|Give up salty things
Drink only water|Eat only soup
Always eat alone|Always eat with people who chew loudly
Never eat cheese again|Never eat chocolate again
Everything tastes of garlic|Everything tastes of mint
Eat an insect|Eat a whole onion
Cook every day|Wash up every day
Give up bread|Give up pasta
Breakfast for dinner forever|Dinner for breakfast forever
Everything too spicy|Everything without salt
Share every dish you order|Never taste anyone else’s`,
'Friends and love':`Live a year without a phone|Live a year without friends
Know what your partner thinks|Have your partner know what you think
Be loved too much|Love too much
Marry your first love|Never see them again
A partner who’s always late|A partner who’s always early and complains
Forget your anniversary|Have your anniversary forgotten
One friend for life|A new friend every month
Sing your declaration of love in public|Write it on a billboard
Travel with your ex|Travel with your boss
Always have to say what you think|Never be able to say it
Date someone who’s never serious|Date someone who never laughs
Have a partner your friends hate|Have a partner your family hates`,
'Hard choices':`Know how you’ll die|Know when you’ll die
Go back to the past|See the future
Be very rich and alone|Have little money and plenty of friends
Lose all your photos|Lose all your contacts
Change one thing in your past|Choose one thing in your future
Be admired|Be loved
Lose your memory|Never make new memories
Always win but never enjoy it|Often lose and have fun
Live a short, intense life|Live a long, calm one
Be the smartest in the room|Be the funniest in the room
Never travel again|Never go home again
Tell every truth|Believe every lie`,
'Tough dilemmas':`Know the truth about being cheated on|Never know it and live happily
Save someone you love|Save ten people you don’t know
Take the blame for a friend|Let an innocent person take it
Forgive without an apology|Get an apology and never forgive
Be forgotten after you die|Be remembered for a mistake
Give up your dream for love|Give up love for your dream
Know who talks behind your back|Live without knowing
Be respected by everyone and loved by few|Be loved by everyone and respected by few
Relive your worst day once|Erase your best day
Say goodbye and suffer|Not get to say goodbye`,
'Money and work':`Two thousand a month without working|Ten thousand working six days out of seven
A job you love, badly paid|A job you hate, very well paid
Work only at night|Work only at weekends
Work with your best friend|Work with your partner
Have a boss who shouts|Have a boss who never answers
A million today|Three thousand a month for life
Work from home forever|Never work from home again
Travel for work every week|Never leave the office
Find a hundred on the street every month|Get one free holiday a year
Retire at forty with little|Retire at seventy with a lot`,
'Spicy':`Kiss with the lights on|Kiss only in the dark
A very long first kiss|A very short one you’ll never forget
Get a flirty message at work|Send one to the wrong person
Be the one who makes the first move|Always wait for the other person
A night out dancing together|A night in with the phone off
Be kissed on the neck|Be whispered to in someone’s ear
A holiday fling|A secret crush that lasts years
Tell your fantasy out loud|Listen to someone else’s
Flirt with a stranger|Flirt with a friend
Great chemistry and endless arguments|No arguments and little chemistry`},
nhm:{
'Embarrassing moments':`sent a message to the wrong person
waved back at someone who wasn’t waving at me
fallen over in public and pretended nothing happened
called a teacher “mum”
walked into a glass door
forgotten the name of someone I was introducing
gone out with my T-shirt inside out
laughed at the worst possible moment
gone into the wrong toilet
liked a very old photo by mistake
said “you too” to a waiter who told me to enjoy my meal
got into someone else’s car by mistake`,
'Lies and secrets':`pretended to be ill to stay at home
said “I’m on my way” while still in bed
lied about my age
read a message that wasn’t for me
blamed someone else for something I did
pretended to like a present
said I’d seen a film I’ve never seen
told a secret I’d promised to keep
pretended not to see someone I know
made up an excuse to leave a party
lied in a job interview
given away a present I’d been given`,
'Love and crushes':`texted an ex after midnight
had a crush on a friend’s partner
ended a relationship with a message
checked an ex’s profile
said “I love you” without meaning it
fallen for someone on holiday
pretended to like something to impress someone
been on a terrible blind date
had a crush on a teacher
written a love letter
kissed someone on the first date
been caught staring at someone`,
'Out of control':`stayed up all night for a series
danced on a table
missed a flight or a train
gone to work or school without sleeping
got lost in a foreign city
spent in one evening what I should have spent in a month
jumped into a pool with my clothes on
gone swimming at night
been thrown out of a place
called in sick because of a party
sung karaoke in front of strangers
woken up without remembering how I got home`,
'Little shames':`cried at an animated film
eaten food that had fallen on the floor
talked to myself out loud
sung in front of the mirror
worn the same socks two days in a row
eaten a whole packet of biscuits by myself
googled my own name
slept with a soft toy as an adult
hidden when someone rang the bell
rehearsed a phone call before making it
talked to a pet as if it were a person
smelled a T-shirt to decide whether it was clean`,
'Rare things':`won more than a hundred at a game
met a famous person
slept under the stars
been on television
ridden a horse
seen a shooting star and made a wish
broken a bone
been in a hot-air balloon or a helicopter
travelled alone
eaten an insect
been locked in somewhere
found money on the street`,
'Time to confess':`hoped a friend would break up with someone
been jealous of someone here
regretted a friendship
kept something that wasn’t mine
cheated at a game with friends
spoken badly of someone in this room
cancelled on friends for someone I’d just met
muted a group chat with people in this room
been ashamed of a friend
let someone believe something false because it suited me`,
'Spicy':`kissed someone whose name I didn’t know
kissed two people in the same evening
sent a flirty photo
had a crush on someone in this room
flirted just to get something
been caught kissing someone
had a friendship that was a bit more than that
gone home with someone I’d just met
had a dream I could never tell in this room
skinny-dipped`},
chi:{
'Disasters':`get lost with the satnav on
burn a salad
lose their phone while talking on it
miss their own wedding
lock themselves out
miss a flight while at the airport
set off the fire alarm by making toast
fall asleep at the cinema
send a voice message to the wrong person
forget where they parked
break something in someone else’s house
turn up on the wrong day`,
'In ten years':`become famous
be living abroad
have the most children
be rich
still be doing the same things
have changed job ten times
be living on a farm
have written a book
be running their own business
be exactly where they are now, and happy
go into politics
have a house full of animals`,
'Tonight':`end up on the news
fall asleep first
make everyone laugh
text an ex
disappear without saying goodbye
start dancing first
suggest one last stop
eat what the others leave
start a deep conversation at midnight
pay for everyone
take a hundred photos
say “just five minutes” and stay two hours`,
'Character':`cry watching an advert
argue about something silly
keep a secret forever
spill a secret within an hour
apologise even when they’re right
give the best advice
hold a grudge for years
forgive everything
say what everyone else is thinking
be late for everything
plan a trip down to the minute
talk to strangers on a train`,
'Absurd situations':`survive a zombie apocalypse
be the first one caught in a horror film
join a cult by mistake
win a talent show without any talent
become the leader of a desert island
befriend an alien
talk their way out of an arrest
get adopted by a family of penguins
start a dance craze
live in a tent for a year
marry someone after a week
talk to a ghost to get some company`,
'Spicy':`kiss someone tonight
flirt with the waiter
have a secret admirer
have a holiday fling
send a flirty message to the wrong person
be a great kisser
fall for a friend
get a date just by smiling
have the most exes
make the first move`},
ver:{
'Warm-up':`What’s the last thing you searched for online?
What’s the song you’re ashamed to love?
What’s your worst habit?
What did you want to be when you were little?
What’s the silliest thing you’re afraid of?
What’s the last thing that made you cry with laughter?
Which app do you use too much?
What’s the worst haircut you’ve ever had?
What’s the strangest thing you eat?
What’s the best present you’ve ever received?`,
'Secrets and blunders':`What’s the last lie you told?
What’s your most embarrassing moment?
What’s something your parents still don’t know?
What’s the worst message you’ve sent to the wrong person?
What have you broken and never admitted to?
What’s the most childish thing you still do?
Have you ever got someone into trouble?
What’s the longest you’ve gone without showering?
Which secret were you worst at keeping?
What would you never want people to find on your phone?`,
'Love':`Have you ever had a crush on someone in this room?
What’s the first thing you notice in a person?
What was your worst date?
Who was your first love?
What’s the most romantic thing you’ve ever done?
What makes you lose interest at once?
Have you ever been dumped badly?
What’s the sweetest thing anyone has said to you?
Would you get back with an ex?
What do you find irresistible?`,
'About the group':`Who here surprised you most once you got to know them?
Who here would you call at four in the morning?
Who here gives the best advice?
Who here would you take to a desert island?
What was your first impression of the person on your right?
Who here would you swap lives with for a day?
Who here do you envy, and for what?
Who here makes you laugh most?
Who here could keep a huge secret?
What’s something you’ve never said to someone here?`,
'Deep':`If you could change one thing about yourself, what would it be?
What are you most afraid of losing?
When did you last feel really happy?
What’s your biggest regret?
Who do you miss?
What’s the best advice you’ve ever been given?
What would you like people to say about you?
When did you last cry, and why?
What are you proud of but never talk about?
What would you do if you weren’t afraid?`,
'Spicy':`What’s the strangest place you’ve ever kissed someone?
Who was your best kiss?
What’s your secret turn-on?
What’s the boldest message you’ve ever sent?
Have you ever had a crush you couldn’t admit?
What’s the quickest you’ve ever fallen for someone?
What’s your best move when you like someone?
Have you ever pretended not to be interested?
What’s the most daring thing you’ve done to impress someone?
Which famous person would you go out with tonight?`},
obb:{
'Easy':`Give a sincere compliment to everyone in the room.
Say the alphabet backwards, as far as you can.
Tell a joke. If nobody laughs, tell another.
Stay silent until your next turn.
Speak only in questions until your next turn.
Let the person on your left redo your hair.
Say three good things about yourself without laughing.
Swap seats with someone without using your hands.
Hold an ice cube until it melts, or for one minute.
Say a tongue twister three times, fast.`,
'Acting':`Speak with a foreign accent until your next turn.
Imitate someone in the room until they guess who it is.
Present the weather forecast for this room.
Act out a film without speaking until someone guesses it.
Cry on command for twenty seconds.
Sell the nearest object as if it were priceless.
Make a speech as if you’d won an Oscar.
Act like a cat for one minute.
Tell what you did today as if it were a horror film.
Commentate on what everyone is doing like a sports match.`,
'With your phone':`Read out the last message you sent.
Show the last photo in your gallery.
Send “I have to tell you something” to a friend and wait two minutes.
Let the group choose your profile picture for an hour.
Call someone and sing them happy birthday.
Read out the last three things you searched for.
Send a voice message made only of animal noises.
Show how much time you spent on your phone today.
Write a message with your nose and send it to a friend here.
Play the last song you listened to and dance to it.`,
'On the move':`Dance without music for thirty seconds.
Do ten squats while saying the names of everyone here.
Stand on one leg until your next turn.
Walk across the room like a model.
Do your best victory dance.
Do the plank until someone makes you laugh.
Walk like a crab to the door and back.
Balance a book on your head for one minute.
Do an impression of a robot running out of battery.
Teach the group a dance move.`,
'No shame':`Sing the chorus of a song chosen by the group.
Make a declaration of love to a piece of furniture.
Let the group ask you three questions and answer them all.
Open the window and say good evening to the world.
Invent a rap about the person on your right.
Tell your most embarrassing moment while standing up.
Speak in rhyme until your next turn.
Do the silliest face you can and keep it for twenty seconds.
Wear something inside out until the end of the game.
Propose to someone here on one knee.`,
'Spicy':`Read out the boldest message you’re willing to show.
Give someone your best chat-up line.
Look the person opposite you in the eyes for thirty seconds.
Give the person on your left a kiss on the cheek, if they agree.
Slow dance with someone for thirty seconds, if they agree.
Say which person here you’d go on a date with.
Whisper something daring in someone’s ear, if they agree.
Describe your ideal date in your sexiest voice.
Send a heart to your last crush.
Say what you find attractive in each person here.`},
bom:{
'Easy':`Things you find in a fridge
Things you take to the beach
Yellow things
Animals with four legs
Things in a bathroom
Pizza toppings
Things you lose at home
Fruits
Things that make a noise
Things you find in a bag
Round things
Jobs`,
'Films, music and sport':`Films seen at the cinema
TV series
Singers
Cartoon characters
Sports played with a ball
Songs everyone knows
Actors and actresses
Superheroes
Musical instruments
Football teams
Villains in films
Board games`,
'World and words':`Cities beginning with P
Countries in Europe
Capital cities
Words that end in “tion”
Languages
Rivers, lakes and seas
Brands
Words that rhyme with “day”
Islands
Countries beginning with S
Famous monuments
Words with a double letter`,
'Real life':`Excuses for being late
Things you say to your boss
Things parents always say
Reasons to end a date
Things that cost too much
Things you do in secret
Things people do in a lift
Things you put off until tomorrow
Things you never say at a wedding
Annoying things people do on the train
Things you do when you can’t sleep
Lies everyone tells`}};
for(const k in TESTI)for(const c in TESTI[k])TESTI[k][c]=TESTI[k][c].split('\n').map(x=>k==='pref'||k==='rif'?x.split('|'):x);
const PAROLE=`Titanic|Ice
Avatar|Blue
The Godfather|Offer
The Matrix|Pill
Inception|Sleep
Jurassic Park|Fence
Jaws|Swimmers
Harry Potter|Scar
Frozen|Sisters
The Lion King|Cliff
Shrek|Swamp
James Bond|Martini
Sherlock Holmes|Pipe
Dracula|Invitation
Cinderella|Curfew
Pinocchio|Wood
Peter Pan|Window
Robin Hood|Taxes
Batman|Butler
Spider-Man|Bite
Zorro|Signature
Pizza|Slice
Sushi|Roll
Hamburger|Layers
Pancakes|Stack
Popcorn|Darkness
Ice cream|Hurry
Honey|Workers
Cheese|Holes
Chocolate|Melting
Avocado|Timing
Pineapple|Crown
Watermelon|Seeds
Onion|Crying
Garlic|Breath
Chilli|Regret
Lemon|Face
Coconut|Hard shell
Wasabi|Nose
Truffle|Scent
Liquorice|Root
Saffron|Gold
Fondue|Long fork
Sourdough|Feeding
Coffee|Morning
Tea|Patience
Champagne|Cork
Milkshake|Straw
Breakfast in bed|Crumbs
Barbecue|Smoke
Picnic|Ants
Wedding cake|Floors
Fortune cookie|Message
Cat|Nine
Parrot|Echo
Penguin|Suit
Giraffe|View
Elephant|Memory
Kangaroo|Pocket
Chameleon|Disguise
Owl|Night shift
Sloth|Rush
Platypus|Patchwork
Firefly|Blinking
Praying mantis|Last dinner
Salmon|Upstream
Jellyfish|Umbrella
Octopus|Arms
Hedgehog|Hug
Bat|Upside down
Camel|Reserve
Peacock|Show-off
Flamingo|One leg
Shark|Fin
Dolphin|Smile
Beaver|Builder
Skunk|Distance
Crocodile|Tears
Butterfly|Before and after
Spider|Architect
Snail|Home
Swan|Ugly start
Tardigrade|Indestructible
Mirror|Opposite
Umbrella|Forgotten
Candle|Wish
Ladder|Bad luck
Elevator|Silence
Key|Pocket
Suitcase|Weight
Pillow|Fight
Alarm clock|Hatred
Remote control|Sofa
Glasses|Looking for them
Toothbrush|Twice
Washing machine|Lost sock
Fridge|Midnight
Iron|Folds
Balloon|String
Kite|Wind
Puzzle|Last piece
Chess|Queen
Dice|Luck
Playing cards|Sleeve
Magnet|Opposites
Compass|North
Map|Folding
Anchor|Staying put
Lighthouse|Warning
Parachute|Trust
Hammock|Two trees
Tent|Zip
Backpack|Shoulders
Camera|Smile
Piano|Black and white
Guitar|Campfire
Drums|Neighbours
Violin|Chin
Karaoke|Courage
Headphones|Tangled
Typewriter|Ding
Scarecrow|Field
Snowman|Carrot
Scissors|Paper
Glue|Forever
Band-aid|Quick
Tattoo|Forever
Perfume|Memory
High heels|Balance
Pyjamas|Sunday
Tie|Knot
Wig|Secret
Wedding|Promise
First date|Palms
Honeymoon|After
Birthday|Blowing
New Year’s Eve|Countdown
Halloween|Doors
Christmas tree|Needles
Mother-in-law|Sunday lunch
Twins|Confusion
Exam|Night before
Job interview|Handshake
Traffic jam|Horn
Driving test|Parking
Speeding ticket|Photo
Hospital|Corridor
Dentist|Open
Hairdresser|Chat
Gym|January
Yoga|Mat
Marathon|Wall
Football|Ninety
Tennis|Love
Golf|Silence
Basketball|Height
Boxing|Corner
Surfing|Waiting
Skiing|Lift
Ice skating|Balance
Swimming pool|Whistle
Bowling|Shoes
Poker|Face
Rollercoaster|Queue
Circus|Tent
Zoo|Glass
Museum|Don’t touch
Library|Whisper
Airport|Shoes off
Train station|Goodbyes
Taxi|Meter
Camping|Mosquitoes
Cruise|Buffet
Desert island|Three things
Desert|Illusion
Volcano|Sleeping
Waterfall|Noise
Rainbow|Pot
Lightning|Counting
Earthquake|Table
Eclipse|Glasses
Moon|Small step
Black hole|No return
North Pole|Letters
Paris|Lovers
Venice|Water
New York|Insomnia
London|Queue
Egypt|Triangles
Eiffel Tower|Temporary
Statue of Liberty|Gift
Leaning Tower of Pisa|Photo pose
Great Wall of China|Long
Trojan Horse|Gift
Achilles’ heel|Weak point
Pandora’s box|Curiosity
Medusa|Look
Icarus|Too high
Narcissus|Reflection
Time machine|Regret
Ghost|Sheet
Vampire|Sunburn
Zombie|Slow
Mermaid|Half
Unicorn|Forehead
Dragon|Treasure
Alien|Finger
Robot|Rules
Magician|Sleeve
Pirate|Left eye
Ninja|Silence
Cowboy|Sunset
Astronaut|Floating
Detective|Hat
Spy|Two names
King|Heavy head
Lifeguard|High chair
Babysitter|Bedtime
Password|Forgotten
Selfie|Arm
Voice message|Too long
Wi-Fi|Asking
Low battery|Panic
Autocorrect|Embarrassment
Video call|Mute
Hangover|Never again
Hiccups|Scare
Yawn|Contagious
Sneeze|Blessing
Déjà vu|Again
Nightmare|Falling
Secret|Just one person
White lie|Kindness
Blind date|Friend’s idea`.split('\n').map(x=>x.split('|'));

const R={l:['Wolf','At night you choose with the other wolves who to attack. By day you act innocent.'],v:['Seer','Every night you find out whether one person is a wolf.'],g:['Guard','Every night you protect one person from the wolves, even yourself. Never the same one two nights in a row.'],m:['Medium','Every night you find out whether the person voted out the day before was a wolf.'],c:['Villager','You have no powers. By day, think, talk and find the wolves.']};

const GIOCHI={
 imp:{n:'The Impostor',d:'Everyone has the same word, except one.',min:3,r:'Take turns saying just one word linked to the secret one. The impostor doesn’t know it and has to bluff. Then you vote.'},
 lup:{n:'Werewolves',d:'The wolves are hiding in the village.',min:5,r:'At night the wolves attack someone, by day the village talks and votes out a suspect. The village wins by removing every wolf, the wolves win when there are as many of them as of the others.'},
 rif:{n:'Yes or No?',d:'Questions that make you think and talk.',r:'Everyone votes yes or no, then you talk about it. If the conversation dies down, tap Keep it going.'},
 pref:{n:'Would You Rather',d:'Two options, one answer.',r:'Everyone chooses. Whoever is in the minority has to explain.'},
 nhm:{n:'Never Have I Ever',d:'If you’ve done it, own up.',r:'Read the sentence. Anyone who has done it raises a hand.'},
 chi:{n:'Who’s Most Likely To…',d:'On three, point at someone.',r:'Read the question, then on three everyone points at one person.'},
 ov:{n:'Truth or Dare',d:'The phone picks whose turn it is.',min:2,r:'The phone picks whose turn it is. If you don’t like a question or a dare, switch it.'},
 bom:{n:'The Bomb',d:'Answer and pass the phone before it goes off.',r:'Give an answer on the topic and pass the phone. Whoever is holding it when it goes off loses.'}};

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
const NOS='Ours';
let deposito={leggi:()=>M.mie||{},scrivi:o=>{M.mie=o;salva()}};
const mie=k=>(deposito.leggi()?.[k]||[]).filter(q=>q[0]&&(k!=='pref'||q[1]));
const mieScrivi=(k,L)=>{deposito.scrivi({...deposito.leggi(),[k]:L});delete M.mazzi[k+'/'+NOS];salva()};
const testi=(k,c)=>c!==NOS?TESTI[k]?.[c]||[]:mie(k).map(q=>k==='pref'||k==='rif'||k==='imp'?q:q[0]);
// Categorie di un gioco: si ricordano quelle tolte, così le nuove partono accese
const MZ={rif:['rif'],pref:['pref'],nhm:['nhm'],chi:['chi'],ov:['ver','obb'],bom:['bom']};
const tutte=k=>[...(mie(k).length?[NOS]:[]),...Object.keys(TESTI[k]).filter(c=>c!=='Spicy'||O().sp)],accese=k=>k==='rif'&&testi('rif',O().tema).length?[O().tema]:tutte(k).filter(c=>!O().no[k]?.includes(c));
const resto=(k,c)=>{const m=M.mazzi[k+'/'+c],n=testi(k,c).length;return m&&m.n===n?m.l.length:n};
// Pesca tra le categorie accese, in proporzione a quanto resta. Finite tutte, si ricomincia
const pescaC=k=>{let A=accese(k);if(!A.length)A=tutte(k);if(!A.some(c=>resto(k,c)))for(const c of A)delete M.mazzi[k+'/'+c];
 // Le nostre sono poche: una volta su quattro si pesca da lì, finché ce ne sono
 let x=caso(A.reduce((s,c)=>s+resto(k,c),0));const c=A.includes(NOS)&&resto(k,NOS)&&!caso(4)?NOS:A.find(c=>(x-=resto(k,c))<0);return{x:pesca(k+'/'+c,testi(k,c)),c}};
const pescaP=()=>{const n=testi('imp',NOS),sole=O().sole&&n.length;return sole||n.length&&resto('imp',NOS)&&!caso(4)?pesca('imp/'+NOS,n):pesca('imp/tutte',PAROLE)};
const T=(a,t,c='',x='')=>`<button type="button" data-g="${a}" class="${c}" ${x}>${t}</button>`;
const ok=(a,t,x='')=>T(a,t,'ok',x),sec=(a,t,x='')=>T(a,t,'gsec',x);
const freccia='<svg class="i go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const elenco=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L.at(-1);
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
 D.className=k;const g=pag||M.p?.g;D.innerHTML=`<div class="gt"><span>${GIOCHI[g].n}</span>${T('esci','Exit')}</div><div class="gc${m?' m':''}">${t?`<h2 id="gio-t" tabindex="-1">${t}</h2>`:''}${c}</div><div class="gf">${f}</div>`;
 if(fermo){D.querySelector('.gc').scrollTop=y;if(fo)[...D.querySelectorAll('[data-g]')].find(b=>b.dataset.g===fo[0]&&b.dataset.v===fo[1])?.focus({preventScroll:true})}
 else{tocco=Date.now();D.querySelector('h2')?.focus({preventScroll:true})}};
const disegna=fermo=>{if(pag)mostra(prepara(),fermo);else if(M.p)mostra(S[M.p.g](M.p),fermo)};
const avanti=()=>{salva();disegna()};
const sveglio=async()=>{try{if(D.open&&!document.hidden)veglia=await navigator.wakeLock?.request('screen')}catch{}};
const apri=()=>{if(!D.open)D.showModal();sveglio();disegna()};
D.addEventListener('close',()=>{ferma();veglia?.release?.().catch(()=>{});veglia=null;pag=null;scr='';tolta=null;err='';salva();const h=document.getElementById('gio-pagina');if(h)h.outerHTML=pagina()});
document.addEventListener('visibilitychange',()=>{if(!D.open)return;if(document.hidden){if(M.p?.g==='bom'&&M.p.f==='via'){ferma();M.p.f='pronti';avanti()}}else sveglio()});

/* ---------- Pagina dei giochi ---------- */
const riga=k=>`<button class="fm" data-g="gioco" data-v="${k}"><span class="row sp"><span><strong>${GIOCHI[k].n}</strong><span class="dim" style="display:block">${GIOCHI[k].d}${GIOCHI[k].min>2?` For ${GIOCHI[k].min} people or more.`:''}</span></span>${freccia}</span></button>`;
const pagina=()=>`<div id="gio-pagina">${M.p&&M.p.f!=='fine'&&GIOCHI[M.p.g].min?`<section><div class="row sp" style="min-height:52px"><span>Game of ${GIOCHI[M.p.g].n} in progress</span>${T('riprendi','Resume','lnk')}</div></section>`:''}
<section><div class="row hd"><h2 class="g">With a secret</h2></div>${riga('imp')}${riga('lup')}</section>
<section><div class="row hd"><h2 class="g">Start right away</h2></div>${['rif','pref','nhm','chi','ov','bom'].map(riga).join('')}</section>
<section><div class="row hd"><h2 class="g">Settings</h2></div><button type="button" role="switch" class="row sp" style="width:100%;min-height:56px;padding-block:10px;border-top:1px solid var(--line);border-radius:0" aria-checked="${!!O().sp}" data-g="spinte"><span>Spicy questions<span class="dim" style="display:block">Adults only. Anyone can skip a question.</span></span><span class="sw"></span></button></section></div>`;

/* ---------- Chi gioca e opzioni ---------- */
const lupiOk=n=>n<7?1:n<11?2:3,lupiMax=n=>Math.max(1,(n-1)>>1);
const inter=(k,t,d='')=>`<button type="button" role="switch" aria-checked="${!!O()[k]}" data-g="opz" data-v="${k}"><span>${t}${d?`<span class="dim" style="display:block">${d}</span>`:''}</span><span class="sw"></span></button>`;
const passo=(k,t,v,mx)=>`<div><span>${t}</span><span class="st">${T('meno','−','',`data-v="${k}" aria-label="Fewer" ${v<=1?'disabled':''}`)}<b>${v}</b>${T('piu','+','',`data-v="${k}" aria-label="More" ${v>=mx?'disabled':''}`)}</span></div>`;
const nLupi=n=>Math.min(O().lupi||lupiOk(n),lupiMax(n)),nImp=n=>Math.min(O().imp,lupiMax(n));
const MIE={
 rif:{v:'Add your own questions',t:'Your own questions',a:['The question, yes or no','Would you lend your car to anyone in this room?',160],b:['A follow-up, if you like','What if it came back scratched?',160]},
 pref:{v:'Add your own questions',t:'Your own questions',a:['Would you rather…','Cook for everyone',110],b:['Or…','Wash everyone’s dishes',110,1]},
 nhm:{v:'Add your own sentences',t:'Your own sentences',a:['Never have I ever…','lost my keys on holiday',140]},
 chi:{v:'Add your own questions',t:'Your own questions',a:['Who’s Most Likely To…','arrive last',140]},
 ver:{v:'Add your own truths',t:'Your own truths',a:['The question','What’s your favourite excuse?',160]},
 obb:{v:'Add your own dares',t:'Your own dares',a:['The dare','Make a toast that rhymes.',160]},
 bom:{v:'Add your own topics',t:'Your own topics',a:['The topic','Places we’ve been together',90]},
 imp:{v:'Add your own words',t:'Your own words',a:['The secret word','The café downstairs',40],b:['A hint for the impostor, if you like','Breakfast',40]}};
let scr='',tolta=null;
function mieS(){const m=MIE[scr],L=mie(scr),campo=(i,[l,p,mx])=>`<label class="gm">${l}<input id="gio-q${i}" placeholder="${p}" maxlength="${mx}" autocomplete="off" enterkeyhint="${m.b&&!i?'next':'done'}"></label>`;
 return{t:m.t,c:`<form class="gmf" data-f="mie">${campo(0,m.a)}${m.b?campo(1,m.b):''}<p class="red" role="alert" ${err?'':'hidden'}>${esc(err)}</p><button class="gsec">Add</button></form>${scr==='imp'?'<p class="dim">Whoever writes the words knows them, so write plenty and take turns.</p>':''}${tolta?`<p role="status">Removed. ${T('rimetti','Put it back','lnk')}</p>`:''}${L.length?`<div class="gl">${L.map((q,i)=>`<div><span>${esc(q[0])}${q[1]?`<span class="dim" style="display:block">${scr==='pref'?'or: ':''}${esc(q[1])}</span>`:''}</span>${T('togli','Remove','lnk',`data-v="${i}" aria-label="Remove: ${esc(q[0])}"`)}</div>`).join('')}</div>`:'<p class="dim">Nothing here yet. They’re saved in the app and included in your backup.</p>'}`,f:ok('fatto','Done')}}
const aggiungiMia=()=>{const m=MIE[scr],v=[0,1].map(i=>(D.querySelector('#gio-q'+i)?.value||'').trim().replace(/\s+/g,' ')),L=mie(scr);let i=0;tolta=null;
 if(scr==='nhm')v[0]=v[0].replace(/^never have i ever\s*(…|\.{3})?\s*/i,'');if(scr==='chi')v[0]=v[0].replace(/^who(’|')?s? (is )?most likely to\s*(…|\.{3})?\s*/i,'').replace(/\s*\?+$/,'');
 if(!v[0])err='Write something before adding it.';else if(m.b?.[3]&&!v[1]){err='You need a second option too.';i=1}else if(L.some(q=>q[0].toLowerCase()===v[0].toLowerCase()&&(scr!=='pref'||q[1].toLowerCase()===v[1].toLowerCase())))err='This one is already there.';else err='';
 if(!err)mieScrivi(scr,[v[1]?v:[v[0]],...L]);disegna(true);if(err)v.forEach((x,j)=>{const e=D.querySelector('#gio-q'+j);if(e)e.value=x});D.querySelector('#gio-q'+i)?.focus()};
function prepara(){if(scr)return mieS();const g=pag,G=GIOCHI[g],o=O(),A=attivi(),n=A.length,off=M.nomi.length-n,manca=(G.min||0)-n,K=MZ[g]||[];
 const mio=k=>`<div class="gl"><button type="button" data-g="mie" data-v="${k}"><span>${MIE[k].v}</span><span class="end"><span class="dim">${mie(k).length||''}</span>${freccia}</span></button>${k==='imp'&&mie('imp').length?inter('sole','Only our words'):''}</div>`,nos=g==='lup'?'':g==='ov'?mio('ver')+mio('obb'):mio(g);
 const cat=K.map(k=>`<h3>${{ver:'Truths',obb:'Dares'}[k]||'Categories'}</h3><div class="gn">${tutte(k).map(c=>T('cat',`${c} <span class="gk">${testi(k,c).length}</span>`,'',`data-v="${k}/${c}" aria-pressed="${accese(k).includes(c)}"`)).join('')}</div>`).join(''),vuota=K.some(k=>!accese(k).length);
 if(g==='rif'){const R=(v,t,k)=>`<button type="button" data-g="tema" data-v="${v}"><span>${t}</span><span class="end"><span class="dim">${k}</span>${freccia}</span></button>`,N=tutte('rif');return{t:'What do you want to talk about?',c:`<p class="dim">${G.r}</p><div class="gl">${R('','<b>All mixed</b>',N.reduce((s,c)=>s+testi('rif',c).length,0))}${N.map(c=>R(c,c,testi('rif',c).length)).join('')}</div>${nos}`}}
 if(!G.min)return{t:'What do you want to talk about?',c:`<p class="dim">${G.r}</p>${cat}<p class="dim">Tap a category to remove it or put it back.</p>${nos}`,f:ok('inizia',vuota?'Choose a category':'Start',vuota?'disabled':'')};
 const op=g==='imp'?`<h3>Rules</h3><div class="gl">${passo('imp','Impostors',nImp(n),lupiMax(n))}${inter('ind','Help the impostor','Gives them a hint, but not too easy')}</div>`:
 g==='lup'?`<h3>Who runs the night?</h3><div class="seg">${[['tel','The phone'],['nar','One of us']].map(([k,t])=>T('modo',t,'',`data-v="${k}" aria-pressed="${o.modo===k}"`)).join('')}</div><p class="dim">${o.modo==='tel'?'Everyone plays: at night the phone goes round and each person chooses in secret.':'The narrator holds the phone and reads aloud. Don’t add them to the list of players.'}</p><h3>Roles</h3><div class="gl">${passo('lupi','Wolves',nLupi(n),lupiMax(n))}${inter('v','Seer','Finds out who is a wolf')}${inter('g','Guard','Protects one person every night')}${inter('m','Medium','Finds out whether the person voted out was a wolf')}</div>`:cat;
 return{t:'Who’s playing?',c:`<p class="dim">${G.r}</p>${M.nomi.length?`<div class="gn">${M.nomi.map((x,i)=>T('nome',esc(x.n),'',`data-v="${i}" aria-pressed="${!!x.on}"`)).join('')}</div>`:''}<form class="ga" data-f="nome"><input id="gio-n" placeholder="Add a name" aria-label="Add a name" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="done"><button class="gsec">Add</button></form><p class="red" role="alert" ${err?'':'hidden'}>${esc(err)}</p>${off?`<p class="dim">Tap a name to let them play or leave them out. ${T('pulisci','Delete those left out','lnk')}</p>`:''}${op}${nos}`,
 f:ok('inizia',manca>0?(manca===1?'1 more person needed':`Add ${manca} more people`):vuota?'Choose a category':`Start with ${n}`,manca>0||vuota?'disabled':'')}}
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
const passa=(n,x='The others mustn’t look.')=>({t:esc(n),c:`<p class="dim" style="order:-1">Pass the phone to</p><p class="dim">${x}</p>`,f:ok('mostra','It’s me, show me'),k:'pas',m:true});
const occhio=(k,p)=>{if(!p.c)return'';const[i,n]=p.num||conta(k);return`<p class="dim" style="order:-1">${p.c}. Question ${i} of ${n}</p>`};
const avantiIndietro=p=>ok('altra','Next')+sec('indietro','Back to the previous one',p.prima?.length?'':'disabled');
const ancora=ok('ancora','Play again')+sec('cambia','Change players or rules');
let conto=0;
const mmss=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;

const S={
imp(p){const G=p.gio,I=G.filter(x=>x.r==='i').map(x=>esc(x.n)),piu=I.length>1;
 if(p.f==='dai'){const x=G[p.i],y=G[p.i+1],si=x.r==='i';
  return{c:`<div class="cs"><div class="cp" aria-hidden="true"><b>${si?'You’re the impostor':esc(p.w)}</b><span>${si?(p.ind&&(p.h||p.c)?`Hint: ${esc(p.h||p.c)}`:'Listen and bluff')+(piu?`. Impostors in total: ${I.length}`:''):'This is the secret word'}</span></div><button type="button" class="cv" data-carta aria-describedby="gio-c"><span class="cd">It’s the turn of</span><h2 id="gio-t">${esc(x.n)}</h2><span class="cd cg" id="gio-c"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>Hold your finger on the card and pull it up. It closes when you let go.</span></button></div>`,f:ok('nascondi',y?`Pass the phone to ${esc(y.n)}`:'Everyone’s ready, let’s play',p.visto?'':'disabled'),k:'pas'}}
 if(p.f==='gioca')return{t:`${esc(G[p.primo].n)} starts`,c:`<p class="big">One at a time, say a word linked to the secret one.</p><p class="dim">Go round once or twice, then discuss and vote. ${piu?`Impostors at the start: ${I.length}.`:'There is only one impostor.'}</p>`,f:ok('vote','Let’s vote')+sec('svela','Reveal everything'),m:true};
 if(p.f==='vote')return{t:'Who’s the impostor?',c:`<p class="dim">Vote by show of hands, then tap whoever got the most votes.</p>${scelte(vivi(p),p.s)}`,f:ok('elimina','Confirm',p.s==null?'disabled':'')+sec('torna','Keep talking')};
 if(p.f==='esito'){const x=G[p.s],si=x.r==='i',N=G.filter(y=>y.v&&y.r==='i').length;
  return{t:si?`${esc(x.n)} was an impostor`:`${esc(x.n)} was not an impostor`,c:`<p class="big">${si?(N?`Impostors still hidden: ${N===1?'one':` ${N}`}.`:'Last chance: if they guess the word, they still win. Did they guess it?'):'They’re out of the game and can’t speak any more. '+(N>1?'The impostors are still among you.':'The impostor is still among you.')}</p>`,f:si&&!N?ok('indo','Yes, they guessed it','data-v="1"')+sec('indo','No, they got it wrong','data-v=""'):ok('giro','Another round')+sec('svela','Reveal everything'),m:true}}
 return{t:p.vince==='i'?(piu?'The impostors win':'The impostor wins'):p.vince==='c'?'The group wins':'Here’s how it was',c:`<div class="gl"><div><span class="dim">The word</span><b>${esc(p.w)}</b></div>${p.ind&&(p.h||p.c)?`<div><span class="dim">The hint</span><b>${esc(p.h||p.c)}</b></div>`:''}<div><span class="dim">${piu?'The impostors':'The Impostor'}</span><b>${elenco(I)}</b></div></div>`,f:ancora,m:true}},

lup(p){const G=p.gio,tel=p.modo==='tel',V=vivi(p);
 if(p.f==='dai'){const x=G[p.i];if(!p.ap)return passa(x.n);const c=G.filter((y,i)=>y.r==='l'&&i!==p.i).map(y=>esc(y.n));
  return{t:R[x.r][0],c:`<p class="big">${x.r==='l'&&!c.length?R.l[1].replace(' with the other wolves',''):R[x.r][1]}</p>${x.r==='l'&&G.filter(y=>y.r==='l').length>1?`<p>With you: <strong>${elenco(c)}</strong>.</p>`:''}`,f:ok('nascondi','Got it, hide it'),m:true}}
 if(p.f==='sera')return{t:`Night ${p.notte}`,c:`<p class="big">${tel?'The phone goes round. When it reaches you, choose and pass it on.':p.notte===1?'The phone goes to the narrator. Everyone else closes their eyes.':'Everyone closes their eyes.'}</p><p class="dim">${tel?'Everyone taps something, even without powers, so nobody can tell who is who. No talking.':'From now on only the narrator looks at the screen.'}</p>`,f:ok('notte','Start the night'),k:'pas',m:true};
 if(p.f==='notte'&&tel){const[x,i]=V[p.i];if(!p.ap)return passa(x.n,'It’s night: nobody speaks.');const r=x.r,s=p.az[i];
  if(s!=null){const y=G[s];return r==='v'?{t:y.r==='l'?`${esc(y.n)} is a wolf`:`${esc(y.n)} is not a wolf`,c:'<p class="dim">You can use this by day, but if you reveal yourself the wolves will come for you.</p>',f:ok('nascondi','Got it, hide it'),m:true}:{t:'Done',c:`<p class="big">${r==='l'?`You chose ${esc(y.n)}.`:r==='g'?`Tonight you protect ${esc(y.n)}.`:`You suspect ${esc(y.n)}.`}</p>`,f:ok('nascondi','Hide and pass on'),m:true}}
  const L=r==='l'?V.filter(([y])=>y.r!=='l'):r==='g'?V.filter(([,j])=>j!==p.prot):V.filter(([,j])=>j!==i),al=r==='l'?V.filter(([y,j])=>y.r==='l'&&p.az[j]!=null).map(([y,j])=>`${esc(y.n)} chose ${esc(G[p.az[j]].n)}.`):[];
  return{t:{l:'Who do you want to attack?',v:'Who do you want to know about?',g:'Who do you protect?',m:'Who do you suspect?',c:'Who do you suspect?'}[r],c:`${al.length?`<p>${al.join(' ')} If you disagree, the most votes win. In a tie, the last wolf decides.</p>`:''}${r==='m'?`<p>${p.rogo==null?(p.notte===1?'Nobody has been voted out yet.':'Nobody was voted out yesterday.'):`${esc(G[p.rogo].n)} ${G[p.rogo].r==='l'?'was':'was not'} a wolf.`}</p>`:''}${r==='c'||r==='m'?'<p class="dim">This choice doesn’t change the game: it keeps you from being spotted.</p>':r==='g'?'<p class="dim">You can choose yourself, but not whoever you protected last night.</p>':''}${scelte(L,p.s)}`,f:ok('scegli','Confirm',p.s==null?'disabled':'')}}
 if(p.f==='notte'){const r=p.ch[p.i],n=R[r][0],v=V.filter(([y])=>y.r===r),su=v.length>0,L=r==='l'?V.filter(([y])=>y.r!=='l'):r==='g'?V.filter(([,j])=>j!==p.prot):V.filter(([y])=>y.r!=='v'),piu=G.filter(x=>x.r==='l').length>1;
  const dire={l:piu?'Wolves, open your eyes. Who do you want to attack?':'Wolf, open your eyes. Who do you want to attack?',v:'Seer, open your eyes. Who do you want to know about?',g:'Guard, open your eyes. Who do you protect tonight?',m:'Medium, open your eyes. I’ll tell you whether the person voted out was a wolf.'}[r];
  const giu=`“${r==='l'&&piu?'Wolves, close':n+', close'} your eyes.”`,s=p.az[r];
  if(r==='m'||!su||s!=null)return{t:!su?'Wait a few seconds':r==='m'?(p.rogo==null?'Nobody was voted out':G[p.rogo].r==='l'?'They were a wolf: thumbs down':'They were not a wolf: thumbs up'):r==='v'?(G[s].r==='l'?'They are a wolf: thumbs down':'They are not a wolf: thumbs up'):esc(G[s].n),c:`${!su||r==='m'?`<p class="big">“${dire}”</p>`:''}<p>${!su?`Whoever had this role is out of the game. Call it anyway, so nobody can tell.`:r==='m'?(p.rogo==null?'Shake your head to say no.':`This is about ${esc(G[p.rogo].n)}. Answer with the gesture only.`):r==='v'?`This is about ${esc(G[s].n)}. Answer with the gesture only.`:'Choice recorded.'}</p><p class="big">Then read: ${giu}</p>`,f:ok('chiama','Continue'),m:true};
  return{t:`“${dire}”`,c:`<p class="dim">${n==='Wolf'&&piu?'Wolves':n}: ${elenco(v.map(([y])=>esc(y.n)))}. Tap the person they point at.</p>${scelte(L,p.s)}`,f:ok('scegli','Confirm',p.s==null?'disabled':'')}}
 if(p.f==='alba')return{t:p.morto==null?'No victims':esc(G[p.morto].n),c:`<p class="dim" style="order:-1">${p.morto==null?'Dawn breaks':'Dawn breaks. The wolves attacked'}</p><p class="big">${p.morto==null?'The village was spared tonight.':'They leave the game without revealing their role.'}</p>`,f:ok('giorno','Time to talk'),m:true};
 if(p.f==='giorno')return{t:'Who are the wolves?',c:`<p class="tm" data-t>${mmss(Math.max(0,Math.ceil((p.t-Date.now())/1e3)))}</p><p>Discuss, accuse, defend yourselves. Still in the game: ${V.length} people: ${elenco(V.map(([y])=>esc(y.n)))}.</p>${tel?'':ruoli(p)}`,f:ok('vote','Time to vote'),m:true};
 if(p.f==='vote')return{t:'Who gets voted out?',c:`<p class="dim">Vote by show of hands, then tap whoever got the most votes. In a tie, nobody.</p>${scelte(V,p.s)}`,f:ok('elimina','Confirm',p.s==null?'disabled':'')+sec('nessuno','Nobody')};
 if(p.f==='esito')return{t:p.rogo==null?'Nobody is voted out':`${esc(G[p.rogo].n)} is voted out`,c:`<p class="big">${p.rogo==null?'The wolves say thank you.':'They leave the game without revealing their role.'} The game goes on.</p>`,f:ok('sera','Night falls'),m:true};
 return{t:p.vince==='l'?(G.filter(x=>x.r==='l').length>1?'The wolves win':'The wolf wins'):'The village wins',c:`<p>${p.ultimo}</p><div class="gl">${G.map(x=>`<div><span>${esc(x.n)}</span><b${x.r==='l'?' class="red"':''}>${R[x.r][0]}</b></div>`).join('')}</div>`,f:ancora}},

rif(p){const v=(k,t)=>T('conta',`<span>${t}</span><span class="dim">${p[k]} ${p[k]===1?'vote':'votes'}</span>`,'',`data-v="${k}"`),n=p.a+p.b;
 return{c:`${occhio('rif',p)}<h2 id="gio-t" tabindex="-1" class="gq">${esc(p.x[0])}</h2><div class="gp sn">${v('a','Yes')}${v('b','No')}</div>${p.ril?`<p class="big" role="status">${esc(p.x[1])}</p>`:p.x[1]?`<div>${T('rilancia','Keep it going','lnk')}</div>`:''}<p class="dim">${n<2?'Tap an answer for each vote.':p.a===p.b?'A tie: each half tries to convince the other.':p.a&&p.b?`The minority said ${p.a<p.b?'yes':'no'}: they speak first.`:'You all agree: someone try to defend the other answer.'}</p>`,f:avantiIndietro(p),m:true}},
pref(p){const n=p.a+p.b,q=(k,t)=>T('conta',`<span>${esc(t)}</span><span class="dim">${n?`${p[k]} ${p[k]===1?'vote':'votes'}`:''}</span>`,'',`data-v="${k}"`);
 return{t:'Would you rather…',c:`${occhio('pref',p)}<div class="gp">${q('a',p.x[0])}${q('b',p.x[1])}</div><p class="dim">Tap an answer for each vote. Whoever is in the minority has to explain.</p>`,f:avantiIndietro(p),m:true}},
nhm(p){return{t:'Never have I ever…',c:`${occhio('nhm',p)}<p class="big gq">${esc(p.x)}</p><p class="dim">Anyone who has done it raises a hand. The group can ask for details.</p>`,f:avantiIndietro(p),m:true}},
chi(p){return{t:'Who’s Most Likely To…',c:`${occhio('chi',p)}<p class="big gq">${esc(p.x)}?</p><p class="dim">Count to three and all point together.</p>`,f:avantiIndietro(p),m:true}},
ov(p){const n=esc(p.gio[p.i].n);if(p.f==='tocca')return{t:n,c:'<p class="dim" style="order:-1">It’s the turn of</p>',f:ok('ov','Truth','data-v="ver"')+ok('ov','Dare','data-v="obb"'),m:true};
 return{t:`${n}, ${p.q==='ver'?'truth':'dare'}`,c:`${occhio(p.q,p).replace('Question',p.q==='ver'?'Question':'Dare')}<p class="big gq">${esc(p.x)}</p>`,f:ok('turno','Done, who’s next?')+sec('ov',p.q==='ver'?'Another question':'Another dare',`data-v="${p.q}"`),m:true}},
bom(p){if(p.f==='via')return{t:esc(p.x),c:'<p class="big">Say an answer and pass the phone. Quick!</p>',k:'pas',m:true};
 if(p.f==='bum')return{t:'Boom!',c:'<p class="big">Whoever is holding the phone loses.</p>',f:ok('altrabomba','Another bomb'),k:'bum',m:true};
 return{t:esc(p.x),c:'<p class="dim" style="order:-1">The topic is</p><p>Whoever has the phone says an answer and passes it to the next person. No repeats. Nobody knows when it goes off.</p>',f:ok('accendi','Light the fuse')+sec('altrabomba','Change topic'),m:true}}};
const ruoli=p=>`<details><summary>See the roles</summary>${p.gio.map(x=>`<p>${esc(x.n)}: ${R[x.r][0]}${x.v?'':', out of the game'}</p>`).join('')}</details>`;

/* ---------- Regole del lupus ---------- */
const lupFine=p=>{const V=p.gio.filter(x=>x.v),l=V.filter(x=>x.r==='l').length;p.vince=!l?'c':l>=V.length-l?'l':'';return!!p.vince};
const lupAlba=p=>{const lupi=vivi(p).filter(([x])=>x.r==='l').map(([,i])=>i);let vit;
 if(p.modo==='tel'){const c={};let ult;for(const i of lupi){ult=p.az[i];c[ult]=(c[ult]||0)+1}const mx=Math.max(...Object.values(c)),T=Object.keys(c).map(Number).filter(k=>c[k]===mx);vit=T.includes(ult)?ult:T[caso(T.length)];const g=vivi(p).find(([x])=>x.r==='g');p.prot=g?p.az[g[1]]:null}
 else{vit=p.az.l;p.prot=p.az.g??null}
 p.morto=vit===p.prot?null:vit;if(p.morto!=null)p.gio[p.morto].v=false;p.f='alba';p.s=null;
 if(lupFine(p)){p.f='fine';p.ultimo=`Tonight the wolves attacked ${esc(p.gio[p.morto].n)}.`}};
const lupRogo=(p,s)=>{p.rogo=s;p.s=null;if(s!=null)p.gio[s].v=false;p.f='esito';if(lupFine(p)){p.f='fine';p.ultimo=s==null?'Nobody was voted out.':`Last vote: ${esc(p.gio[s].n)}.`}};

/* ---------- Tempo e suoni ---------- */
let au=null;const bip=(f,d,v=.2,t='sine')=>{try{if(!au)return;const o=au.createOscillator(),g=au.createGain(),n=au.currentTime;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(au.destination);o.start(n);o.stop(n+d)}catch{}};
const suona=()=>{try{au??=new(window.AudioContext||window.webkitAudioContext)();au.resume?.()}catch{}};
const ferma=()=>{clearTimeout(orol);orol=null};
const miccia=(fine,tot)=>{const r=fine-Date.now();if(!D.open||M.p?.f!=='via')return;if(r<=0){bip(70,.9,.6,'sawtooth');navigator.vibrate?.(600);M.p.f='bum';return avanti()}bip(880,.05,.15,'square');orol=setTimeout(()=>miccia(fine,tot),Math.min(r,Math.max(180,900*r/tot)))};
setInterval(()=>{const p=M.p,e=D.open&&p?.f==='giorno'&&D.querySelector('[data-t]');if(!e)return;const s=Math.max(0,Math.ceil((p.t-Date.now())/1e3)),x=s?mmss(s):'Time’s up';if(e.textContent!==x){e.textContent=x;if(!s)bip(520,.6)}},250);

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
 voto(){M.p.f='vote';M.p.s=null;avanti()},torna(){M.p.f='gioca';avanti()},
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
D.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.f==='mie')return aggiungiMia();const n=D.querySelector('#gio-n').value.trim().replace(/\s+/g,' ');if(!n)return;const x=M.nomi.find(o=>o.n.toLowerCase()===n.toLowerCase());err='';if(x?.on)err=`${x.n} is already there. Add the first letter of their surname.`;else if(x)x.on=true;else M.nomi.push({n,on:true});salva();disegna(true);const i=D.querySelector('#gio-n');if(err)i.value=n;i.focus()});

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

window.Giochi={head:()=>'<p class="dim" style="margin-top:4px">Group games with just one phone.</p>',main:pagina,aperto:()=>D.open,collega:d=>{deposito=d}};
})();
