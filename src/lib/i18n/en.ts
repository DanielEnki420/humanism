// Englische Texte der Seite.
import type { Translation } from "./types";

export const en: Translation = {
  meta: {
    title: "Secular Humanism – An Introduction",
    description:
      "An introduction to secular humanism: principles, ethics without God, the history of ideas and the numbers, with checked sources.",
  },
  nav: {
    idea: "Idea",
    principles: "Principles",
    foundation: "Foundation",
    science: "Science",
    ethics: "Ethics",
    distinctions: "Distinctions",
    history: "History",
    documents: "Documents",
    data: "Data",
    objections: "Objections",
    glossary: "Glossary",
  },
  hero: {
    badge: "An introduction to a modern worldview",
    title: [{ t: "Secular Humanism" }],
    subtitle: "What humanists hold to be right, what they draw on, and what they disagree about.",
    ctaPrimary: "Explore the principles",
    ctaSecondary: "Learn more",
    byline: "An introduction by Daniel Buttadauro · Updated October 2026",
  },
  mission: {
    label: "Our mission",
    statement: [
      { t: "Education for a " },
      { t: "more humane togetherness", em: true },
      { t: " – grounded in reason, dignity and openness." },
    ],
    note: "An invitation to everyone seeking orientation with an open mind – across cultures, generations and convictions.",
  },
  idea: {
    label: "The Idea",
    heading: "What is secular humanism?",
    lead: [
      { t: "Secular humanism places the " },
      { t: "human being", em: true },
      { t: ", reason, science and ethical responsibility at the centre." },
    ],
    body: "It is a life-affirming attitude oriented towards what we can observe, understand and shape together – carried by empathy, curiosity and trust in the human ability to make the world better.",
  },
  principles: {
    label: "Principles",
    heading: "Six principles",
    intro:
      "Humanism has no creed, but it has convictions almost all humanists share. The six below are not an official list but a summary; the Amsterdam Declaration of Humanists International puts them in similar terms.",
    items: [
      {
        title: "Critical thinking",
        text: "A claim is not true because an authority asserts it, a tradition hands it down or many people share it. Humanists ask for reasons: what is the evidence, what speaks against it, and how would we notice if we were wrong? That explicitly applies to one's own convictions too. Thinking critically does not mean rejecting everything; it means making one's agreement depend on the quality of the arguments.",
      },
      {
        title: "Scientific knowledge",
        text: "So far the most reliable way to find things out about the world is the scientific one: state conjectures so that they can fail, test them against experience, and publish the results so that others can check them. Scientific knowledge is therefore always provisional, and that is precisely its strength, because it can be corrected. When medicine recommends a treatment, the recommendation should rest on controlled trials, not on habit or tradition.",
      },
      {
        title: "Compassion",
        text: "In the humanist view, morality needs no supernatural foundation. It arises because people are vulnerable, depend on one another and are able to put themselves in someone else's place. Empathy alone is not enough, since it tends to favour those close to us; it has to be extended by reflection that includes strangers and people not yet born. Conflicts are settled by talking, not by appeal to an authority that cannot be questioned.",
      },
      {
        title: "Human rights",
        text: "Every person has the same dignity, regardless of origin, sex, sexual orientation or belief. The Universal Declaration of Human Rights of 1948 put this idea into a text that states can be held to. For humanists it explicitly includes freedom of religion: the right to have a religion, to have none, or to change it (cf. Art. 18). Rights matter most precisely when a majority would rather deny them to a minority.",
      },
      {
        title: "Responsibility",
        text: "Whoever does not count on an afterlife or on divine intervention sees responsibility for the state of the world as lying with people themselves. That concerns one's own conduct, for instance when shopping, but also problems that can only be solved together: climate change, poverty, pandemics. Humanist ethics also takes in people who are not yet born. What is used up today will be missing for them tomorrow.",
      },
      {
        title: "Free thought",
        text: "No one has to adopt the worldview they were born into. Humanism encourages asking questions, including uncomfortable ones, and forming one's own convictions. That includes being willing to change them when a better argument comes along. Free thought needs free speech: where criticism of ideas, religious ones included, is punished, no conviction can prove itself.",
      },
    ],
  },
  foundation: {
    label: "The Foundation",
    quote: [
      { t: "“Secular humanism rests on " },
      { t: "reason", em: true },
      { t: ", " },
      { t: "experience", em: true },
      { t: " and " },
      { t: "human well-being", em: true },
      { t: ".”" },
    ],
    cards: [
      {
        k: "Reason",
        v: "Arguments are tested, not believed. Clarity comes from thinking.",
      },
      {
        k: "Experience",
        v: "Reality is our teacher – observable, shareable, learnable.",
      },
      {
        k: "Well-being",
        v: "The measure of ethical action is the welfare of all people and living beings.",
      },
    ],
  },
  science: {
    label: "Science",
    heading: "How we gain reliable knowledge",
    intro: "Principle 2 in practice: science is not a belief but a self-correcting method.",
    items: [
      {
        title: "Hypothesis & test",
        text: "A conjecture is framed so that reality could refute it – and then tested.",
      },
      {
        title: "Falsifiability",
        text: "For Karl Popper, a theory is empirical science only if observations could refute it; he called this a criterion of demarcation. What excludes nothing explains nothing.",
      },
      {
        title: "Correlation ≠ causation",
        text: "Two things occurring together does not mean one causes the other.",
      },
      {
        title: "Peer review",
        text: "Independent experts check method and results before publication. This catches many errors but not all; a finding becomes robust only when others can replicate it.",
      },
      {
        title: "Provisional consensus",
        text: "Knowledge holds until better evidence corrects it. Error is part of progress, not its opposite.",
      },
    ],
    source:
      "Falsifiability after Karl Popper, “Logik der Forschung” (Vienna: Springer, published late 1934, imprint 1935; English: “The Logic of Scientific Discovery”, 1959). The other points are general standards of scientific method.",
  },
  ethics: {
    label: "Ethics",
    heading: "Where do values come from without a god?",
    intro: "Morality needs no supernatural source – it can be justified.",
    items: [
      {
        title: "Empathy & evolution",
        text: "Cooperation and compassion are deeply rooted in social beings – morality has a natural origin.",
        example:
          "Animal ethics: Peter Singer argues that a sentient animal's interest in not suffering counts just as much as a human's interest of equal strength (the principle of equal consideration of interests). He grounds this in impartial weighing of consequences, not in religion.",
      },
      {
        title: "Social contract",
        text: "Rules hold because they make living together better for all, not because they are commanded.",
        example:
          "Assisted dying: The debate around assisted suicide shows how societies negotiate rules on the basis of dignity and autonomy – without divine command as the deciding principle.",
      },
      {
        title: "Well-being as the measure",
        text: "Good is what reduces suffering and enables flourishing – judged by real consequences for sentient beings.",
        example:
          "AI ethics: Whether AI systems should replace human jobs is assessed humanistically by real consequences for well-being and equal opportunity – not by tradition or authority.",
      },
    ],
    source:
      "This site holds a naturalistic, evolution-grounded ethics – in the tradition of Paul Kurtz's secular humanism and Michael Schmidt-Salomon's work (Giordano-Bruno-Stiftung). Deriving ethical norms from natural facts (the is–ought problem) remains philosophically contested – see “What's Disputed”.",
  },
  distinctions: {
    label: "Distinctions",
    heading: "What humanism is not",
    intro: "Four common mix-ups – and why they miss the point.",
    affirmLabel: "Humanism is",
    affirmText:
      "a positive stance on life with its own values – carried by reason, dignity and responsibility.",
    items: [
      {
        title: "Atheism",
        text: "means only the absence of belief in gods, or their denial, and supplies no criterion for right action by itself. Humanism must give that criterion explicitly – and does.",
      },
      {
        title: "Secularism",
        text: "is a political principle – the separation of state and religion. A secularist can be religious; a humanist also takes a substantive stance.",
      },
      {
        title: "Nihilism",
        text: "denies that there is objective meaning. Humanism doesn't claim the opposite, but finds meaning in this world: in relationships, knowledge and action.",
      },
      {
        title: "Anti-theism",
        text: "actively fights religion as harmful. Humanism defends freedom of belief – including that of believers, as long as it leaves others theirs.",
      },
    ],
  },
  disputes: {
    label: "Disputes",
    heading: "What's Disputed",
    intro:
      "Humanism is not a closed doctrine. These four questions are genuinely contested within the humanist tradition itself.",
    items: [
      {
        title: "Maximise well-being, or respect rights?",
        text: "Some humanists judge consequentially: good is whatever produces the most well-being. Others insist on inalienable rights that can't be traded off against a benefit – an unresolved core conflict.",
      },
      {
        title: "Worldview or just a method?",
        text: "Is humanism a positive stance on life with its own values – or just a method of thinking (reason, evidence) that doesn't itself prescribe content? Both readings have defenders.",
      },
      {
        title: "The human at the centre – rightly so?",
        text: "This site puts the human being at the centre. Peter Singer's influential critique of speciesism holds that this is exactly an unjustified bias in favour of one's own species.",
      },
      {
        title: "Is “humanism” even the right word?",
        text: "Heidegger charges the term itself with presupposing a fixed “essence of man” before even asking what being human means. Some humanists push back; others partly accept the critique.",
      },
    ],
  },
  history: {
    label: "History of Ideas",
    heading: "From Charvaka to the present",
    intro: "Humanist ideas are not a modern invention – they run across cultures and millennia.",
    items: [
      {
        year: "~600 BCE",
        title: "Charvaka (India)",
        text: "An early materialist school: only direct perception counts as a valid source of knowledge, not inference or testimony. The dating is uncertain; the teaching survives almost only in quotations by its opponents.",
      },
      {
        year: "~500 BCE",
        title: "Confucius (China)",
        text: "An ethic of humaneness (rén): “What you do not want done to yourself, do not do to others” (Analects, Book XV) – reciprocity, not divine command.",
      },
      {
        year: "~450 BCE",
        title: "Protagoras",
        text: "“Man is the measure of all things” – the human being moves to the centre of thought.",
      },
      {
        year: "~300 BCE",
        title: "Epicurus",
        text: "“Death is nothing to us: while we exist, death is not yet present, and when death is present, we no longer exist” (Letter to Menoeceus) – ethics from experience, not fear of the gods.",
      },
      {
        year: "c. 1500",
        title: "Renaissance Humanism",
        text: "Erasmus of Rotterdam and others place education, language and human dignity at the centre.",
        figure: {
          src: "/faksimiles/duerer-erasmus-1526.webp",
          alt: "Engraving: Erasmus writing at a lectern, surrounded by books",
          caption:
            "Albrecht Dürer, Erasmus of Rotterdam, engraving, 1526. National Gallery of Art, Washington (CC0)",
        },
      },
      {
        year: "c. 1750",
        title: "The Enlightenment",
        text: "“Dare to know! Have the courage to use your own understanding!” (Kant, What Is Enlightenment?, 1784) – Hume, Kant and Voltaire champion reason and individual freedom.",
        figure: {
          src: "/faksimiles/kant-aufklaerung-1784.webp",
          alt: "First page of Kant's essay in blackletter, beginning “Aufklärung ist der Ausgang des Menschen …”",
          caption:
            "Kant, “An Answer to the Question: What Is Enlightenment?”, first page. First printed 1784; shown here from his Vermischte Schriften, vol. 2 (Halle 1799)",
        },
      },
      {
        year: "1859",
        title: "Darwin's theory of evolution",
        text: "“On the Origin of Species” offers a natural explanation for the diversity of life.",
        figure: {
          src: "/faksimiles/darwin-origin-1859.webp",
          alt: "Title page of the first edition of On the Origin of Species",
          caption:
            "Darwin, On the Origin of Species, title page of the first edition, London 1859. Biodiversity Heritage Library (public domain)",
        },
      },
      {
        year: "1927",
        title: "Bertrand Russell",
        text: "“Why I Am Not a Christian” turns sceptical, reason-led thinking into a public stance.",
      },
      {
        year: "1933",
        title: "Humanist Manifesto I",
        text: "Drafted by Roy Wood Sellars and signed by John Dewey among others: modern secular humanism set out as a programme for the first time.",
      },
      {
        year: "1946/47",
        title: "Heidegger – Critique of Humanism",
        text: "“Letter on Humanism”: Heidegger charges humanism with always defining the human as merely one being among others, instead of asking about its relation to Being itself.",
      },
      {
        year: "1948",
        title: "Universal Declaration of Human Rights",
        text: "The UN enshrine universal dignity and rights – a humanist milestone.",
      },
      {
        year: "1952",
        title: "Founding of the IHEU",
        text: "Humanist organisations unite as the International Humanist and Ethical Union – today Humanists International.",
      },
      {
        year: "1999",
        title: "Sloterdijk – the “Human Zoo” controversy",
        text: "“Rules for the Human Zoo”, written explicitly as a reply to Heidegger's Letter, sparks a fierce newspaper debate over genetic engineering and the limits of humanism, in which Sloterdijk attacked Jürgen Habermas in an open letter.",
      },
      {
        year: "2002",
        title: "Amsterdam Declaration",
        text: "The World Humanist Congress sets out the principles of modern, secular humanism in a defining statement.",
      },
    ],
  },
  documents: {
    label: "Key Documents",
    heading: "What humanism appeals to",
    intro:
      "Programmatic texts – linked to the originals. Manifesto I (1933) and Manifesto III (2003) show humanism correcting itself, just like the science it champions.",
    items: [
      { desc: "The first programmatic declaration of secular humanism." },
      { desc: "A response to war and crisis – human rights and a global ethic." },
      { desc: "“Humanism and Its Aspirations” – today's concise statement." },
      { desc: "The official statement of principles of the worldwide humanist movement." },
      {
        name: "Universal Declaration of Human Rights",
        desc: "Universal dignity and rights – a humanist milestone.",
      },
    ],
  },
  data: {
    label: "Data & Facts",
    heading: "The religiously unaffiliated in numbers",
    intro:
      "How many people identify as religiously unaffiliated? The shares vary widely between countries.",
    chartCaption: "Share of religiously unaffiliated people",
    chooseYear: "Choose year",
    changeLabel: "since 2010",
    worldNote:
      "Worldwide, around 1.9 billion people (~24%) are religiously unaffiliated – the third-largest group after Christians and Muslims. Between 2010 and 2020 the share grew mainly because people left their religion, most of them raised Christian; most clearly in North America (+13 pts) and Europe (+7 pts).",
    chartSource:
      "Source: Pew Research Center, “How the Global Religious Landscape Changed From 2010 to 2020” (June 2025), Appendix B. Shares rounded; change computed from the unrounded values. China: self-identification with a religion (zongjiao) in the CGSS 2010 and 2018 surveys; people who practise religion but do not identify with one count as unaffiliated. This is why the figure is higher than in Pew reports before 2025.",
    unit: "%",
    regionLabel: "Country/region",
    regions: {
      CN: "China",
      CZ: "Czechia",
      NL: "Netherlands",
      DE: "Germany",
      US: "USA",
      WORLD: "World",
    },
  },
  objections: {
    heading: "Objections and replies",
    intro:
      "Like any conviction, humanism has to face criticism. Here are six common objections, stated as strongly as possible, and the replies humanists give. Where an objection has a point, that is said too.",
    items: [
      {
        claim:
          "Without God there is no binding morality. If there is no God, everything is permitted.",
        answer:
          "The thought is old; Dostoevsky has it voiced, in substance, in The Brothers Karamazov (1880). But Plato had already shown that God does not solve the problem: is something good because God commands it, or does God command it because it is good? In the first case morality would be arbitrary; in the second there is a standard of goodness independent of God, and people without faith can look for it too. Humanists ground morality in reasons anyone can examine: suffering, well-being, fairness, dignity. Whether this yields a morality that is objective in the strict sense is disputed among philosophers, religious and non-religious alike.",
        source: "Plato, Euthyphro 10a; Dostoevsky, The Brothers Karamazov (1880).",
      },
      {
        claim: "Humanism is just another faith.",
        answer:
          "The word “believe” has two meanings. Someone who says “I believe it will rain tomorrow” means a guess that follows the evidence and can change. Religious faith is often understood as a certainty that does not depend on evidence, though many theologians describe it as trust that is compatible with reason. Humanist convictions are of the first kind: they are meant to change when the reasons change. The objection is right that humanists, too, make basic commitments that cannot be proven, for instance that every person has the same dignity. The difference is that they give reasons for them rather than appeal to revelation.",
      },
      {
        claim: "Science cannot ground values.",
        answer:
          "True, and humanists do not deny it. In his Treatise of Human Nature (1739/40) David Hume pointed out that from a description of how things are, it does not follow how they ought to be. Science can show what an action does, such as how much a drug relieves pain; that relieving pain is good is a value judgement. Religious ethics face the same gap, though: from “God commands X” it follows that “one ought to do X” only if one also assumes that one ought to obey God's commands. Humanism needs science for the facts and reason for the weighing; the chapter on ethics on this page states that limit explicitly.",
        source: "David Hume, A Treatise of Human Nature, Book III, Part I, Section I (1739/40).",
      },
      {
        claim: "Without religion, life has no meaning.",
        answer:
          "The objection assumes that meaning must be given from outside. Humanists see it differently: meaning arises in what people do and commit themselves to, in relationships, work, understanding and responsibility. That a life is finite does not make it worthless; Epicurus even held that the fear of death fades once one looks at death soberly. Empirically, too, little supports the objection: the Nordic countries, where religion plays a small part in everyday life, have topped the World Happiness Report for years. That does not prove that secularity makes people happy, since correlation is not causation. But it shows that a largely secular life need not be meaningless.",
        source: "Epicurus, Letter to Menoeceus; World Happiness Report (annual since 2012).",
      },
      {
        claim: "The worst crimes of the twentieth century were committed by atheist regimes.",
        answer:
          "Millions of people were killed under Stalin and Mao, and both regimes persecuted religion. But there, atheism was part of a state doctrine that tolerated no dissent, cultivated a personality cult and declared human rights void. That is the opposite of what humanism stands for: criticism of every authority, the dignity of each individual, freedom of thought. No politics follows from the mere absence of belief in a god, neither a good one nor a bad one. What matters is whether a doctrine can be examined and corrected.",
      },
      {
        claim: "Humanism is a Western idea imposed on other cultures.",
        answer:
          "The timeline on this page does not begin in Europe but with the Indian Charvaka school and with Confucius. Today, too, there are humanist movements in India, Nigeria, Uganda and Latin America; in India the rationalist Narendra Dabholkar was murdered in 2013 because he campaigned against superstition and fraudulent miracle healers. It is true that organised secular humanism emerged mainly in Europe and North America from the nineteenth century on. Its claim to hold for all people must therefore be measured by whether it takes voices from other cultures seriously.",
      },
    ],
  },
  quiz: {
    label: "Join in",
    heading: "Spot the fallacy",
    intro: "Eight statements, eight classic reasoning errors. Which one is at work each time?",
    questionLabel: "Question",
    next: "Next",
    restart: "Again",
    resultLabel: "correct",
    items: [
      {
        statement: "“What would she know about climate policy – she drives an SUV herself.”",
        options: ["Ad hominem", "Straw man", "False dilemma"],
        correct: 0,
        explanation:
          "The person is attacked, not their argument. Driving an SUV says nothing about whether their claim is true.",
      },
      {
        statement: "“Either you support the law – or you don't care about citizens' safety.”",
        options: ["Ad hominem", "False dilemma", "Circular reasoning"],
        correct: 1,
        explanation: "Only two options are presented, though many positions exist in between.",
      },
      {
        statement:
          "“Since organic shops became common, allergies have risen too. So organic food makes you ill.”",
        options: ["Straw man", "Appeal to authority", "False cause"],
        correct: 2,
        explanation:
          "Two things occur at the same time – that proves no causal link. Correlation ≠ causation.",
      },
      {
        statement: "“Humanists want to abolish religion? So you're against all tradition!”",
        options: ["Ad hominem", "Straw man", "False dilemma"],
        correct: 1,
        explanation:
          "The opposing view is distorted and exaggerated to make it easier to attack – a straw man.",
      },
      {
        statement: "“Eating meat is natural – so it's morally right too.”",
        options: ["Appeal to nature", "Circular reasoning", "Ad hominem"],
        correct: 0,
        explanation:
          "“Natural” does not imply “good”. How something is says nothing about how it ought to be.",
      },
      {
        statement: "“If we allow assisted dying today, soon the elderly will be pushed to die.”",
        options: ["False dilemma", "Slippery slope", "False cause"],
        correct: 1,
        explanation:
          "A first step is portrayed, without evidence, as the start of an unstoppable chain reaction.",
      },
      {
        statement:
          "“A famous professor believes in homeopathy – so there must be something to it.”",
        options: ["Appeal to authority", "Straw man", "False dilemma"],
        correct: 0,
        explanation:
          "Prestige is no substitute for evidence. Even experts can err – what counts is the evidence, not the title.",
      },
      {
        statement: "“The book tells the truth, because the book says it tells the truth.”",
        options: ["False cause", "Circular reasoning", "Straw man"],
        correct: 1,
        explanation:
          "The claim justifies itself – the conclusion is already contained in the premise.",
      },
    ],
  },
  glossary: {
    label: "Glossary",
    heading: "Key terms in brief",
    intro: "A small map of the most important words.",
    items: [
      { term: "Secular", def: "Worldly; independent of religion and church." },
      { term: "Empiricism", def: "Knowledge based on observation and experience." },
      {
        term: "Falsifiability",
        def: "The property of a statement of being refutable by observation.",
      },
      {
        term: "Agnosticism",
        def: "The view that the existence of gods cannot be known.",
      },
      {
        term: "Naturalism",
        def: "The assumption that all events have natural causes.",
      },
      {
        term: "Enlightenment",
        def: "An 18th-century movement emphasising reason and autonomy.",
      },
      {
        term: "Humanism",
        def: "A worldview that takes human reason, dignity and the well-being of all as its foundation.",
      },
      {
        term: "Skepticism",
        def: "The methodical disposition to accept claims only after carefully examining the evidence.",
      },
      {
        term: "Utilitarianism",
        def: "An ethical theory that takes the greatest good for the greatest number as the measure of right action.",
      },
      {
        term: "Freethought",
        def: "Forming beliefs on the basis of reason and evidence, independent of tradition or authority.",
      },
      {
        term: "Cognitive bias",
        def: "A systematic thinking error that leads to irrational judgements – for example, confirmation bias.",
      },
      {
        term: "Human dignity",
        def: "The inalienable right of every person to respect and recognition, regardless of origin or status.",
      },
    ],
  },
  quotes: [
    {
      text: "“Humanism is ethical. It affirms the worth, dignity and autonomy of the individual and the right of every human being to the greatest possible freedom compatible with the rights of others.”",
      author: "Amsterdam Declaration",
      source: "Art. 1 (2002)",
    },
    {
      text: "“Science is a way of thinking much more than it is a body of knowledge.”",
      author: "Carl Sagan",
      source: "“Can We Know the Universe?”, in Broca's Brain (1979)",
    },
    {
      text: "“The fundamental cause of the trouble is that in the modern world the stupid are cocksure while the intelligent are full of doubt.”",
      author: "Bertrand Russell",
      source: "“The Triumph of Stupidity” (1933)",
    },
  ],
  reading: {
    label: "Further reading",
    heading: "Books to get started",
    intro:
      "Six accessible works that make reason, science and a humane ethos tangible – a starting point, not required reading.",
    items: [
      {
        author: "Carl Sagan",
        title: "The Demon-Haunted World",
        year: "1995",
        note: "How scientific thinking guards against self-deception – skepticism as a “candle in the dark”.",
      },
      {
        author: "Steven Pinker",
        title: "Enlightenment Now",
        year: "2018",
        note: "The data show that reason, science and humanism have measurably improved life.",
      },
      {
        author: "Bertrand Russell",
        title: "Why I Am Not a Christian",
        year: "1927",
        note: "A classic on critical questioning and a morality without dogma.",
      },
      {
        author: "Martha Nussbaum",
        title: "Not for Profit",
        year: "2010",
        note: "Why an education in the humanities sustains a democratic, compassionate society.",
      },
      {
        author: "A. C. Grayling",
        title: "The Good Book. A Secular Bible",
        year: "2011",
        note: "A secular gathering of life wisdom from philosophy and literature rather than revelation.",
      },
      {
        author: "Yuval Noah Harari",
        title: "Sapiens",
        year: "2011",
        note: "How shared ideas shape humanity – sober, wide-ranging and thought-provoking.",
      },
    ],
  },
  sources: {
    label: "Sources & Further Reading",
    heading: "Sources",
    intro:
      "These organisations and documents form the basis – ideal for further reading and fact-checking.",
    items: [
      { desc: "Global federation of humanist organisations." },
      { desc: "Publisher of Humanist Manifesto III." },
      { desc: "German think tank for secular humanism." },
      { desc: "Data on religion & society worldwide." },
      {
        name: "UN – Human Rights",
        desc: "Full text of the Universal Declaration of Human Rights.",
      },
    ],
  },
  footer: {
    tagline: "An invitation to view the world with open eyes, a clear mind and a warm heart.",
    topicsLabel: "Topics",
    referenceLabel: "Reference",
    projectLabel: "Project",
    sourceLink: "Source code (GitHub)",
    copyright: "An introduction to secular humanism.",
    madeWith: "Crafted with reason & compassion.",
    colophonLabel: "Colophon",
    colophon:
      "Set in Source Serif 4, Fraunces and Inter, all self-hosted. Written by Daniel Buttadauro, drafted with AI assistance (Lovable, Claude) and edited; quotes, dates and figures are checked individually against the linked sources. Found a mistake? Report it via the contact form or on GitHub.",
  },
  ui: {
    toggleTheme: "Toggle colour scheme",
    toggleLanguage: "Choose language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    navLabel: "Main navigation",
    sourceLabel: "Source",
    sourceLinkLabel: "Read more",
    skipToContent: "Skip to content",
    contents: "Contents",
  },
  legal: {
    impressumLabel: "Imprint",
    privacyLabel: "Privacy",
    disclaimer:
      "Despite careful review of the content, we accept no liability for the content of external links. Their operators are solely responsible for their content.",
    impressum: {
      heading: "Imprint",
      blocks: [
        {
          title: "Information pursuant to § 5 DDG (German law)",
          lines: ["Daniel Buttadauro", "Am Mitterfeld 22", "84028 Landshut"],
        },
        { title: "Contact", lines: ["Via the contact form on this page."] },
        {
          title: "Responsible per § 18 (2) MStV",
          lines: ["Daniel Buttadauro", "Address as above"],
        },
      ],
    },
    privacy: {
      heading: "Privacy Policy",
      updated: "Last updated: November 2026",
      blocks: [
        {
          title: "Controller",
          body: "The person named in the imprint is responsible for data processing.",
        },
        {
          title: "Hosting",
          body: "This website is hosted by Lovable (lovable.dev) and delivered through the Cloudflare network. On access, the provider processes technically necessary access data (e.g. IP address, timestamp) in server log files under Art. 6(1)(f) GDPR.",
        },
        {
          title: "Usage and error data (Lovable)",
          body: "Lovable adds its own script when serving the site (path /__l5e/). It reports to Lovable which page was opened, which page you came from (referrer), clicked elements (type and position, no content), load times and technical errors. Form input is masked; the script sets no cookies. The legal basis is Art. 6(1)(f) GDPR (stable operation and error fixing).",
        },
        {
          title: "Fonts",
          body: "The fonts (Fraunces, Inter, Source Serif 4) are served locally from this server. No connection is made to Google servers and your IP address is not transmitted to third parties.",
        },
        {
          title: "Local storage",
          body: "Language and colour scheme are stored solely in your browser (localStorage). No cookies are set.",
        },
        {
          title: "Analytics",
          body: 'We use Umami for anonymous traffic measurement, self-hosted on our own infrastructure (analytics.oli-vera.eu). The tool sets no cookies, creates no persistent user identifier, and does not store your IP address — it is only processed for the duration of the page view to derive a rough location (country) and then discarded. No profile that can be linked to you is created. The legal basis is our legitimate interest in anonymised usage statistics (Art. 6(1)(f) GDPR). You can object to this processing at any time (Art. 21 GDPR) — reach out via the contact form. A "Do Not Track" signal sent by your browser is respected.',
        },
        {
          title: "Contact form",
          body: "If you use the contact form, the data you enter (name, email, message) is processed to handle your request (Art. 6(1)(a) and (b) GDPR). Submission is handled by the provider Web3Forms (web3forms.com), which forwards the message to us by email as a processor; the data is not used for advertising. For storage location and retention, see the Web3Forms privacy policy.",
        },
        {
          title: "Your rights",
          body: "You have the right to access, rectification, erasure, restriction of processing, data portability and objection, as well as to lodge a complaint with a supervisory authority.",
        },
      ],
    },
  },
  contact: {
    label: "Contact",
    heading: "Get in touch",
    intro: "Questions, ideas or feedback? Use the form – we'll get back to you.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    consent: "I agree to my data being processed to handle my request.",
    submit: "Send",
    sending: "Sending…",
    success: "Thank you! Your message has been sent.",
    error: "Sending failed. Please try again later.",
    notConfigured: "Contact form not yet active (access key missing).",
  },
};
