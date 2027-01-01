// The four scenes share the same character and action.
const jumpArt = `<svg viewBox="0 0 146 114" id="scene-pic" aria-hidden="true">
          <defs>
            <g id="rabbit" stroke="#1d4942" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10 61q-12-6-10 4t12 4" fill="#fffaf2"/>
              <path d="M17 69l-11 9q-10 3-6 10t24-9M38 71l12 6q5-5 9-2c8 6-1 19-25 6" fill="#fffaf2"/>
              <path d="M18 48q-9 9-8 23 16 8 33-1l-6-21" fill="#ffd45d"/>
              <path d="M13 52q-13 3-14-7t15 0m23 10q14-1 16-10t-14-1" fill="#fffaf2"/>
              <path d="M10 25C-16-4 8-10 20 21q4-1 9 0C32-9 49-6 40 24 74 49 23 65 6 49Q-8 37 10 25Z" fill="#fffdf9"/>
              <path d="M5 9l8 11m24-12-3 11" stroke="#ffaabc" stroke-width="4"/>
              <path d="M16 36v2m19-2v2" stroke-width="3.7"/>
              <path d="M23 41q3 4 6 0" fill="none"/>
              <path d="M9 42h3m27-1h3" stroke="#ffb4bb" stroke-width="4"/>
            </g>
            <g id="clock" stroke="#214d49" stroke-width="2" stroke-linecap="round">
              <circle r="15.5" fill="#fffdf9"/><path d="M0-10v10l-7 4" fill="none"/><circle r="1.4" fill="#214d49"/>
            </g>
          </defs>
          <rect y="2" x="2" width="142" height="110" rx="18" fill="#d8f3fc"/>
          <circle cx="27" cy="23" r="12" fill="#ffce53"/>
          <path d="M2 88Q36 63 76 88Q98 64 144 80V94Q144 112 126 112H20Q2 112 2 94Z" fill="#8ddab4"/>
          <path d="M6 103Q46 77 112 112H19Q11 112 6 103" fill="#5bc69a"/>
          <ellipse cx="68" cy="99" rx="19" ry="4" fill="#317b67" opacity=".35"/>
          <g class="single">
            <path d="M22 79Q32 49 48 42M94 46Q113 61 120 86" stroke="#308b71" stroke-width="2.2" stroke-dasharray="2 5" stroke-linecap="round" fill="none"/>
            <use href="#rabbit" transform="translate(42 11) rotate(-8 24 44) scale(.87)"/>
          </g>
          <g class="at8">
            <use href="#clock" transform="translate(120 26)"/>
            <path d="M14 51v-11h12m74 0h10v11m0 27v11h-10m-74 0H14V78" stroke="#205f57" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          </g>
          <g class="sun">
            <path d="M27 6v4M10 23h4M42 23h4M16 12l-3-3m26 3 3-3m-3 25 3 3m-26-3-3 3" stroke="#ec9136" stroke-width="2" stroke-linecap="round"/>
            <path d="m113 11 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#eb7298"/>
          </g>
          <g class="daily">
            <path d="M46 3v108m50-108v108" stroke="#fff" stroke-width="3.5"/>
            <circle cx="71" cy="23" r="12" fill="#ffce53"/><circle cx="119" cy="23" r="12" fill="#ffce53"/>
            <use href="#rabbit" transform="translate(11 41) scale(.53)"/>
            <use href="#rabbit" transform="translate(57 38) scale(.53)"/>
            <use href="#rabbit" transform="translate(106 42) scale(.53)"/>
          </g>
          <g class="memory">
            <use href="#rabbit" transform="translate(14 50) scale(.5)" opacity=".56"/>
            <use href="#rabbit" transform="translate(57 14) scale(.55)"/>
            <use href="#rabbit" transform="translate(103 51) scale(.5)" opacity=".56"/>
            <path d="M14 48q26-34 39-21m40 0q21 4 34 20l-11-3m11 3-1-11" fill="none" stroke="#256850" stroke-width="2.2" stroke-linecap="round"/>
          </g>
        </svg>`;

