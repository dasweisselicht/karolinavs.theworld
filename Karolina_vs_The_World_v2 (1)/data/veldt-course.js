/* The Veldt — chapter tasks for levels A2 · B1 · B2 · C1 (Karolina vs. The World) */
window.KVW_VELDT = {
  author: "Ray Bradbury",
  title: "The Veldt",
  source: "Ray Bradbury, «The Veldt» (The Saturday Evening Post, 1950; сборник The Illustrated Man, 1951). Текст по присланному файлу; разбит на 6 глав для занятий по 45–60 минут.",
  phrases: {
    basic: {
      helpers: ["This chapter is about …", "At the beginning …", "George / Lydia / Peter …", "I think that …", "I like / I don’t like …", "The most important moment is …"],
      linking: ["first", "then", "after that", "but", "because", "so", "at the end"]
    },
    middle: {
      helpers: ["The chapter begins with …", "The main characters are …", "At first …, but later …", "It turns out that …", "The most frightening moment is when …", "I was surprised that …", "In my opinion, …"],
      linking: ["first of all", "then", "after that", "while", "however", "because of this", "as a result", "finally", "in the end"]
    },
    upper: {
      helpers: ["The chapter opens with …", "The scene is set in …", "Bradbury draws our attention to …", "It soon becomes clear that …", "This detail foreshadows …", "The tension rises when …", "What strikes me most is …", "The chapter ends on a … note.", "Overall, the chapter shows …"],
      linking: ["to begin with", "meanwhile", "however", "nevertheless", "although", "despite (+ noun)", "whereas", "as a result", "consequently", "what is more", "on the one hand … on the other hand", "eventually", "all in all"]
    }
  },
  chapters: [
    {
      vocab: [["nursery", "детская комната"], ["to rock to sleep", "укачивать"], ["soundproofed", "звуконепроницаемый"], ["veldt", "вельд, степь"], ["ceiling", "потолок"], ["perspiration", "пот, испарина"], ["vulture", "гриф, стервятник"], ["water hole", "водопой"], ["scream", "крик, вопль"], ["admiration", "восхищение"], ["pelt", "шкура"], ["to bolt", "броситься прочь"]],
      quiz: [
        { q: "Why does Lydia want George to look at the nursery?", ru: "Почему Лидия просит Джорджа посмотреть детскую?", a: ["She feels it has changed and become different", "The walls are broken", "The children have lost a toy there"], c: 0 },
        { q: "What does the Happylife Home do for the family?", ru: "Что делает для семьи «Счастливый дом»?", a: ["It clothes, feeds and rocks them to sleep", "It only cleans the floors", "It teaches the children at school"], c: 0 },
        { q: "How much did the nursery cost compared to the rest of the house?", ru: "Сколько стоила детская по сравнению с остальным домом?", a: ["Half again as much as the rest of the house", "Exactly as much as the kitchen", "Nothing — it was a present"], c: 0 },
        { q: "What does George feel when the veldt appears?", ru: "Что чувствует Джордж, когда появляется вельд?", a: ["Perspiration starts on his brow; it is too real", "He feels cold and bored", "He falls asleep"], c: 0 },
        { q: "What does Lydia ask about?", ru: "О чём спрашивает Лидия?", a: ["Whether George heard a scream", "Whether the lions are hungry", "Whether dinner is ready"], c: 0 },
        { q: "How do George and Lydia react after they escape?", ru: "Как реагируют Джордж и Лидия, когда выбегают?", a: ["He laughs and she cries", "They both laugh", "They both call the police"], c: 0 }
      ],
      tf: [
        { s: "The lights in the house switch on automatically.", ok: true, note: "Свет загорается и гаснет сам, когда они проходят." },
        { s: "The nursery was cheaper than the rest of the house.", ok: false, note: "Она стоила в полтора раза больше остального дома." },
        { s: "George at first sees nothing wrong with the room.", ok: true, note: "«But I don’t see anything wrong.»" },
        { s: "The lions are eating a zebra, and George is absolutely sure of it.", ok: false, note: "Он только предполагает: «A zebra or a baby giraffe, maybe»." },
        { s: "Lydia thinks the room is too real.", ok: true, note: "«It’s too real.»" }
      ],
      gaps: { bank: ["nursery", "soundproofed", "vultures", "perspiration", "scream"], items: [
        { t: "They walked down the hall of their ___ Happylife Home.", a: "soundproofed" },
        { t: "George Hadley felt the ___ start on his brow.", a: "perspiration" },
        { t: "“Filthy creatures,” he heard his wife say. “The ___.”", a: "vultures" },
        { t: "“Did you hear that ___?” she asked.", a: "scream" },
        { t: "“George, I wish you’d look at the ___.”", a: "nursery" }
      ] },
      retell: {
        questions: ["Where do the Hadleys live, and what can their house do?", "What is special about the nursery and how much did it cost?", "What do George and Lydia see, hear and smell in the room?", "What are the lions doing at first?", "What does Lydia ask George, and what does he answer?", "What happens when the lions run at them?", "How do George and Lydia react afterwards?"],
        plan: ["Lydia’s worry", "The Happylife Home", "The veldt appears", "Smells and sounds", "The scream", "The lions attack", "Laughing and crying"]
      },
      analysis: [
        { q: "Why does Bradbury describe the veldt through smells and sounds, not only pictures?", hint: "Подумайте о том, как сенсорные детали делают иллюзию «слишком настоящей» и готовят читателя к развязке." },
        { q: "George admires the «mechanical genius» while Lydia is frightened. What does this contrast tell us about the two characters?", hint: "Отношение к технике; кто первым чувствует опасность." }
      ],
      a2quiz: [
        { q: "Who lives in the Happylife Home?", ru: "Кто живёт в «Счастливом доме»?", a: ["George, Lydia, Wendy and Peter", "Only George and Lydia", "David McClean"], c: 0 },
        { q: "What do the walls of the nursery show now?", ru: "Что сейчас показывают стены детской?", a: ["Africa", "A forest", "The sea"], c: 0 },
        { q: "What birds fly in the sky?", ru: "Какие птицы летают в небе?", a: ["Vultures", "Parrots", "Swans"], c: 0 },
        { q: "How does Lydia feel?", ru: "Что чувствует Лидия?", a: ["She is afraid", "She is happy", "She is hungry"], c: 0 }
      ],
      b1quiz: [
        { q: "What happens to the lights when the Hadleys walk down the hall?", ru: "Что происходит со светом, когда Хэдли идут по коридору?", a: ["They go on and off by themselves", "They stay off", "Lydia switches them on"], c: 0 },
        { q: "What did George say about the nursery when they bought it?", ru: "Что сказал Джордж о детской, когда её купили?", a: ["Nothing is too good for our children", "It is too expensive", "It is only for adults"], c: 0 },
        { q: "What can the parents feel in the room?", ru: "Что родители чувствуют в комнате?", a: ["The hot sun and the smell of dry grass", "Cold wind and snow", "Nothing at all"], c: 0 },
        { q: "What does George do when the lions run?", ru: "Что делает Джордж, когда львы бегут?", a: ["He runs out after Lydia", "He fights the lions", "He stays in the room"], c: 0 }
      ]
    },
    {
      vocab: [["to lock", "запирать"], ["tantrum", "истерика, вспышка гнева"], ["reluctantly", "неохотно"], ["to darn socks", "штопать носки"], ["to sweep", "подметать"], ["nursemaid", "няня"], ["to compete with", "соперничать с"], ["to scrub", "скрести, тереть"], ["sedative", "успокоительное"], ["preoccupied", "погружённый в мысли"], ["to extinguish", "гасить"], ["tastelessly", "без вкуса"]],
      quiz: [
        { q: "What does Lydia ask George to do with the nursery?", ru: "Что Лидия просит Джорджа сделать с детской?", a: ["Lock it for a few days", "Paint the walls", "Sell it"], c: 0 },
        { q: "What happened when George locked the nursery a month ago?", ru: "Что случилось, когда Джордж запер детскую месяц назад?", a: ["Peter threw a terrible tantrum", "The children did not notice", "The house broke down"], c: 0 },
        { q: "Why does Lydia feel she does not belong in the house?", ru: "Почему Лидия чувствует, что ей нет места в доме?", a: ["The house is now wife, mother and nursemaid", "The house is too small", "She wants to live in Africa"], c: 0 },
        { q: "What does Lydia suggest?", ru: "Что предлагает Лидия?", a: ["To shut the whole house off and take a vacation", "To buy a second nursery", "To call the police"], c: 0 },
        { q: "What does Lydia notice about George?", ru: "Что Лидия замечает в Джордже?", a: ["He smokes more and needs a sedative at night", "He sleeps all day", "He is always happy"], c: 0 },
        { q: "What worries George at dinner?", ru: "Что тревожит Джорджа за ужином?", a: ["The children are thinking only about death and Africa", "The meat is too hot", "Lydia forgot the ketchup"], c: 0 }
      ],
      tf: [
        { s: "George laughs, while Lydia cries after leaving the nursery.", ok: true, note: "«he was laughing and she was crying»." },
        { s: "Lydia wants to cook and clean by herself.", ok: true, note: "Она хочет сама жарить яйца, штопать носки, подметать." },
        { s: "The children are having dinner with their parents.", ok: false, note: "Они на пластмассовом карнавале в другом конце города." },
        { s: "The table cuts the meat for George.", ok: true, note: "«the meat that the table had cut for him»." },
        { s: "George thinks the children are too young to think about death.", ok: true, note: "«They were awfully young… for death thoughts»." }
      ],
      gaps: { bank: ["tantrum", "reluctantly", "nursemaid", "sedative", "ketchup"], items: [
        { t: "When I punished him a month ago — the ___ he threw!", a: "tantrum" },
        { t: "___ he locked the huge door.", a: "reluctantly" },
        { t: "The house is wife and mother now, and ___.", a: "nursemaid" },
        { t: "You smoke a little more every morning … and need a little more ___ every night.", a: "sedative" },
        { t: "“We forgot the ___,” he said.", a: "ketchup" }
      ] },
      retell: {
        questions: ["How do George and Lydia explain what happened in the nursery?", "What does Lydia ask George to do, and why is it difficult?", "What does Lydia want to do in the house herself?", "Why does she feel that she does not belong?", "What has changed in George’s behaviour?", "What happens at dinner?", "What thoughts disturb George at the end of the chapter?"],
        plan: ["After the attack", "Lock the nursery", "Peter’s tantrums", "«The house is wife and mother»", "George smokes", "Dinner without children", "Death thoughts"]
      },
      analysis: [
        { q: "«The house is wife and mother now, and nursemaid.» How does technology replace the parents? Find three examples in the chapter.", hint: "Плита, стол, кресло, ванна; кто теперь заботится о детях?" },
        { q: "Why does Bradbury repeat «Sun — sun. Giraffes — giraffes. Death and death.»?", hint: "Ритм, навязчивость, нарастание тревоги." }
      ],
      a2quiz: [
        { q: "What does Lydia want George to do?", ru: "Что Лидия хочет от Джорджа?", a: ["Lock the nursery", "Cook dinner", "Buy a car"], c: 0 },
        { q: "What does Lydia want to do herself?", ru: "Что Лидия хочет делать сама?", a: ["Cook and clean", "Drive a car", "Watch TV"], c: 0 },
        { q: "What cuts the meat for George?", ru: "Что режет мясо для Джорджа?", a: ["The table", "Lydia", "Peter"], c: 0 },
        { q: "What do the children think about every day?", ru: "О чём дети думают каждый день?", a: ["Africa, lions and death", "School", "Toys"], c: 0 }
      ],
      b1quiz: [
        { q: "Why will Peter be angry?", ru: "Почему Питер рассердится?", a: ["Because the nursery is locked", "Because there is no dinner", "Because Wendy took his toy"], c: 0 },
        { q: "How does Lydia feel in the house?", ru: "Как Лидия чувствует себя в доме?", a: ["Useless", "Very busy", "Proud"], c: 0 },
        { q: "What does Lydia suggest?", ru: "Что предлагает Лидия?", a: ["Switching off the house and going on vacation", "Buying a new house", "Moving to Africa"], c: 0 },
        { q: "What does the nursery show?", ru: "Что показывает детская?", a: ["Whatever the children think about", "Only cartoons", "Only the weather"], c: 0 }
      ]
    },
    {
      vocab: [["preoccupied", "погружённый в мысли"], ["make-believe", "выдуманный, сказочный"], ["to demand", "требовать"], ["out of order", "неисправен"], ["to respond", "реагировать, откликаться"], ["joviality", "весёлость, добродушие"], ["to obey", "слушаться"], ["breathlessly", "запыхавшись"], ["glade", "поляна"], ["wallet", "бумажник"], ["saliva", "слюна"], ["smear", "пятно, мазок"]],
      quiz: [
        { q: "What does George try to do in the nursery alone?", ru: "Что Джордж пытается сделать в детской один?", a: ["Change Africa into Aladdin and his lamp", "Catch a lion", "Repair the walls"], c: 0 },
        { q: "What does the room do?", ru: "Что делает комната?", a: ["It does not respond; the lions stay", "It shows Aladdin", "It switches itself off"], c: 0 },
        { q: "What does Lydia think could be the reason?", ru: "Какой причиной объясняет это Лидия?", a: ["The children have thought about Africa so long", "George forgot the password", "The house has no electricity"], c: 0 },
        { q: "What does Peter say about the nursery?", ru: "Что Питер говорит о детской?", a: ["There is no Africa in it", "It is broken", "Wendy changed it to China"], c: 0 },
        { q: "What does the family see when they open the nursery door?", ru: "Что видит семья, открыв дверь детской?", a: ["A green forest, a river and Rima", "The African veldt with lions", "An empty white room"], c: 0 },
        { q: "What does George find in the corner?", ru: "Что Джордж находит в углу?", a: ["His old chewed wallet with blood on it", "A lion’s tooth", "Wendy’s doll"], c: 0 }
      ],
      tf: [
        { s: "George has often seen Wonderland and Oz in the nursery before.", ok: true, note: "Алиса, Черепаха Квази, Аладдин, Джек Тыквоголовый, доктор Дулиттл." },
        { s: "The lions obey George and go away.", ok: false, note: "«They did not go.»" },
        { s: "Peter is ten years old and very clever.", ok: true, note: "«He’s a wise one for ten.»" },
        { s: "Wendy saw Africa when she ran to check the nursery.", ok: false, note: "«It’s not Africa,» she said." },
        { s: "George locks the nursery at the end of the chapter.", ok: true, note: "«He closed the nursery door and locked it, tight.»" }
      ],
      gaps: { bank: ["out of order", "obeyed", "wallet", "respond", "breathlessly"], items: [
        { t: "“The fool room’s ___,” he said.", a: "out of order" },
        { t: "“It won’t ___.”", a: "respond" },
        { t: "“Run see and come tell.” She ___.", a: "obeyed" },
        { t: "“It’s not Africa,” she said ___.", a: "breathlessly" },
        { t: "“An old ___ of mine,” he said.", a: "wallet" }
      ] },
      retell: {
        questions: ["Why does George go into the nursery alone?", "What did the nursery use to show the children?", "How does George try to change the room, and what happens?", "What do George and Lydia think is wrong with the room?", "How do Peter and Wendy react when George asks about Africa?", "What do they all see when they open the door?", "What does George find, and why is it frightening?"],
        plan: ["George alone in Africa", "Wonderland and Oz in the past", "«I demand Aladdin!»", "Out of order?", "The children come home", "Green Mansions and Rima", "The chewed wallet"]
      },
      analysis: [
        { q: "How does the nursery’s past (Wonderland, Oz, Pegasus) contrast with the present veldt? What has changed in the children?", hint: "Сказочный мир против мира смерти; взросление и агрессия." },
        { q: "The wallet is chewed and covered with saliva and blood. Why is this detail so effective?", hint: "Предмет из реального мира внутри «иллюзии»: граница стирается." }
      ],
      a2quiz: [
        { q: "What does George want to see in the nursery?", ru: "Что Джордж хочет увидеть в детской?", a: ["Aladdin", "Lions", "The sea"], c: 0 },
        { q: "What does Peter say?", ru: "Что говорит Питер?", a: ["There is no Africa in the nursery", "I love Africa", "The room is broken"], c: 0 },
        { q: "What does the family see in the nursery?", ru: "Что видит семья в детской?", a: ["A green forest and a girl", "Lions", "A big city"], c: 0 },
        { q: "What does George find?", ru: "Что находит Джордж?", a: ["His old wallet", "A book", "A key"], c: 0 }
      ],
      b1quiz: [
        { q: "How does the nursery work?", ru: "Как работает детская?", a: ["You think of a place and it appears", "You press a button", "You write a letter"], c: 0 },
        { q: "Who is Rima?", ru: "Кто такая Рима?", a: ["A beautiful girl in a green forest", "Lydia’s sister", "A lion"], c: 0 },
        { q: "What was wrong with the wallet?", ru: "Что было не так с бумажником?", a: ["It was chewed and had blood on it", "It was empty", "It was new"], c: 0 },
        { q: "What does George do at the end?", ru: "Что делает Джордж в конце?", a: ["He locks the nursery tightly", "He opens all doors", "He calls David"], c: 0 }
      ]
    },
    {
      vocab: [["neurosis (pl. neuroses)", "невроз"], ["healthful", "полезный для здоровья"], ["secrecy", "скрытность"], ["disobedience", "непослушание"], ["spoiled", "избалованный"], ["to forbid (forbade)", "запрещать"], ["decidedly", "явно, решительно"], ["familiar", "знакомый"], ["to snap", "огрызнуться"], ["carefree", "беззаботный"], ["horrid", "ужасный, противный"], ["threat", "угроза"]],
      quiz: [
        { q: "Why was the nursery supposed to be good for the children?", ru: "Почему детская должна была быть полезной детям?", a: ["To help them work off their neuroses in a healthful way", "To teach them mathematics", "To keep them warm"], c: 0 },
        { q: "What does George call the children’s behaviour?", ru: "Как Джордж называет поведение детей?", a: ["Secrecy and disobedience", "Kindness and love", "Fear and shyness"], c: 0 },
        { q: "When did the children start acting funny?", ru: "Когда дети начали вести себя странно?", a: ["After George forbade them to take the rocket to New York", "After their birthday", "After the trip to Iowa"], c: 0 },
        { q: "What do the parents hear in the night?", ru: "Что родители слышат ночью?", a: ["Two screams and a roar of lions", "Music and singing", "A telephone call"], c: 0 },
        { q: "What does George propose to Peter?", ru: "Что Джордж предлагает Питеру?", a: ["To turn off the whole house for a month", "To buy a new nursery", "To go to Africa"], c: 0 },
        { q: "How does Peter answer at the end?", ru: "Как Питер отвечает в конце?", a: ["With a threat: «I don’t think you’d better consider it any more, Father.»", "He agrees happily", "He starts crying"], c: 0 }
      ],
      tf: [
        { s: "Lydia believes Wendy changed the room into a forest.", ok: true, note: "«Do you think Wendy changed it?» — «Of course.»" },
        { s: "George thinks the children have been beaten too often.", ok: false, note: "Наоборот: «We’ve never lifted a hand»." },
        { s: "The screams in the night sound familiar to Lydia.", ok: true, note: "«Those screams — they sound familiar.»" },
        { s: "Peter would be happy to tie his own shoes.", ok: false, note: "«That sounds dreadful!»" },
        { s: "George does not accept threats from his son.", ok: true, note: "«I won’t have any threats from my son!»" }
      ],
      gaps: { bank: ["neuroses", "spoiled", "forbade", "familiar", "threats"], items: [
        { t: "It’s supposed to help them work off their ___ in a healthful way.", a: "neuroses" },
        { t: "They’re ___ and we’re ___.", a: "spoiled" },
        { t: "They’ve been acting funny ever since you ___ them to take the rocket to New York.", a: "forbade" },
        { t: "“Those screams — they sound ___.”", a: "familiar" },
        { t: "“I won’t have any ___ from my son!”", a: "threats" }
      ] },
      retell: {
        questions: ["What do George and Lydia discuss in the middle of the night?", "What was the nursery supposed to do for the children?", "How does George describe the children’s behaviour, and whose fault is it?", "Why have the children become cool towards their parents?", "What do the parents hear, and what does Lydia say about it?", "What does George suggest to Peter the next morning?", "How does Peter react, and how does the conversation end?"],
        plan: ["Sleepless night", "Who changed the room?", "Spoiled children", "The rocket to New York", "Two screams", "A month without the house", "Peter’s threat"]
      },
      analysis: [
        { q: "«Children are carpets, they should be stepped on occasionally.» How does George use this quote? Do you agree with his view of parenting?", hint: "Ирония, вседозволенность, роль родителей." },
        { q: "Find the moment of foreshadowing in this chapter. How does Bradbury prepare the ending?", hint: "Знакомые крики; угроза Питера." }
      ],
      a2quiz: [
        { q: "Why can’t the parents sleep?", ru: "Почему родители не могут спать?", a: ["They are worried about the children", "It is too hot", "The house is loud"], c: 0 },
        { q: "What do they hear in the night?", ru: "Что они слышат ночью?", a: ["Screams and lions", "Music", "Rain"], c: 0 },
        { q: "What does George want to turn off?", ru: "Что Джордж хочет выключить?", a: ["The whole house", "The TV", "The radio"], c: 0 },
        { q: "How does Peter speak?", ru: "Как говорит Питер?", a: ["Coldly", "Happily", "Quietly and kindly"], c: 0 }
      ],
      b1quiz: [
        { q: "What does George regret?", ru: "О чём жалеет Джордж?", a: ["That they bought the nursery", "That they live in Iowa", "That he has no car"], c: 0 },
        { q: "Why are the children cold to their parents?", ru: "Почему дети холодны к родителям?", a: ["George forbade a trip to New York", "The parents shouted at them", "They are ill"], c: 0 },
        { q: "What does George want the children to do?", ru: "Чего Джордж хочет от детей?", a: ["To do things by themselves", "To watch more TV", "To stay in the nursery"], c: 0 },
        { q: "What did Peter’s answer sound like?", ru: "Как прозвучал ответ Питера?", a: ["Like a threat", "Like a joke", "Like a song"], c: 0 }
      ]
    },
    {
      vocab: [["psychologist", "психолог"], ["to drop by", "заглянуть, зайти"], ["paranoia", "паранойя"], ["to rap", "стучать"], ["relish", "удовольствие, смак"], ["vague", "смутный"], ["emanation", "излучение, эманация"], ["to spoil", "баловать"], ["to let down", "подводить"], ["hatred", "ненависть"], ["persecuted", "преследуемый"], ["fuse box", "электрощиток"]],
      quiz: [
        { q: "Who is David McClean?", ru: "Кто такой Дэвид Макклин?", a: ["A psychologist and family friend", "A teacher at Peter’s school", "The man who built the house"], c: 0 },
        { q: "What did David notice in the nursery a year ago?", ru: "Что Дэвид заметил в детской год назад?", a: ["Only the usual violences and slight paranoia", "Nothing at all", "Real lions"], c: 0 },
        { q: "According to David, what has the room become for the children?", ru: "Чем, по словам Дэвида, стала для детей комната?", a: ["Their mother and father", "A boring toy", "A place to study"], c: 0 },
        { q: "What does David advise?", ru: "Что советует Дэвид?", a: ["Turn everything off and start new", "Buy a bigger nursery", "Send the children to New York"], c: 0 },
        { q: "What do the lions do while the men talk?", ru: "Что делают львы, пока мужчины разговаривают?", a: ["They finish feeding and stand watching the men", "They sleep", "They disappear"], c: 0 },
        { q: "What does David find near the door?", ru: "Что Дэвид находит у двери?", a: ["Lydia’s bloody scarf", "George’s wallet", "Peter’s shoe"], c: 0 }
      ],
      tf: [
        { s: "George wants facts, not feelings.", ok: true, note: "«I want facts, not feelings.»" },
        { s: "David says a psychologist sees many facts.", ok: false, note: "«a psychologist never saw a fact in his life»." },
        { s: "Where the children once had a Santa Claus, now they have a Scrooge.", ok: true, note: "Так Дэвид описывает перемену в отце." },
        { s: "David likes these rooms very much.", ok: false, note: "«I never have cared for these damned rooms.»" },
        { s: "At the end of the chapter the men switch off the nursery.", ok: true, note: "«threw the switch that killed the nursery»." }
      ],
      gaps: { bank: ["psychologist", "facts", "spoiled", "hatred", "scarf"], items: [
        { t: "“David, you’re a ___.”", a: "psychologist" },
        { t: "“I want ___, not feelings.”", a: "facts" },
        { t: "I sensed only that you had ___ your children more than most.", a: "spoiled" },
        { t: "No wonder there’s ___ here.", a: "hatred" },
        { t: "He bent and picked up a bloody ___.", a: "scarf" }
      ] },
      retell: {
        questions: ["Who comes to the house, and why?", "What do they see when they enter the nursery?", "What does George want to know, and what can David tell him?", "How does David explain the danger of the nursery?", "What mistakes have the parents made, according to David?", "What does David advise George to do?", "What do they find before leaving, and what do they do at the end?"],
        plan: ["David McClean arrives", "Screams and feeding lions", "Facts or feelings?", "The room as mother and father", "Santa Claus and Scrooge", "Turn everything off", "Lydia’s scarf"]
      },
      analysis: [
        { q: "David says «Paranoia is thick around here today». Who feels persecuted, and why does Bradbury make even the psychologist uneasy?", hint: "Комната как живое существо; сомнение в «научном» объяснении." },
        { q: "«Nothing ever likes to die — even a room.» What does this line suggest about the house?", hint: "Олицетворение техники; ответ комнаты в финале." }
      ],
      a2quiz: [
        { q: "What is David’s job?", ru: "Кем работает Дэвид?", a: ["He is a psychologist", "He is a doctor", "He is a cook"], c: 0 },
        { q: "What are the lions doing?", ru: "Что делают львы?", a: ["Eating", "Sleeping", "Singing"], c: 0 },
        { q: "What must George switch off?", ru: "Что должен выключить Джордж?", a: ["The nursery and the house", "The light only", "The car"], c: 0 },
        { q: "Whose scarf is on the floor?", ru: "Чей шарф лежит на полу?", a: ["Lydia’s", "Wendy’s", "David’s"], c: 0 }
      ],
      b1quiz: [
        { q: "What does the nursery show, according to David?", ru: "Что, по словам Дэвида, показывает детская?", a: ["The children’s thoughts and feelings", "Only films", "The future"], c: 0 },
        { q: "Why do the children feel hatred?", ru: "Почему дети чувствуют ненависть?", a: ["George is taking things away from them", "They are hungry", "They don’t like David"], c: 0 },
        { q: "What does David say George must change?", ru: "Что Джордж должен изменить, по словам Дэвида?", a: ["His life", "His car", "His job"], c: 0 },
        { q: "What do the lions do as the men leave?", ru: "Что делают львы, когда мужчины уходят?", a: ["They watch them", "They sleep", "They run away"], c: 0 }
      ]
    },
    {
      vocab: [["hysterics", "истерика"], ["to sob", "рыдать"], ["cruel", "жестокий"], ["contraption", "хитроумное устройство"], ["cemetery", "кладбище"], ["to wail", "вопить, причитать"], ["insult", "оскорбление"], ["foolishness", "глупость"], ["to slam", "захлопнуть(ся)"], ["to crouch", "пригибаться, припадать к земле"], ["to squint", "щуриться"], ["directly", "сейчас, скоро"]],
      quiz: [
        { q: "How do the children react when the nursery is switched off?", ru: "Как дети реагируют на отключение детской?", a: ["They scream, sob and throw things", "They quietly go to bed", "They thank their father"], c: 0 },
        { q: "What does George compare the silent house to?", ru: "С чем Джордж сравнивает притихший дом?", a: ["A mechanical cemetery", "A quiet church", "An empty school"], c: 0 },
        { q: "What does Peter say to his father?", ru: "Что Питер говорит отцу?", a: ["«Oh, I hate you!» and «I wish you were dead!»", "«Thank you, Father»", "«Let’s go to Iowa»"], c: 0 },
        { q: "Why does George switch the nursery on again?", ru: "Почему Джордж снова включает детскую?", a: ["Lydia asks for one more minute for the children", "David tells him to", "The house switches it on by itself"], c: 0 },
        { q: "What happens when the parents run into the nursery?", ru: "Что происходит, когда родители вбегают в детскую?", a: ["The door slams and is locked from the outside", "They find the children playing", "The lights go off"], c: 0 },
        { q: "What does Wendy offer David McClean at the end?", ru: "Что Венди предлагает Дэвиду Макклину в конце?", a: ["A cup of tea", "A piece of cake", "A ride home"], c: 0 }
      ],
      tf: [
        { s: "George switches off many machines in the house.", ok: true, note: "Чистильщики обуви, плиты, обогреватели, массажёры…" },
        { s: "Lydia agrees that the house must die immediately and does not ask for anything.", ok: false, note: "Она просит включить детскую на несколько минут." },
        { s: "The parents are planning to go to Iowa.", ok: true, note: "«in five minutes we’ll be on our way to Iowa»." },
        { s: "At the end the parents finally understand why the screams sounded familiar.", ok: true, note: "Это были их собственные голоса." },
        { s: "When David comes, he sees George and Lydia in the nursery.", ok: false, note: "Он видит детей, устроивших пикник." }
      ],
      gaps: { bank: ["hysterics", "cemetery", "insults", "foolishness", "slammed"], items: [
        { t: "The two children were in ___.", a: "hysterics" },
        { t: "It felt like a mechanical ___.", a: "cemetery" },
        { t: "“___ won’t get you anywhere.”", a: "insults" },
        { t: "“Pride, money, ___.”", a: "foolishness" },
        { t: "The door ___.", a: "slammed" }
      ] },
      retell: {
        questions: ["How do the children behave when the nursery is turned off?", "What does George do with the rest of the house, and how does it feel?", "What does Peter say to the house and to his father?", "Why does George allow one more minute in the nursery?", "What are the parents doing upstairs, and what do they discuss?", "What happens when they run into the nursery?", "What do they finally understand?", "What does David McClean see when he arrives?"],
        plan: ["Hysterics", "The house dies", "«I hate you!»", "One more minute", "Pride, money, foolishness", "The locked door", "The lions come", "A cup of tea"]
      },
      analysis: [
        { q: "Why does the story end with an ordinary question — «A cup of tea?» What is the effect of this calm tone after the horror?", hint: "Контраст, ирония, недосказанность; что читатель понимает сам." },
        { q: "Who is responsible for what happened: the children, the parents or the technology? Argue your position.", hint: "Используйте аргументы из всех глав; связки however, whereas, consequently." }
      ],
      a2quiz: [
        { q: "What does Peter shout?", ru: "Что кричит Питер?", a: ["I hate you!", "I love you!", "Good night!"], c: 0 },
        { q: "Who locks the door of the nursery?", ru: "Кто запирает дверь детской?", a: ["The children", "George", "David"], c: 0 },
        { q: "What are the children doing when David comes?", ru: "Что делают дети, когда приходит Дэвид?", a: ["Having a picnic", "Sleeping", "Crying"], c: 0 },
        { q: "What does Wendy ask?", ru: "Что спрашивает Венди?", a: ["A cup of tea?", "Where are you going?", "Can we go out?"], c: 0 }
      ],
      b1quiz: [
        { q: "What does George switch off?", ru: "Что выключает Джордж?", a: ["All the machines in the house", "Only the lights", "Nothing"], c: 0 },
        { q: "Who asks to turn the nursery on for one minute?", ru: "Кто просит включить детскую на минуту?", a: ["Lydia", "David", "Peter’s teacher"], c: 0 },
        { q: "Why were the screams familiar?", ru: "Почему крики были знакомыми?", a: ["They were the parents’ own screams", "They were from a film", "They were Wendy’s songs"], c: 0 },
        { q: "Where are the lions at the very end?", ru: "Где львы в самом конце?", a: ["At the water hole", "In the kitchen", "In the street"], c: 0 }
      ]
    }
  ],
  workshop: {
    intro: "Переводческая мастерская по рабочей тетради «Слон в комнате»: READ → UNDERSTAND → INTERPRET → TRANSLATE. Правильных ответов нет — есть аргументированные и неаргументированные. Варианты перевода в заданиях — учебные, а не цитаты из изданных переводов.",
    terms: [["Context", "Языковое, ситуационное и культурное окружение фразы", "Что вокруг меняет значение?"], ["Denotation", "Прямое, словарное значение", "На что слово указывает буквально?"], ["Connotation", "Ассоциации и эмоциональные оттенки", "Что слово дополнительно вызывает?"], ["Register", "Уровень формальности, социальная окраска", "Так ли говорят эти персонажи?"], ["Pragmatics", "Намерение говорящего, действие реплики", "Зачем персонаж это произносит?"], ["Subtext", "Смысл, который подразумевается, но не проговаривается", "Что читатель должен понять сам?"], ["Imagery", "Образы, включающие воображение и чувства", "Что читатель видит, слышит, ощущает?"], ["Ambiguity", "Возможность нескольких прочтений", "Нужно ли сохранять неопределённость?"]],
    tasks: [
      { id: "w1", chapter: 1, title: "Задание 1. Сравни решения", quote: "“This is a little too real.”", options: [["A · Дословно", "«Это слишком реально»."], ["B · Естественно", "«Слишком уж похоже на настоящее»."], ["C · Интерпретация", "«От этого становится не по себе — уж слишком всё настоящее»."]], prompt: "1. Какой вариант ближе к синтаксису оригинала? 2. Какой естественнее в устной речи? 3. Какой добавляет то, чего нет в оригинале? 4. Какой выберешь для сцены и почему?" },
      { id: "w2", chapter: 1, title: "Задание 2. Выбери и объясни", prompt: "1. An eerie / convenient / ordinary silence filled the room. 2. The smell was faint / overwhelming / delicate. 3. His voice sounded calm / rusty / fragrant. — Почему выбранное слово подходит контексту?" },
      { id: "w3", chapter: 1, title: "Задание 3. Переведи и прокомментируй образ", quote: "“the hot straw smell of lion grass” · “the great rusty smell of animals”", options: [["Сохранить образ", "«тяжёлый ржавый запах животных»"], ["Передать ассоциацию", "«густой запах с металлической нотой»"], ["Сместить образ", "«резкий металлический запах зверей»"]], prompt: "Что несёт rusty: металл, старение, сухость, запущенность, резкость? Мой вариант. Что я сохранил(а): необычность / интенсивность / металл / сенсорный эффект / естественность. Чем пожертвовал(а) и почему?" },
      { id: "w4", chapter: 0, title: "Задание 4. Назови сдвиг", prompt: "Найдите в своём переводе (или в любом переводе рассказа) два примера трансформаций: transposition, grammatical shift, modulation, concretization, explicitation, compensation. Назовите сдвиг и объясните, почему он оправдан." },
      { id: "w5", chapter: 1, title: "Задание 5. Сохрани прагматическую силу", quote: "“Did you hear that scream?”", options: [["Нейтрально", "«Ты слышал этот крик?»"], ["Ждёт согласия", "«Ты ведь слышал этот крик?»"], ["Тревога", "«Ты слышал?! Этот крик!»"]], prompt: "Какой вариант нейтральнее всех? Какой давит на согласие? Какой усиливает тревогу? Есть ли в оригинале основание для усиления?" },
      { id: "w6", chapter: 0, title: "Задание 6. Translate into Russian — и объясни один выбор", prompt: "1. The room fell silent. 2. A strange unease settled over the house. 3. The illusion was almost impossible to tell from reality. (учебные предложения в духе рассказа)" },
      { id: "w7", chapter: 0, title: "Домашнее задание", prompt: "Выберите небольшой фрагмент The Veldt и подготовьте два русских варианта: ближе к форме и ближе к функции. Напишите комментарий на 120–180 слов: что сохранили, чем пожертвовали, какие сдвиги использовали и почему." }
    ],
    method: ["Who speaks?", "To whom?", "What is happening?", "What is the function of the line?", "What effect does it create?", "What should the translation preserve?"],
    checklist: ["Я понял(а), кто говорит и кому", "Я учёл(а) ситуацию", "Я определил(а) функцию реплики", "Я проверил(а) коннотацию и регистр", "Я представил(а) эффект на читателя", "Я могу объяснить выбранный сдвиг"]
  }
};
