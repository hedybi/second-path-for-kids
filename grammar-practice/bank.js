// Each example teaches the skill tested by its paired question. Brackets mark the key words.
// Bilingual pairs are English, then Chinese. The first choice is the answer in the source.
// The app shuffles both cards and choices and saves their order for the whole round.
const topics = [
  {
    id: "yes-no",
    name: ["Yes/no questions", "一般疑问句"],
    levels: [
      {
        goal: ["Ask a question that someone can answer with yes or no.", "想确认一件事？试着问一句能用 Yes 或 No 回答的话。"],
        cards: [
          {
            example: ["It is blue.", "[Is] it blue?"],
            note: ["Move is before it to ask about the colour.", "它是蓝色的。想确认颜色，就把 is 搬到 it 前面。"],
            ask: ["Ask if it is red.", "想问「它是红色的吗？」选哪一句？"],
            text: "It is red.",
            choices: ["Is it red?", "It is red.", "What colour is it?"],
            hint: ["You already have a colour in mind. Ask for a yes or no.", "你已经猜了一个颜色，等对方说「是」或「不是」就行。"],
            why: ["Is goes before it. What colour asks the other person to name a colour.", "把 is 放到 it 前面，就能确认是不是红色。What colour 是请对方说出颜色。"]
          },
          {
            example: ["You are cold.", "[Are you] cold?"],
            note: ["Start with Are you to ask how someone feels.", "想问对方冷不冷，把 You are 换个顺序，变成 Are you。"],
            ask: ["Put the words in order to ask if your friend is ready.", "按普通问句的顺序，问朋友准备好了吗。"],
            text: "you / ready / are / ?",
            choices: ["Are you ready?", "Are ready you?", "Is you ready?"],
            hint: ["Which form of be goes with you? Put it just before you.", "想想 you 跟哪个 be 动词搭配，再把它放到 you 前面。"],
            why: ["Use are with you. The word ready comes after Are you.", "you 和 are 搭配。先说 Are you，再说准备好了 ready。"]
          },
          {
            example: ["Can it hop?", "Yes, it [can]."],
            note: ["A question about ability starts with Can. Use can in the short answer too.", "问它会不会跳，用 Can 开头。肯定的简短回答也用 can。"],
            ask: ["The bird can fly. Give a short yes answer.", "这只鸟会飞。怎样简短地回答「会」？"],
            text: "Can it fly?",
            choices: ["Yes, it can.", "Yes, it is.", "No, it can’t."],
            hint: ["Listen to the first word. We are talking about what the bird can do.", "看问句的第一个词，问的是小鸟会做什么。"],
            why: ["Can it …? pairs with Yes, it can. The bird can fly.", "问的是 Can it …? 小鸟会飞，所以回答「Yes, it can.」"]
          },
          {
            example: ["Those are my shoes.", "[Are those] my shoes?"],
            note: ["Swap those and are to ask about the shoes.", "those 指远处的那些鞋。把 are 提到 those 前面就能提问。"],
            ask: ["Ask about the pens. Keep the same words.", "用原句里的词提问，确认这些是不是你的笔。"],
            text: "These are your pens.",
            choices: ["Are these your pens?", "Is these your pens?", "Are your these pens?"],
            hint: ["These points to more than one pen. Keep your pens together.", "these 指好几支笔。your pens 要放在一起。"],
            why: ["Move are in front of these. Leave your pens together.", "把 are 搬到 these 前面。your pens 还是连在一起的。"]
          },
          {
            example: ["Lily can skate.", "[Can] Lily skate?"],
            note: ["Put can before the person's name. Keep skate as it is.", "问莉莉会不会滑冰，把 can 放到名字前，skate 保持原样。"],
            ask: ["Kai can swim. Use the words in this sentence to ask about his ability.", "Kai can swim. 用这句话里的词，问凯会不会游泳。"],
            text: "___ Kai swim?",
            choices: ["Can", "Is", "Does"],
            hint: ["Find the word for being able to do something in the first sentence.", "回到原句，找出表示「会」的词。"],
            why: ["Can Kai swim? asks about ability. Does Kai swim? asks about a habit.", "Can Kai swim? 问他会不会游泳。Does Kai swim? 问他平时游不游泳。"]
          }
        ]
      },
      {
        goal: ["Choose do, does or did and find the base form of the verb.", "根据谁在做、什么时候做，选 do、does 或 did，再找动词原形。"],
        cards: [
          {
            example: ["You like grapes.", "[Do] you like grapes?"],
            note: ["To ask about a preference now, use Do you and the base verb like.", "想问对方喜不喜欢葡萄，一般现在时用 Do you，后面接 like。"],
            ask: ["Ask your friend about a preference now.", "问朋友现在喜不喜欢桃子，选一般现在时。"],
            text: "___ you like peaches?",
            choices: ["Do", "Does", "Did"],
            hint: ["The subject is you. This is about now.", "主语是 you，问的是现在的喜好。"],
            why: ["Use Do you like …? for a present preference. Did would ask about the past.", "问现在的喜好用 Do you like …? 换成 Did 就在问过去了。"]
          },
          {
            example: ["Omar rides a bike.", "[Does] Omar [ride] a bike?"],
            note: ["Does goes with Omar in the present tense. Use ride after it.", "主语是 Omar，用 Does 提问。rides 末尾的 s 就可以去掉了。"],
            ask: ["Ask if this is true. Keep the present tense.", "改成一般疑问句，问米娅是否喜欢梨，保持现在时。"],
            text: "Mia likes pears.",
            choices: ["Does Mia like pears?", "Does Mia likes pears?", "Do Mia like pears?"],
            hint: ["Mia is one person. Only one verb needs to show that.", "Mia 是一个人。表示第三人称单数的变化只用一次。"],
            why: ["Does goes with Mia. Change likes back to like after does.", "Mia 是第三人称单数。用了 Does，后面的 likes 就变回原形 like。"]
          },
          {
            example: ["They built a fort.", "[Did] they [build] a fort?"],
            note: ["Did tells us it happened in the past. Built goes back to build.", "Did 已经告诉我们在问过去的事，built 就变回 build。"],
            ask: ["Choose the question about yesterday.", "昨天双胞胎画地图了吗？选出正确的问法。"],
            text: "the twins / draw / did / a map / yesterday / ?",
            choices: ["Did the twins draw a map yesterday?", "Did the twins drew a map yesterday?", "Do the twins draw a map yesterday?"],
            hint: ["Yesterday tells you when. Let the first verb show the past.", "yesterday 是昨天，让开头的助动词来表示过去。"],
            why: ["Did marks the past and draw stays in its base form. Yesterday can also go first.", "Did 表示过去，draw 用原形。也可以把 Yesterday 放在整句最前面。"]
          },
          {
            example: ["Sam went home.", "[Did] Sam [go] home?"],
            note: ["Went is the past form of go. After did, use go.", "went 是 go 的过去式。在 Did 后面，要让 went 变回 go。"],
            ask: ["Fix the verb after Leo. Keep the question in the past.", "改正 Leo 后面的动词，仍然问过去的事。"],
            text: "Did Leo took the bus?",
            choices: ["take", "takes", "taken"],
            hint: ["Try saying the verb after can. That gives you its base form.", "试着在 can 后面说这个动词，就能找到它的原形。"],
            why: ["Did Leo take the bus? is correct. Did already marks the past.", "正确问法是 Did Leo take the bus? 过去的意思由 Did 表达，took 变回 take。"]
          },
          {
            example: ["Did the girls walk home?", "No, they [didn’t]."],
            note: ["When the answer to Did they …? is no, use didn’t in the short reply.", "问过去她们有没有走回家，否定的简短回答用 they didn’t。"],
            ask: ["Ben and Eva took the bus yesterday, not the train. Answer about the train.", "昨天本和伊娃坐了公交车，没坐火车。怎样回答这个问题？"],
            text: "Did they take the train?",
            choices: ["No, they didn’t.", "No, they don’t.", "Yes, they did."],
            hint: ["Check the vehicle first, then match the time in the question.", "先看问的是哪种交通工具，再看问句的时态。"],
            why: ["They took the bus. Give a negative answer with didn’t to match did.", "他们没坐火车。问句用 Did，否定回答就用 didn’t。"]
          }
        ]
      },
      {
        goal: ["Find the main verb before turning a sentence with a clause into a question.", "先找出主句，再决定哪个词移到句首。从句里的动词留在原位。"],
        cards: [
          {
            example: ["The cat who is hiding has eaten.", "[Has] the cat who is hiding eaten?"],
            note: ["Set who is hiding aside. The main idea is the cat has eaten. Move has.", "先遮住修饰猫的 who is hiding。主句是「The cat has eaten.」提问时移动 has。"],
            ask: ["Ask if the boy has found his dog. Keep the whole description.", "问男孩是否已经找到了狗，保留对男孩的描述和原时态。"],
            text: "The boy who is waving has found his dog.",
            choices: ["Has the boy who is waving found his dog?", "Is the boy who has found his dog waving?", "Has the boy who is waving find his dog?"],
            hint: ["Remove who is waving for a moment. Which verb belongs to found?", "先暂时遮住 who is waving。哪个词和 found 组成了主句的谓语？"],
            why: ["Has found belongs to the main clause. Move has and keep is inside who is waving.", "主句说的是 has found，所以把 Has 移到句首。who is waving 修饰男孩，里面的 is 留在原位。"]
          },
          {
            example: ["The seats that we booked have been taken.", "[Have] the seats that we booked been taken?"],
            note: ["The main verb group is have been taken. Move only have. We booked stays together.", "主句用 have been taken 表示座位已被占用。只移动 have，that we booked 保持原样。"],
            ask: ["Ask whether the printing is complete. Keep the passive voice and tense.", "问海报是否已经印好，保留从句、原时态和被动语态。"],
            text: "The posters that Ava designed have already been printed.",
            choices: ["Have the posters that Ava designed already been printed?", "Were the posters that Ava designed already printed?", "Has the posters that Ava designed already been printed?"],
            hint: ["Which words say that someone printed the posters? Keep the passive form.", "想想海报是「被印出来」的。被动语态需要保留哪两个词？"],
            why: ["Move have from have been printed. Keep been printed and the whole clause that Ava designed.", "主句是 have been printed，只前移 have，留下 been printed。that Ava designed 说明是哪批海报。"]
          },
          {
            example: ["We can stay if it snows.", "[Can] we stay [if it snows]?"],
            note: ["Ask about staying. The if-clause states the condition in normal word order.", "问能不能留下，主句用 Can 提问。if it snows 只说条件，里面仍是主语在前。"],
            ask: ["Ask if the match can be moved in case of rain.", "如果下雨，比赛能改期吗？选出正确问法。"],
            text: "The match can be moved if it rains.",
            choices: ["Can the match be moved if it rains?", "Can the match be moved if does it rain?", "Can the match moved if it rains?"],
            hint: ["Only the main clause asks a question. The match is being moved by someone.", "只有主句在提问。比赛是被人改期的，别漏掉被动语态。"],
            why: ["Can starts the main question. Keep be moved for the passive and it rains after if.", "主句用 Can 提问，保留被动形式 be moved。if 后面仍按 it rains 的顺序说条件。"]
          },
          {
            example: ["The shop that sells maps opens at nine.", "[Does] the shop that sells maps [open] at nine?"],
            note: ["The main clause is “The shop opens at nine.” Change opens to open after does and keep sells.", "主句是商店九点开门。用了 Does，opens 变回 open。修饰商店的从句里仍然用 sells。"],
            ask: ["Ask about ownership now. Keep the description of the keys.", "问这些钥匙现在是否属于萨姆，保留钥匙原来的位置描述。"],
            text: "The keys that were on the table belong to Sam.",
            choices: ["Do the keys that were on the table belong to Sam?", "Were the keys that belong to Sam on the table?", "Does the keys that were on the table belong to Sam?"],
            hint: ["Find the subject of belong. Is it singular or plural?", "找到 belong 的主语。它是一个还是多个？"],
            why: ["The keys belong is plural and present, so use do. Were describes the earlier location in the relative clause.", "主句的 the keys 是复数，belong 表示现在，所以用 Do。were 留在描述先前位置的定语从句里。"]
          },
          {
            example: ["Jo had left before we arrived.", "[Had] Jo left [before we arrived]?"],
            note: ["Had left happened first. Move had to the front and leave the time clause alone.", "乔先离开，我们后到。提问时前移 had，保留时间从句 before we arrived。"],
            ask: ["Ask about finishing. Preserve the past perfect and the order of events.", "问团队是否在铃响前就已完成，保留过去完成时和事情的先后顺序。"],
            text: "The team had finished before the bell rang.",
            choices: ["Had the team finished before the bell rang?", "Did the team had finished before the bell rang?", "Had the team finished before did the bell ring?"],
            hint: ["The main clause already has a helping verb. Before introduces a time clause.", "主句已有助动词。before 后面的部分只交代时间。"],
            why: ["Had moves before the team. The time clause before the bell rang keeps its statement order.", "主句用 had finished，直接把 Had 移到 the team 前。before the bell rang 保持陈述语序。"]
          }
        ]
      }
    ]
  },
  {
    id: "wh-questions",
    name: ["Wh-questions", "特殊疑问句"],
    levels: [
      {
        goal: ["Pick a question word to find a person, thing, place, time or number.", "想知道谁、什么、哪里、何时或几个？先选一个疑问词。"],
        cards: [
          {
            example: ["[Who] is she?", "She is my aunt."],
            note: ["Who asks about a person.", "想知道她是谁，用 Who。可以回答「她是我姑姑」。"],
            ask: ["Ask for the boy’s name. His name is Tom.", "想知道这个男孩是谁。对方回答「他是汤姆」。"],
            text: "___ is he?",
            choices: ["Who", "Where", "When"],
            hint: ["Tom is a person's name.", "汤姆是一个人的名字。"],
            why: ["Who is he? asks for a person's identity. He is Tom.", "Who is he? 问的是「他是谁？」可以回答 He is Tom.（他是汤姆。）"]
          },
          {
            example: ["[What] is this?", "A kite."],
            note: ["Use what to ask for the name of a thing.", "想知道手里的东西叫什么，用 What。这里是一只风筝。"],
            ask: ["The answer is “A drum.” Which question asks for the thing?", "回答是「一面鼓」。哪一句在问这是什么东西？"],
            text: "A drum.",
            choices: ["What is this?", "Where is the drum?", "Is it a drum?"],
            hint: ["You want someone to name the thing, not just say yes.", "想让对方说出东西的名字，只回答「是」还不够。"],
            why: ["What is this? asks someone to name it. A drum is the name.", "What is this? 问「这是什么？」对方就可以说出 A drum（一面鼓）。"]
          },
          {
            example: ["[Where] is my hat?", "On the chair."],
            note: ["Where asks for a place. The hat is on the chair.", "Where 问位置。帽子在哪里？在椅子上。"],
            ask: ["Find your cat. The answer is “Under the bed.”", "猫在床底下。你想问猫在哪里，开头选哪个词？"],
            text: "___ is my cat?",
            choices: ["Where", "What", "Who"],
            hint: ["Under the bed tells you a place.", "「床底下」是一个位置。"],
            why: ["Where is my cat? asks for the cat's location.", "Where is my cat? 在找猫的位置，所以用 Where。"]
          },
          {
            example: ["[When] is lunch?", "At twelve."],
            note: ["When asks about time. Here lunch is at twelve.", "想知道午饭是什么时候，用 When。这里是十二点。"],
            ask: ["Ask about the time of the party.", "你想问聚会在什么时候。回答是「三点」。"],
            text: "___ is the party? — At three.",
            choices: ["When", "Who", "Where"],
            hint: ["At three tells you a time on the clock.", "At three 说的是钟表上的时间。"],
            why: ["When is the party? asks for a time. At three answers it.", "When is the party? 在问时间，At three（三点）就能回答。"]
          },
          {
            example: ["[How many] ducks can you see?", "Four ducks."],
            note: ["How many asks you to count. Use a plural noun like ducks.", "How many 问能数出几个，后面接复数名词 ducks。"],
            ask: ["Ask a friend to count the stars. You can see six.", "想知道有几颗星星。你数到了六颗。"],
            text: "___ stars can you see?",
            choices: ["How many", "How much", "Who"],
            hint: ["You can count stars one by one.", "星星可以一颗一颗地数。"],
            why: ["Use How many before a plural countable noun such as stars.", "stars 是能数的复数名词，用 How many 问有几颗。"]
          }
        ]
      },
      {
        goal: ["Decide what is missing. Compare asking who did it with asking what they did.", "想问的是做事的人，还是做了什么？看看疑问词后面要不要加助动词。"],
        cards: [
          {
            example: ["Mia likes apples.", "[What does] Mia [like]?"],
            note: ["Ask about apples. Keep Mia as the subject and use does with like.", "对 apples 提问。Mia 仍然是主语，What 后用 does，likes 变回 like。"],
            ask: ["Ask what Ben collects. You want the answer “Shells.”", "想让对方回答「贝壳」，怎么问本收集什么？"],
            text: "Ben collects shells.",
            choices: ["What does Ben collect?", "What does Ben collects?", "Who collects shells?"],
            hint: ["Keep Ben in the question. After does, use the base verb.", "问题里要保留 Ben。看到 does，想想后面动词的原形。"],
            why: ["What replaces shells. Ben is the subject, so use does Ben collect.", "What 代替 shells。本是做这件事的人，后面接 does Ben collect。"]
          },
          {
            example: ["Nina feeds the fish.", "[Who feeds] the fish?"],
            note: ["Who takes Nina's place as the subject. Keep feeds in this neutral question.", "问谁喂鱼，Who 直接替换 Nina，作主语。普通提问里保留 feeds。"],
            ask: ["Ask who kicked the ball.", "想知道谁踢了球，哪一句能问出「露西」？"],
            text: "Lucy kicked the ball.",
            choices: ["Who kicked the ball?", "What did Lucy kick?", "Who did Lucy kick?"],
            hint: ["Replace only Lucy. Leave the ball in the question.", "只把 Lucy 换掉，把球留在问题里。"],
            why: ["Who is the person doing the kicking. The rest stays kicked the ball.", "Who 在问踢球的人，直接作主语，后面保留 kicked the ball。"]
          },
          {
            example: ["We met at the pool.", "[Where did] we [meet]?"],
            note: ["Use where for the place. Did shows the past, so change met to meet.", "问地点用 Where。Did 表示过去，met 变回 meet。"],
            ask: ["Ask about the place. Keep the past tense.", "想问他们昨天在哪里吃午饭，选出正确问句。"],
            text: "They ate lunch in the park yesterday.",
            choices: ["Where did they eat lunch yesterday?", "Where did they ate lunch yesterday?", "When did they eat lunch in the park?"],
            hint: ["The answer is in the park. Did already tells you the time is past.", "想得到的回答是 in the park。Did 已经表示过去了。"],
            why: ["Where asks for the place. Use eat after did, even though the statement has ate.", "Where 问地点，Did 后用原形 eat。原句的 ate 不再保留过去式。"]
          },
          {
            example: ["The bus leaves at six.", "[What time does] the bus [leave]?"],
            note: ["Ask for a clock time with what time. Use does for one bus.", "想知道具体几点，用 What time。只有一辆车，提问用 does。"],
            ask: ["Find the exact time the film starts.", "问电影具体几点开始。"],
            text: "The film starts at seven.",
            choices: ["What time does the film start?", "What time do the film start?", "How long does the film last?"],
            hint: ["The answer is a clock time. The film is one thing.", "答案是钟表上的时刻。the film 只有一部。"],
            why: ["What time asks for seven o’clock. Does agrees with the film. How long asks about duration.", "What time 问几点，the film 搭配 does。How long 问的是持续多久。"]
          },
          {
            example: ["We stayed in because it rained.", "[Why did] we [stay] in?"],
            note: ["Why asks for the reason. Start the answer with because.", "Why 用来问原因。回答时可以从 because（因为）开始说。"],
            ask: ["Choose the question answered by “Because she was tired.”", "哪一句能用「因为她累了」来回答？"],
            text: "Ella went home early.",
            choices: ["Why did Ella go home early?", "When did Ella go home?", "Why did Ella went home early?"],
            hint: ["You want a reason. Which form of went follows did?", "想知道原因。再想想 did 后面要用 went 的哪种形式。"],
            why: ["Why asks for the reason. After did, change went to go.", "问原因用 Why。Did 已经表示过去，went 要变回 go。"]
          }
        ]
      },
      {
        goal: ["Ask for a detail while keeping the other clause in the right order.", "找准要问的细节。分清哪一层在提问，哪一层保留陈述语序。"],
        cards: [
          {
            example: ["Where is the station?", "Could you tell me [where the station is]?"],
            note: ["The outer question starts with Could you. Inside it, put the station before is.", "外层 Could you 已经在提问。嵌入的地点问题里，the station 放在 is 前面。"],
            ask: ["Complete this polite request for the location of the exit.", "想礼貌地问出口在哪儿，补全这句话。"],
            text: "Could you tell me ___?",
            choices: ["where the exit is", "where is the exit", "when the exit is"],
            hint: ["The whole question already starts with Could you. Find the subject in the inner clause.", "外层已经有 Could you。找到里面表示「出口」的主语，想想它和 is 的先后。"],
            why: ["Where asks for the location. In the embedded question, the exit comes before is.", "问位置用 where。在嵌入式问句中用陈述语序，先说 the exit，再说 is。"]
          },
          {
            example: ["The girl who won chose a book.", "[What did] the girl who won [choose]?"],
            note: ["Keep who won with the girl. Ask about the object of chose using did and choose.", "who won 说明是哪个女孩。要问她选了什么，主句把 chose 变成 did … choose。"],
            ask: ["Ask what he repaired. Keep the past tense and the description of the man.", "问这个人当时修了什么，保留过去时和说明他住在哪里的从句。"],
            text: "The man who lives next door repaired a clock.",
            choices: ["What did the man who lives next door repair?", "What does the man who lives next door repair?", "Who repaired a clock?"],
            hint: ["Put brackets around who lives next door. Which action happened in the past?", "先把 who lives next door 圈在一起。主句里哪个动作发生在过去？"],
            why: ["The answer is a clock. Did goes with repair, while who lives next door still describes the man.", "答案是 a clock。主句用 did … repair 提问，who lives next door 整体修饰 the man。"]
          },
          {
            example: ["I think Nora hid the map.", "[Who] do you think [hid the map]?"],
            note: ["Who is the subject of hid. Do belongs with you think. There is no extra subject before hid.", "Who 是里面 hid 的主语。do 只管外面的 you think，hid 前不用再放一个人。"],
            ask: ["Ask a friend to name the person they think wrote the note.", "问朋友「你觉得是谁写了纸条？」请对方说出写纸条的人。"],
            text: "You think someone wrote the note.",
            choices: ["Who do you think wrote the note?", "Who do you think the writer sent the note to?", "What do you think the writer wrote?"],
            hint: ["Replace someone with who. The rest of the inner clause starts with wrote.", "用 who 代替 someone。里面剩下的部分从 wrote 开始。"],
            why: ["Who stands for the writer in the inner clause. Do you think is the outer question frame.", "Who 在从句里就是写纸条的人。外层用 do you think，里面就接 wrote the note。"]
          },
          {
            example: ["When did the concert end?", "I wonder [when the concert ended]."],
            note: ["After I wonder, use subject then verb. The past moves from did to ended.", "I wonder 后面按主语加动词排列。去掉 did 后，用 ended 表示过去。"],
            ask: ["Report the question after “She asked”. Use the simple past for the event.", "把问句放在 She asked 后面。用一般过去时说火车到达的时间。"],
            text: "When did the train arrive? → She asked ___.",
            choices: ["when the train arrived", "when did the train arrive", "when the train arrive"],
            hint: ["Keep when, then put the subject first. The arrival happened in the past.", "保留 when，接着先放主语。到站这件事发生在过去。"],
            why: ["She asked when the train arrived. The reported question uses statement order and arrived shows the past.", "转述时用 when the train arrived。主语 the train 在动词前，arrived 表示过去。"]
          },
          {
            example: ["If the gate is locked, we will wait outside.", "[Where will] we wait [if the gate is locked]?"],
            note: ["Ask about the main action with where will. Keep the condition in statement order.", "用 Where will 问主句里等候的地点。if 引导的条件从句保持陈述语序。"],
            ask: ["Ask about the backup meeting place, keeping the condition.", "问如果图书馆关门，大家会在哪儿碰面。保留这个条件。"],
            text: "We will meet at the café if the library closes.",
            choices: ["Where will we meet if the library closes?", "Where we will meet if the library closes?", "Where will we meet if does the library close?"],
            hint: ["Only the part about meeting asks a direct question. Keep if and its subject together.", "直接提问的是「在哪儿碰面」。if 后面先说主语。"],
            why: ["Put will before we in the main question. The condition remains if the library closes.", "主问句把 will 放到 we 前面。条件从句仍是 if the library closes。"]
          }
        ]
      }
    ]
  },
  {
    id: "complete-sentences",
    name: ["Complete sentences", "辨认完整句子"],
    levels: [
      {
        goal: ["Read each line on its own. Find who or what it is about and what happens.", "把每行当作故事里单独的一句话。找找写的是谁，又说了什么。"],
        cards: [
          {
            example: ["The puppy", "The puppy [runs]."],
            note: ["The puppy names an animal. Runs tells us what it does and finishes the sentence.", "The puppy 只说了小狗。加上 runs，就讲清楚了它做什么。"],
            ask: ["Which line tells you what the duck does in a full sentence?", "哪一句完整地说出了小鸭子在做什么？"],
            text: "A duck",
            choices: ["A duck swims.", "A yellow duck.", "The little duck."],
            hint: ["Find the word that tells you an action.", "找一找，哪个词说出了鸭子的动作？"],
            why: ["A duck tells us who. Swims tells us what it does. Yellow and little only describe the duck.", "A duck 说的是谁，swims 说它游泳。yellow 和 little 只描述鸭子的样子。"]
          },
          {
            example: ["The sky blue", "The sky [is] blue."],
            note: ["Is connects the sky to its colour. A sentence can describe how something looks.", "is 把天空和蓝色连起来。描写样子也能说成完整的一句话。"],
            ask: ["Choose the complete sentence about the size of the box.", "选出完整的一句，告诉我们盒子有多大。"],
            text: "box / small",
            choices: ["The box is small.", "The small box.", "The box small."],
            hint: ["Look for a little verb that links the box to small.", "找一个能把 box 和 small 连起来的小动词。"],
            why: ["The box is small. The verb is links the box to its size.", "The box is small. 这句用 is 把盒子和它的大小连起来。"]
          },
          {
            example: ["Jumps high.", "[Leo] jumps high."],
            note: ["In this story we need a jumper. Add Leo to show who jumps.", "在故事里写「跳得高」，还少了谁在跳。补上 Leo 就说清楚了。"],
            ask: ["Finish the story sentence. A girl is the one laughing.", "故事里是一个女孩在笑。选出能补全这句话的开头。"],
            text: "___ laughs.",
            choices: ["The girl", "In the park", "Very loudly"],
            hint: ["Who is laughing? Find the person.", "谁在笑？找出写人的那一组词。"],
            why: ["The girl laughs. The other choices tell us where or how, leaving out the person.", "The girl laughs. 写清了谁在笑。其余两项只说地点或笑的样子。"]
          },
          {
            example: ["On the rug.", "[The dog sleeps] on the rug."],
            note: ["On the rug gives a place. The dog sleeps tells what happens there.", "On the rug 只说在地毯上。加上 The dog sleeps，就知道小狗在那里睡觉。"],
            ask: ["Which sentence tells what happens in the tree?", "哪一句完整地说出了树上发生的事？"],
            text: "in the tree",
            choices: ["A bird sings in the tree.", "In the tall tree.", "A bird in the tree."],
            hint: ["A place and a bird are there. Look for what the bird does.", "有了地点和小鸟，再找找小鸟做了什么。"],
            why: ["Sings turns the words about the bird and the tree into a complete sentence.", "加上 sings 就知道小鸟在树上唱歌了。A bird in the tree 只指出是哪只鸟。"]
          },
          {
            example: ["The cats playing.", "The cats [are playing]."],
            note: ["For an action happening now, playing needs a helper like are.", "要说猫正在玩，playing 前要有 are 帮忙。"],
            ask: ["The baby is asleep now. Choose the complete sentence with sleeping.", "宝宝现在正在睡觉。哪一句用 sleeping 把话说完整了？"],
            text: "The baby ___ sleeping.",
            choices: ["is", "very", "now"],
            hint: ["One baby is like he or she. Find the verb that goes with sleeping.", "一个宝宝可以用 he 或 she 代替。找出能和 sleeping 搭配的动词。"],
            why: ["The baby is sleeping. Is and sleeping together tell what is happening now.", "在「The baby is sleeping.」里，is 和 sleeping 一起说明宝宝正在睡觉。"]
          }
        ]
      },
      {
        goal: ["Spot a missing verb, a complete command or two ideas that need joining.", "找出缺少的动词，认出完整的指令，再试着把两句话接好。"],
        cards: [
          {
            example: ["A pile of books on my desk.", "A pile of books [fell] on my desk."],
            note: ["Of books describes the pile. Fell tells what happened to it.", "of books 说明是一摞书。加上 fell，才知道这一摞书掉到了桌上。"],
            ask: ["Which line can stand alone as a sentence in a story?", "故事里，哪一行能独立成为完整的句子？"],
            text: "a basket of apples",
            choices: ["A basket of apples rolled away.", "A big basket of apples.", "A basket of apples beside the cart."],
            hint: ["A long description still needs a verb that tells what happened.", "描写得再长，也要找找有没有动词告诉你发生了什么。"],
            why: ["Rolled tells what happened to the basket. The other lines name or describe it.", "rolled 写出了篮子滚走的动作。另两行只是在描述一个篮子。"]
          },
          {
            example: ["A classroom instruction", "[Close] your book."],
            note: ["A command can start with the base verb. The listener is the understood subject, you.", "指令可以直接以动词原形开头。听话的人就是省略的主语 you。"],
            ask: ["Which is a complete instruction for a teammate?", "你要给队友一个指令。哪一句是完整的指令？"],
            text: "the ball",
            choices: ["Pass the ball.", "Passing the ball.", "The ball near me."],
            hint: ["Imagine telling someone what to do. Start with a verb in its base form.", "试着直接告诉队友做什么。用动词原形开头。"],
            why: ["Pass the ball. is a command. The person receiving the instruction is understood.", "「Pass the ball.」就是「传球」。发指令时可以省略听话的那个人 you。"]
          },
          {
            example: ["We packed. We left.", "We packed [and] we left."],
            note: ["Each part can stand alone. And links the two actions in one sentence.", "前后各是一句完整的话，用 and 可以把两个动作连成一句。"],
            ask: ["Join both complete thoughts in one standard sentence.", "把两件事连成一个规范的句子，两件事都要说出来。"],
            text: "I waved. Max smiled.",
            choices: ["I waved, and Max smiled.", "I waved Max smiled.", "I waved, Max smiled."],
            hint: ["You have two subjects and two actions. Look for a joining word.", "有两个主语、两个动作。找一个可以连接两句话的词。"],
            why: ["And links two independent clauses. A comma alone cannot join these two statements in standard school writing.", "and 把两句独立的话接起来。按这里的书面语写法，两句之间只放一个逗号还不够。"]
          },
          {
            example: ["My brother washing his bike.", "My brother [was washing] his bike."],
            note: ["Washing describes an ongoing action. Was gives it a past time and completes the verb.", "washing 说的是正在做的动作，加上 was，才说清过去当时正在洗车。"],
            ask: ["Choose a full sentence about a game in progress yesterday.", "选出完整的一句，写昨天那时大家正在玩游戏。"],
            text: "Yesterday at four …",
            choices: ["Yesterday at four we were playing chess.", "Yesterday at four we playing chess.", "Yesterday at four playing chess."],
            hint: ["Find both the players and a past-tense helper before playing.", "找出下棋的人，再找 playing 前面表示过去的助动词。"],
            why: ["We is the subject. Were playing is the whole verb group for the action in progress.", "we 说明是谁，were playing 一起说出了当时正在做的事。"]
          },
          {
            example: ["The first runner to finish.", "The first runner to finish [cheered]."],
            note: ["To finish tells which runner. Cheered gives the runner a main action.", "to finish 说明是哪位跑者。cheered 才说出这位跑者做了什么。"],
            ask: ["Choose the complete statement about the plan.", "哪一句说清楚了计划最后有没有成功？"],
            text: "Our plan to build a raft …",
            choices: ["Our plan to build a raft worked.", "Our plan to build a raft.", "Our plan to build a raft on Saturday."],
            hint: ["To build tells you what the plan is. Look for what happened to the plan.", "to build 说明计划的内容。再找找计划后来怎么样了。"],
            why: ["Worked is the main verb. To build a raft only describes the plan.", "worked 是主句的动词，告诉我们计划成功了。to build a raft 只说明计划的内容。"]
          }
        ]
      },
      {
        goal: ["Find the part that can stand on its own when a sentence contains a dependent clause.", "从句也有自己的主语和动词。读完整句，找一找能独立表达意思的主句。"],
        cards: [
          {
            example: ["Because the trail was wet.", "Because the trail was wet, [we turned back]."],
            note: ["Because introduces a reason. Add a main clause to tell what happened as a result.", "Because 带出原因。补上主句 we turned back，才知道路湿带来了什么结果。"],
            ask: ["Finish the sentence as a complete account of what happened. Keep the reason.", "保留原因，选出能在故事里独立成句的一行。"],
            text: "Because our torch went out …",
            choices: ["Because our torch went out, we stopped.", "Because our torch went out in the cave.", "Because our torch went out while we were walking."],
            hint: ["The torch going out is the reason. Which line says what we did next?", "手电筒熄灭是原因。哪一行还写出了我们接着做了什么？"],
            why: ["We stopped is a main clause. Even adding while we were walking only gives more background.", "we stopped 可以独立成句。while we were walking 只补充时间，仍然缺少主句。"]
          },
          {
            example: ["The dog that chased the ball.", "The dog that chased the ball [came back]."],
            note: ["That chased the ball describes the dog. Take it out and you still have The dog came back.", "that chased the ball 修饰狗。先遮住它，还能读到主句 The dog came back."],
            ask: ["Which line has a main verb outside the relative clause?", "哪一行除了定语从句，还有主句自己的谓语动词？"],
            text: "The painting that won the prize …",
            choices: ["The painting that won the prize hangs upstairs.", "The painting that won the prize last spring.", "The painting that won the prize at our school."],
            hint: ["Cover that won the prize. Does the painting do or tell us anything now?", "遮住 that won the prize，再读一遍。剩下的部分说清楚画怎么样了吗？"],
            why: ["Won belongs to the relative clause. Hangs completes the main clause about the painting.", "won 在定语从句里，说明是哪幅画。主句靠 hangs 说明画挂在楼上。"]
          },
          {
            example: ["Although the hill was steep.", "Although the hill was steep, [we climbed it]."],
            note: ["Although sets up a contrast. The main clause gives the surprising outcome.", "Although 表示「虽然」，先铺垫。主句说出了出人意料的结果。"],
            ask: ["Keep although and finish the contrast in one standard sentence.", "保留 although，在一个规范的英文句子里把转折说完。"],
            text: "Although it was late …",
            choices: ["Although it was late, we finished the puzzle.", "Although it was late, but we finished the puzzle.", "Although it was late when we finished the puzzle."],
            hint: ["Find an independent result. Although already signals the contrast.", "找能独立成句的结果。although 已经表达了转折。"],
            why: ["We finished the puzzle stands alone. In this pattern, although introduces the first clause and the main clause needs no but.", "we finished the puzzle 能独立成句。前面有了 although，这种写法的主句就直接接上，不再加 but。"]
          },
          {
            example: ["What the dog found.", "[What the dog found] was a glove]."],
            note: ["The whole what-clause names a thing. Was a glove tells us what that thing was.", "What the dog found 整体表示「狗找到的东西」，作主语。was a glove 才把话说完。"],
            ask: ["Use the whole opening as the subject. Which sentence says what surprised the team?", "把开头这一整段作主语。哪一句完整地说出了什么让团队吃惊？"],
            text: "What the robot did next …",
            choices: ["What the robot did next surprised the team.", "What the robot did next in the lab.", "What the robot did next surprising the team."],
            hint: ["Replace the whole opening with It. Read the words that follow.", "把 What the robot did next 整段换成 It，试读后面的部分。"],
            why: ["It surprised the team is complete. Did is inside the subject clause. Surprised is the main verb.", "替换后是「It surprised the team.」意思完整。did 在主语从句里，surprised 是主句的动词。"]
          },
          {
            example: ["If you need help.", "If you need help, [call me]."],
            note: ["After the condition, a command can be the main clause. The listener is the implied subject.", "if 引出条件，主句可以是指令 call me。主语 you 省略了。"],
            ask: ["Choose a complete safety instruction with a condition.", "选出一句完整的提示，既说明条件，又告诉读者该做什么。"],
            text: "If the path is icy …",
            choices: ["If the path is icy, use the handrail.", "If the path is icy near the bridge.", "If the path is icy, using the handrail."],
            hint: ["Read only what comes after the comma. Could you say it as a command?", "只读逗号后面的部分。它能直接作为一句指令吗？"],
            why: ["If the path is icy gives the condition. Use the handrail is a complete command with an implied you.", "If the path is icy 交代条件，use the handrail 是完整的指令「请扶好扶手」，省略了主语 you。"]
          }
        ]
      }
    ]
  },
  {
    id: "end-punctuation",
    name: ["End punctuation", "选择句末标点"],
    levels: [
      {
        goal: ["Listen for a calm statement, a question or a shout. Choose . ? or !", "读读语气。是在平静地说、直接发问，还是大声感叹？选出 . ? 或 !"],
        cards: [
          {
            example: ["A calm statement", "[T]he kite is red[.]"],
            note: ["Start with a capital T. End this calm statement with a full stop.", "开头的 T 要大写。平静地告诉别人风筝是红色的，末尾用英文句号，一个小圆点。"],
            ask: ["Read this as a calm fact. Choose the final mark.", "平静地告诉别人你有一顶帽子。末尾加什么？"],
            text: "I have a hat___",
            choices: [".", "?", "!"],
            hint: ["You are simply telling someone something.", "你只是在告诉别人一件事。"],
            why: ["I have a hat. A full stop ends this calm statement.", "I have a hat. 这是平静的陈述，句末用英文句号。"]
          },
          {
            example: ["Asking for a yes or no", "Is the kite red[?]"],
            note: ["You are asking someone to answer. End the question with a question mark.", "在等别人回答风筝是不是红色的，问句末尾用问号。"],
            ask: ["Ask a friend if this is their bag.", "你想问朋友这是不是他的包，末尾放什么？"],
            text: "Is this your bag___",
            choices: ["?", ".", "!"],
            hint: ["Your friend can answer yes or no.", "你在等朋友回答「是」或「不是」。"],
            why: ["Is this your bag? asks a direct question, so use a question mark.", "Is this your bag? 是直接在问对方，末尾用问号。"]
          },
          {
            example: ["A happy shout", "Hooray[!]"],
            note: ["Show the excitement of a cheer with an exclamation mark.", "欢呼的时候，用感叹号把兴奋的语气写出来。"],
            ask: ["Your team just won. Show a loud, excited cheer.", "你们队赢啦！用哪个符号写出大声欢呼的激动？"],
            text: "We won___",
            choices: ["!", ".", "?"],
            hint: ["Imagine the whole team shouting together.", "想象全队一起欢呼的声音。"],
            why: ["We won! The exclamation mark shows the excitement you were asked to express.", "We won! 用感叹号写出激动的欢呼。平静地报道结果时也可以用句号。"]
          },
          {
            example: ["Looking for a place", "Where is the park[?]"],
            note: ["Use a question mark when you ask someone where to go.", "直接问别人公园在哪里，末尾用问号。"],
            ask: ["Ask for the name of an animal.", "你在问「这是什么动物？」末尾加什么？"],
            text: "What animal is this___",
            choices: ["?", "!", "."],
            hint: ["You want the other person to tell you the animal's name.", "你在等别人说出动物的名字。"],
            why: ["What animal is this? asks for information. The sentence ends with a question mark.", "What animal is this? 在向别人提问，要用问号。"]
          },
          {
            example: ["A quiet answer", "It is mine[.]"],
            note: ["A calm answer is a statement, even if it comes after a question.", "别人问完，你平静地说这是我的。回答这句话用句号。"],
            ask: ["You are asked “How old are you?” Give a calm answer.", "有人问你几岁。你平静地回答，回答的末尾用什么？"],
            text: "I am eight___",
            choices: [".", "!", "?"],
            hint: ["Look at your answer, not the question you heard.", "读读你自己回答的那一句。"],
            why: ["I am eight. You are telling someone your age, so use a full stop.", "I am eight. 你在陈述自己的年龄，所以用句号。"]
          }
        ]
      },
      {
        goal: ["Read the speaker's intention. A word like what can start more than one kind of sentence.", "读一读说话人的意思。同样是 What 开头，也可以有不同语气。"],
        cards: [
          {
            example: ["Show delight", "What a beautiful rainbow[!]"],
            note: ["What a … can express strong feeling. Here the speaker is admiring the rainbow.", "What a … 可以用来感叹。这里在赞叹彩虹好美，末尾用感叹号。"],
            ask: ["You are amazed by the size of the cake. Show strong surprise.", "蛋糕好大呀！用什么符号表达强烈的惊叹？"],
            text: "What a huge cake___",
            choices: ["!", "?", "."],
            hint: ["Are you asking for information or showing how amazed you are?", "读一遍，你是在等回答，还是在赞叹？"],
            why: ["What a huge cake! expresses amazement. The speaker already sees the cake.", "What a huge cake! 用 What a … 表达赞叹，感叹号最符合这种语气。"]
          },
          {
            example: ["Request a detail", "What time is it[?]"],
            note: ["What time asks for an answer. End this direct question with a question mark.", "What time 是在问具体时间，要别人回答，所以用问号。"],
            ask: ["You want the baker to tell you the flavour.", "你想请面包师告诉你蛋糕是什么口味。"],
            text: "What flavour is the cake___",
            choices: ["?", "!", "."],
            hint: ["The baker might answer “Lemon.”", "面包师可能回答「柠檬味」。"],
            why: ["What flavour is the cake? is a direct question about flavour.", "What flavour is the cake? 要对方说出口味，是直接问句，末尾加问号。"]
          },
          {
            example: ["A quiet instruction", "Please turn the page[.]"],
            note: ["A calm instruction can end with a full stop, even when it starts with please.", "语气平和的指令可以用句号。please 表示礼貌。"],
            ask: ["The teacher gives a quiet instruction, without shouting or asking a question.", "老师平静地给出一条指令。选符合这种语气的句末标点。"],
            text: "Please put your pencil down___",
            choices: [".", "?", "!"],
            hint: ["This is a gentle instruction. No spoken answer is needed.", "老师语气平和，只需要大家照做。"],
            why: ["Please put your pencil down. The full stop fits a calm instruction.", "Please put your pencil down. 平和的指令用句号就可以了。"]
          },
          {
            example: ["An urgent warning", "Watch out[!]"],
            note: ["Use an exclamation mark for a warning shouted to get attention quickly.", "有人大声发出紧急警告，用感叹号让人读出急切的语气。"],
            ask: ["A ball is flying towards your friend. Show an urgent shout.", "球正飞向你的朋友。你着急地大喊「快趴下！」"],
            text: "Get down___",
            choices: ["!", "?", "."],
            hint: ["Your friend must notice the danger right away.", "你的声音很急，要让朋友马上注意到危险。"],
            why: ["Get down! The exclamation mark gives this command the force of a shout.", "Get down! 这里要表达紧急的大喊，所以用感叹号。"]
          },
          {
            example: ["A question and a reply", "“Can I come[?]” “Yes, you can[.]”"],
            note: ["End the direct question first. Give the calm reply its own full stop.", "第一句直接提问，用问号。第二句平静回答，用句号。"],
            ask: ["Choose the two marks in order. A friend asks and you reply calmly.", "朋友提问，你平静地回答。按先后顺序选两个标点。"],
            text: "“Did you find it___”  “Yes, I did___”",
            choices: ["?  .", ".  ?", "!  ?"],
            hint: ["Which speaker needs an answer? Which speaker gives one?", "谁在等回答？谁在给出答案？"],
            why: ["“Did you find it?” asks a question. “Yes, I did.” is the reply.", "“Did you find it?” 是提问，用问号。“Yes, I did.” 是平静回答，用句号。"]
          }
        ]
      },
      {
        goal: ["Read the whole sentence. Does the speaker ask directly or report an idea inside a clause?", "先看整句话是在提问还是陈述。藏在从句里的疑问词，能决定句末标点吗？"],
        cards: [
          {
            example: ["A direct question with a clause", "Do you know where the key is[?]"],
            note: ["The outer Do you know asks a direct question. Where the key is gives its content.", "Do you know 是外层的直接提问。where the key is 说的是想知道的内容，整句用问号。"],
            ask: ["Ask someone directly whether they remember the starting time.", "你在直接问对方是否记得开始时间。整句用什么标点？"],
            text: "Do you remember when the show starts___",
            choices: ["?", ".", "!"],
            hint: ["Read just Do you remember … first. Is the listener expected to reply?", "先读外层 Do you remember …，想想是不是在等对方回答。"],
            why: ["Do you remember …? asks directly. When the show starts stays in statement order inside it.", "Do you remember …? 是直接提问，用问号。里面的 when the show starts 保持陈述语序。"]
          },
          {
            example: ["Reporting a thought", "I wonder where the key is[.]"],
            note: ["I wonder states a thought. The question word where belongs to the embedded clause.", "I wonder 平静地说出心里的疑惑。where 在从句里，整句仍用句号。"],
            ask: ["The writer calmly records a thought in a diary.", "作者在日记里平静地写下自己的想法，整句末尾加什么？"],
            text: "I wonder why the lights went out___",
            choices: [".", "?", "!"],
            hint: ["What is the outer part of the sentence doing? Read I wonder again.", "再读 I wonder，看看外层是在说自己的想法，还是直接向人提问。"],
            why: ["I wonder … states a thought. Why the lights went out is an embedded question, so the diary statement takes a full stop.", "I wonder … 说的是自己的想法。why the lights went out 是嵌入的疑问，外层是陈述，末尾用句号。"]
          },
          {
            example: ["A reported question", "Dad asked whether I was ready[.]"],
            note: ["Dad asked reports a past event. Whether introduces the question that was asked.", "Dad asked 在转述爸爸之前问过的事。whether 引出问题内容，叙述句用句号。"],
            ask: ["Report the coach's question in a calm sentence, without quoting it.", "平静地转述教练问过的事。整句应该如何收尾？"],
            text: "The coach asked if we had packed our boots___",
            choices: [".", "!", "?"],
            hint: ["Look at The coach asked. Is the writer speaking directly to the team?", "先看 The coach asked。作者是在直接问队员吗？"],
            why: ["The coach asked reports what happened. If means whether here, so the complete report ends with a full stop.", "The coach asked 在叙述已经发生的事。if 在这里表示「是否」，整个转述句用句号。"]
          },
          {
            example: ["A question after a condition", "If it rains, will you stay[?]"],
            note: ["If it rains gives a condition. The main clause will you stay asks a direct question.", "If it rains 只说条件。主句 will you stay 在提问，因此整句末尾用问号。"],
            ask: ["You want a reply about meeting later. Choose the final mark.", "你在等对方回答能否晚些见面。整句末尾用什么？"],
            text: "If the bus is late, can we meet at six___",
            choices: ["?", ".", "!"],
            hint: ["Set the words before the comma aside and read what follows.", "先遮住逗号前面的条件，只读后半句。"],
            why: ["Can we meet at six? is the main question. Adding a condition at the start keeps the question mark.", "主句 Can we meet at six? 是直接提问。前面加上 if 条件从句，句末仍然用问号。"]
          },
          {
            example: ["A strong reaction", "How lucky we were that the gate was open[!]"],
            note: ["How lucky expresses strong feeling. The that-clause tells us why we felt lucky.", "How lucky 表达强烈感叹，that 从句说明幸运在哪里。整句用感叹号。"],
            ask: ["Show strong amazement at the speed of the robot your class made.", "你们班造的机器人跑得太快了！选出最能表达强烈惊叹的句末标点。"],
            text: "How fast the robot that our class built can run___",
            choices: ["!", "?", "."],
            hint: ["Cover that our class built. Compare How fast the robot can run with How fast can the robot run.", "遮住 that our class built。看看 can 是在 the robot 前面，还是在它后面。"],
            why: ["The main exclamation is How fast the robot can run! The relative clause identifies the robot. A direct question would start How fast can the robot …?", "主干是 「How fast the robot can run!」表达惊叹。that our class built 修饰机器人。直接提问才用 How fast can the robot …?"]
          }
        ]
      }
    ]
  }
];