function jumpingStories() {
    const t = (zh, en) => lang === "zh" ? zh : en;
    return {
      routine:{
        tab:t("每天早上","Every day"), tense:t("一般现在时 · 说习惯","Simple present · A habit"),
        verb:"jumps", when:"every morning",
        caption:t("小兔每天早上都跳。","Bunny does this every morning."),
        steps:[
          [t("小兔只跳过一次吗？","Does Bunny do this just once?"),t("看看三幅小图，每天太阳升起来，小兔都会跳。<b>every morning</b> 就是“每天早上”。","Look at the three sunrises. Bunny jumps <b>every morning</b>. He does it again and again.")],
          [t("说习惯，用一般现在时","Tell us about a habit"),t("就算小兔现在在睡觉，你也可以说他每天早上都跳。这句话讲的是他的习惯。","Bunny might be asleep right now. We can still talk about his morning habit in the simple present.")],
          [t("He 后面，jump 加一个 s","Add s to jump after he"),t("这里用 <b>He</b> 指小兔。说平常做的事，我们说 <b>I jump</b>（我跳），换成他就说 <b>He jumps</b>（他跳）。","<b>He</b> stands for Bunny. For this habit, say <b>I jump</b> about yourself and <b>He jumps</b> about Bunny.")]
        ],
        why:t("每天都跳，为什么不用 jumping？","Why use jumps for a habit?"),
        note:t("想一想，你每天刷牙，可你读这句话时可能没有在刷牙。问“他每天做什么？”就回答 <b>He jumps every morning.</b> 问“他现在正在做什么？”才需要看看他眼下的动作。","You brush your teeth every day, even if you aren’t brushing them right now. <b>He jumps every morning.</b> tells us his routine. To describe what he is doing right now, look at him first."),
        chunks:[["jumps",t("跳。jump 加 s，和这里的 He 搭配。","Jump with an s for he in the simple present.")],["every morning",t("每天早上。every 是每一个，morning 是早上。","Every single morning, again and again.")]]
      },
      past:{
        tab:t("昨天","Yesterday"), tense:t("一般过去时 · 说发生的事","Simple past · An event"),
        verb:"jumped", when:"yesterday",
        caption:t("小兔昨天跳了。","Bunny made a jump yesterday."),
        steps:[
          [t("想想昨天发生了什么","What happened yesterday?"),t("小兔昨天做了什么？看这幅图，他蹬地、跳起、落地。我们把这一跳当成一件事来说。","Bunny pushed off, went up and landed. We’re telling the whole jump as one event.")],
          [t("昨天已经过去了","Yesterday is in the past"),t("<b>yesterday</b> 是“昨天”。我们在回忆昨天发生的一件事，所以用一般过去时。","<b>Yesterday</b> is a day that has passed. Use the simple past to tell what happened.")],
          [t("jump 后面加 ed","Add ed to jump"),t("这个词的过去式是 <b>jumped</b>。即使主角是 He，这里也说 <b>He jumped</b>。不再加 s。","The past of jump is <b>jumped</b>. With he, it stays the same. Say <b>He jumped</b> without an extra s.")]
        ],
        why:t("说了八点，就一定要用进行时吗？","Does a clock time always mean progressive?"),
        note:t("<b>He jumped at eight.</b> 他八点跳了一下。你在说起跳这件事。<br><b>He was jumping at eight.</b> 八点那会儿他正在跳。你在描述当时看到的动作。两句都有八点，讲的重点不同。","<b>He jumped at eight.</b> tells when the jump happened.<br><b>He was jumping at eight.</b> describes an action already in progress at eight. The time fits both sentences."),
        chunks:[["jumped",t("跳了。jump 加 ed，讲已经发生的事。","Jump plus ed. The jump happened in the past.")],["yesterday",t("昨天，也就是今天的前一天。","The day before today.")]]
      },
      now:{
        tab:t("此刻","Right now"),tense:t("现在进行时 · 眼下正在做","Present progressive · Right now"),
        verb:"is jumping",when:"now",
        caption:t("快看，小兔正在跳！","Look! Bunny is in midair."),
        steps:[
          [t("快看，他在做什么？","Quick, what’s he doing?"),t("小兔的脚还没落地。<b>now</b> 是“现在”，我们要告诉朋友眼前正在发生的事。","Bunny’s feet are still off the ground. <b>Now</b> tells us to look at what is happening this very moment.")],
          [t("先给 He 找个搭档","Find a partner for he"),t("要说他现在正在做什么，先说 <b>He is</b>。这里的 <b>is</b> 是 be 动词的一种写法。","To describe him in action right now, start with <b>He is</b>. The word <b>is</b> is a form of the verb be.")],
          [t("再把 jump 变成 jumping","Then change jump to jumping"),t("给 jump 加上 ing。把 <b>is</b> 和 <b>jumping</b> 放在一起读，<b>is jumping</b> 就是“正在跳”。","Add ing to jump. Read the pair together. <b>Is jumping</b> tells us the jump is happening now.")]
        ],
        why:t("为什么不能只说 He jumping now？","Why does He jumping now need another word?"),
        note:t("英语里，要用一个完整的句子说“他正在跳”，得给 jumping 找个搭档。这里用 <b>He is jumping now.</b> 也可以把 He is 连起来说成 <b>He’s jumping now.</b>","For a full sentence about an action in progress, jumping needs a partner. Say <b>He is jumping now.</b> You can also shorten He is to He’s and say <b>He’s jumping now.</b>"),
        chunks:[["is",t("和 He 搭配，告诉我们说的是现在。","Goes with he and points to the present.")],["jumping",t("jump 是跳。和 is 一起表示正在跳。","Join it to is to show the jump in progress.")],["now",t("现在，就在你眼前。","At this very moment.")]]
      },
      then:{
        tab:t("昨天早上 8 点","Yesterday at 8"),tense:t("过去进行时 · 那时正在做","Past progressive · In progress then"),
        verb:"was jumping",when:"at eight yesterday morning",
        caption:t("昨天早上八点，小兔正在跳。","The photo caught Bunny in midair."),
        steps:[
          [t("先看看照片是几点拍的","When was the photo taken?"),t("<b>yesterday morning</b> 是“昨天早上”，<b>at eight</b> 是“在八点”。照片拍的是过去的一个瞬间。","<b>Yesterday morning</b> puts us in the past. <b>At eight</b> tells us exactly when the camera clicked.")],
          [t("拍照那一刻，他在做什么？","What was he doing at that moment?"),t("看，小兔的脚还在半空中！你想说的是“那时正在跳”。<b>jump</b> 是“跳”，加上 ing，变成 <b>jumping</b>。","Look at his feet. He’s in midair! We want to describe the action in progress. Add ing to <b>jump</b> to make <b>jumping</b>.")],
          [t("同样在跳，is 怎么变成了 was？","Why does is change to was?"),t("“正在”也可以发生在过去。眼前的小兔正在跳，说 <b>He is jumping.</b> 换成昨天的照片，<b>is</b> 变成 <b>was</b>，<b>jumping</b> 留下来。读一读，<b>He was jumping.</b>","Watching Bunny now, say <b>He is jumping.</b> For yesterday’s photo, change <b>is</b> to its past form, <b>was</b>. Together, <b>He was jumping.</b> shows the action in progress then.")]
        ],
        why:t("was 在这里是什么意思？能省掉吗？","What does was do here? Can we leave it out?"),
        note:t("这里的 <b>is</b> 和 <b>was</b> 都来自 be 这个动词。它们和 jumping 一起说，不用把 be 单独翻成“是”。<br>只说 <b>He jumping.</b>，句子少了一个词。加上 <b>is</b>，说他现在正在跳。加上 <b>was</b>，说他那时正在跳。","Both <b>is</b> and <b>was</b> are forms of be. Read each one together with jumping.<br><b>He jumping.</b> is missing a word. Add <b>is</b> for an action in progress now or <b>was</b> for one in progress then."),
        chunks:[["was",t("is 的过去式。这里和 He 搭配，把时间带回过去。","The past of is. It goes with he here.")],["jumping",t("跳。和 was 一起读，就是“当时正在跳”。","Read it with was for an action in progress then.")],["at eight",t("在八点。at 后面跟具体钟点。","At tells us the clock time.")],["yesterday morning",t("昨天早上。整句的时间放在了最后。","The morning before today. This time phrase comes last.")]]
      }
    };
  }
