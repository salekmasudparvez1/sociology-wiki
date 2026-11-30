import type { Thinker } from '../../shared/types.ts';

export const REMOVED_SEED_SLUGS = [
  'claude-levi-strauss',
  'bronislaw-malinowski',
  'pierre-bourdieu',
] as const;

export const SEED_THINKERS: Thinker[] = [
  {
    name: 'Karl Marx',
    nameBn: 'কার্ল মার্ক্স',
    slug: 'karl-marx',
    lifespan: '1818–1883',
    nationality: 'German',
    category: 'classical',
    tradition: 'Historical Materialism & Conflict Theory',
    traditionBn: 'ঐতিহাসিক বস্তুবাদ ও দ্বন্দ্ব তত্ত্ব',
    eraLabel: '19th-Century Classical Sociology',
    summary:
      'Philosopher, political economist, and foundational social theorist who analyzed capitalism through class relations, surplus value extraction, labor alienation, and material historical change.',
    summaryBn:
      'জার্মান দার্শনিক, রাজনৈতিক অর্থনীতিবিদ ও সমাজবিজ্ঞানের অন্যতম ভিত্তিপ্রস্তর স্থাপনকারী, যিনি শ্রেণি সম্পর্ক, উদ্বৃত্ত মূল্য, শ্রম বিচ্ছিন্নতা এবং বস্তুগত ইতিহাসের আলোকে পুঁজিবাদ বিশ্লেষণ করেছেন।',
    notableWorks: [
      'Das Kapital / দাস ক্যাপিটাল (1867)',
      'The German Ideology / জার্মান ভাবাদর্শ (1846)',
      'The Communist Manifesto / কমিউনিস্ট মেনিফেস্টো (1848)',
      'Economic and Philosophic Manuscripts of 1844 (1844)',
      'Grundrisse / গ্রুন্ড্রিসে (1857)',
    ],
    influencedBy: ['G.W.F. Hegel', 'Adam Smith', 'David Ricardo', 'Ludwig Feuerbach'],
    keyQuote:
      'Men make their own history, but they do not make it as they please; they do not make it under self-selected circumstances.',
    monogramMotif: 'dialectic',
    isCustom: false,
    topics: [
      {
        title: 'Historical Materialism',
        titleBn: 'ঐতিহাসিক বস্তুবাদ',
        slug: 'historical-materialism',
        subtitle: 'Material conditions as the engine of social change',
        subtitleBn: 'সামাজিক পরিবর্তনের চালিকাশক্তি হিসেবে বস্তুগত অবস্থা',
        category: 'Social Philosophy & Economy',
        publishedYear: '1846',
        readingMinutes: 5,
        summary:
          'Historical materialism posits that the economic structure of society—how human beings organize production to meet material needs—shapes political institutions, legal frameworks, and dominant cultural ideologies.',
        summaryBn:
          'ঐতিহাসিক বস্তুবাদ অনুযায়ী, সমাজের অর্থনৈতিক কাঠামো—অর্থাৎ মানুষ কীভাবে বস্তুগত চাহিদা পূরণের জন্য উৎপাদন সংগঠিত করে—তা রাজনৈতিক প্রতিষ্ঠান, আইনব্যবস্থা ও প্রভাবশালী সংস্কৃতিকে নির্ধারণ করে।',
        keyConcepts: [
          'Base and Superstructure',
          'Forces of Production',
          'Relations of Production',
          'Dialectical Change',
        ],
        keyConceptsBn: [
          'ভিত্তি ও উপরিকাঠামো',
          'উৎপাদন শক্তি',
          'উৎপাদন সম্পর্ক',
          'দ্বান্দ্বিক পরিবর্তন',
        ],
        keyTerms: [
          {
            en: 'Base and Superstructure',
            bn: 'ভিত্তি ও উপরিকাঠামো',
            explanationBn:
              'সমাজের অর্থনৈতিক ভিত্তি (Base) রাষ্ট্র, আইন ও মতাদর্শের উপরিকাঠামোকে (Superstructure) গড়ে তোলে।',
          },
          {
            en: 'Forces of Production',
            bn: 'উৎপাদন শক্তি',
            explanationBn: 'প্রযুক্তি, যন্ত্রপাতি, কাঁচামাল ও মানুষের শ্রমদক্ষতার সমষ্টি।',
          },
          {
            en: 'Relations of Production',
            bn: 'উৎপাদন সম্পর্ক',
            explanationBn: 'সম্পত্তির মালিকানা এবং উৎপাদনের উপায়ের ওপর শ্রেণিগত নিয়ন্ত্রণ।',
          },
          {
            en: 'Mode of Production',
            bn: 'উৎপাদন পদ্ধতি',
            explanationBn:
              'উৎপাদন শক্তি ও উৎপাদন সম্পর্কের ঐতিহাসিক সমন্বয় (যেমন: সামন্তবাদ বা পুঁজিবাদ)।',
          },
        ],
        sections: [
          {
            heading: 'Core Premise and Methodology',
            headingBn: 'মূল ভিত্তি ও পদ্ধতিগত দৃষ্টিভঙ্গি',
            content:
              'Developed in collaboration with Friedrich Engels in The German Ideology (1846), historical materialism inverts Hegelian idealism. Rather than treating ideas, spirit, or abstract reason as the primary motor of history, Marx argues that human survival begins with material production. Before societies can pursue philosophy, law, or religion, they must produce food, shelter, and tools. The organization of this labor forms the foundational matrix upon which social life develops.',
            contentBn:
              'ফ্রেডরিখ এঙ্গেলসের সাথে যৌথভাবে রচিত "দ্য জার্মান আইডিওলজি" (১৮৪৬) গ্রন্থে মার্ক্স হেগেলীয় ভাববাদকে উল্টে দিয়ে ঐতিহাসিক বস্তুবাদ প্রতিষ্ঠা করেন। ভাব, চেতনা বা বিমূর্ত যুক্তিকে ইতিহাসের চালিকাশক্তি হিসেবে না দেখে মার্ক্স বলেন, মানুষের অস্তিত্বের প্রথম শর্ত হলো খাদ্য, বস্ত্র, বাসস্থান ও যন্ত্রপাতি উৎপাদন করা। মানুষ কীভাবে জীবিকা ও বস্তুগত উৎপাদন সংগঠিত করে, তার ওপরই সামাজিক, রাজনৈতিক ও বৌদ্ধিক জীবনের ভিত্তি গড়ে ওঠে।',
            quote: {
              text: 'It is not the consciousness of men that determines their existence, but their social existence that determines their consciousness.',
              attribution: 'Karl Marx, Preface to A Contribution to the Critique of Political Economy (1859)',
            },
          },
          {
            heading: 'Base and Superstructure',
            headingBn: 'অর্থনৈতিক ভিত্তি ও উপরিকাঠামো',
            content:
              'Marx models society through a two-tiered analytical metaphor. The economic base comprises the forces of production (technology, raw materials, labor skills) and the relations of production (property ownership and class hierarchies). Resting upon this base is the superstructure: the state, judiciary, education, religion, and dominant cultural norms. While the superstructure generally legitimizes and reproduces the economic base, Marxists also note reciprocal tensions when new productive technologies outgrow older legal and property forms.',
            contentBn:
              'সমাজ বিশ্লেষণে মার্ক্স "ভিত্তি" (Base) ও "উপরিকাঠামো" (Superstructure) এই দুই স্তরের কাঠামো ব্যবহার করেন। অর্থনৈতিক ভিত্তি গঠিত হয় উৎপাদন শক্তি (প্রযুক্তি, যন্ত্রপাতি, কাঁচামাল ও শ্রমদক্ষতা) এবং উৎপাদন সম্পর্কের (সম্পত্তির মালিকানা ও শ্রেণিবিন্যাস) সমন্বয়ে। এই ভিত্তির ওপর দাঁড়িয়ে থাকে উপরিকাঠামো—রাষ্ট্র, আদালত, শিক্ষা, ধর্ম, শিল্পকলা ও প্রচলিত মূল্যবোধ। সাধারণত উপরিকাঠামো বিদ্যমান অর্থনৈতিক ব্যবস্থাকে বৈধতা দেয় ও টিকিয়ে রাখে, তবে নতুন প্রযুক্তি ও পুরোনো মালিকানার দ্বন্দ্বে সমাজে রূপান্তরের সংকট তৈরি হয়।',
          },
          {
            heading: 'Modes of Production Across History',
            headingBn: 'ইতিহাসের ধারায় উৎপাদন পদ্ধতির রূপান্তর',
            content:
              'Historical change proceeds through transitions between distinct modes of production—from primitive communalism and ancient slave societies to feudalism and industrial capitalism. Each epoch contains internal contradictions between emerging technological capacities and entrenched class privileges. When these contradictions sharpen into crisis, social revolutions reorganize ownership and inaugurate a new historical stage.',
            contentBn:
              'মার্ক্সের মতে মানবসমাজের ইতিহাস বিভিন্ন উৎপাদন পদ্ধতির মধ্য দিয়ে অগ্রসর হয়েছে—আদিম সাম্যবাদ, দাস সমাজ, সামন্তবাদ এবং আধুনিক শিল্প পুঁজিবাদ। প্রতিটি যুগের ভেতরেই ক্রমবর্ধমান উৎপাদন শক্তি ও স্থবির শ্রেণি স্বার্থের মধ্যে অন্তর্দ্বন্দ্ব তৈরি হয়। এই দ্বন্দ্ব চরম আকার ধারণ করলে সামাজিক বিপ্লবের মাধ্যমে পুরোনো মালিকানা ব্যবস্থা ভেঙে নতুন ঐতিহাসিক যুগের সূচনা হয়।',
          },
          {
            heading: 'Critiques and Contemporary Legacy',
            headingBn: 'সমালোচনা ও সমকালীন প্রাসঙ্গিকতা',
            content:
              'Later sociologists—including Max Weber and Antonio Gramsci—challenged strict economic determinism by emphasizing the relative autonomy of culture, bureaucracy, and hegemony. Contemporary sociological theory continues to draw upon historical materialism to examine global supply chains, platform capitalism, and ecological crisis.',
            contentBn:
              'পরবর্তীকালের সমাজবিজ্ঞানী ম্যাক্স ওয়েবার এবং আন্তোনিও গ্রামসি কঠোর অর্থনৈতিক নির্ধারণবাদের সমালোচনা করে সংস্কৃতি, আমলাতন্ত্র ও আধিপত্যের (Hegemony) আপেক্ষিক স্বায়ত্তশাসনের ওপর গুরুত্ব দেন। তবুও বর্তমান যুগের বৈশ্বিক সরবরাহ শৃঙ্খল, ডিজিটাল প্ল্যাটফর্ম পুঁজিবাদ ও পরিবেশগত সংকট বিশ্লেষণে ঐতিহাসিক বস্তুবাদ এখনো অন্যতম শক্তিশালী তাত্ত্বিক হাতিয়ার।',
          },
        ],
        references: [
          { label: 'Marx & Engels (1846)', citation: 'The German Ideology. Moscow: Progress Publishers.' },
          { label: 'Marx (1859)', citation: 'A Contribution to the Critique of Political Economy. Berlin: Franz Duncker.' },
          { label: 'Cohen (1978)', citation: 'G. A. Cohen, Karl Marx’s Theory of History: A Defence. Oxford University Press.' },
        ],
      },
      {
        title: 'Alienation (Entfremdung)',
        titleBn: 'বিচ্ছিন্নতাবোধ',
        slug: 'alienation-entfremdung',
        subtitle: 'Estrangement of labor under industrial capitalism',
        subtitleBn: 'শিল্প পুঁজিবাদে শ্রম ও মানুষের বিচ্ছিন্নতা',
        category: 'Sociology of Labor',
        publishedYear: '1844',
        readingMinutes: 5,
        summary:
          'In the Economic and Philosophic Manuscripts of 1844, Marx explains how industrial wage labor separates workers from their products, creative activity, human essence, and fellow workers.',
        summaryBn:
          '১৮৪৪ সালের পাণ্ডুলিপিতে মার্ক্স ব্যাখ্যা করেন কীভাবে মজুরি-ভিত্তিক শিল্পশ্রম শ্রমিককে তার উৎপাদিত পণ্য, সৃজনশীল প্রক্রিয়া, মানবসত্তা ও সহকর্মীদের থেকে বিচ্ছিন্ন করে ফেলে।',
        keyConcepts: [
          'Species-Being',
          'Product Estrangement',
          'Commodification of Labor',
          'Division of Labor',
        ],
        keyConceptsBn: ['মানবসত্তা', 'পণ্য থেকে বিচ্ছিন্নতা', 'শ্রমের পণ্যায়ন', 'শ্রমবিভাজন'],
        keyTerms: [
          {
            en: 'Alienation (Entfremdung)',
            bn: 'বিচ্ছিন্নতাবোধ',
            explanationBn: 'নিজের শ্রম, উৎপাদিত পণ্য ও সমাজ থেকে শ্রমিকের মানসিক ও কাঠামোগত দূরত্ব।',
          },
          {
            en: 'Species-Being (Gattungswesen)',
            bn: 'মানব প্রজাতিসত্তা',
            explanationBn: 'মানুষের স্বাধীন ও সৃজনশীলভাবে কাজ করার সহজাত ক্ষমতা।',
          },
          {
            en: 'Commodification of Labor',
            bn: 'শ্রমের পণ্যায়ন',
            explanationBn: 'মানুষের শ্রমশক্তিকে বাজারে কেনাবেচার পণ্যে রূপান্তরিত করা।',
          },
        ],
        sections: [
          {
            heading: 'Philosophical Origins',
            headingBn: 'দার্শনিক উৎস ও পটভূমি',
            content:
              'Drawing critically on Hegel and Ludwig Feuerbach, Marx transformed alienation from a purely theological or psychological concept into a structural diagnosis of capitalist work. In Feuerbach’s view, humanity projected its own powers onto religion; Marx argued that under wage labor, workers project their creative life-energy into commodities that subsequently confront them as hostile, external forces.',
            contentBn:
              'হেগেল ও লুডভিগ ফয়েরবাখের দর্শন থেকে সমালোচনামূলকভাবে ধারণা নিয়ে মার্ক্স বিচ্ছিন্নতাবোধকে কেবল ধর্মতাত্ত্বিক বা মনস্তাত্ত্বিক বিষয় থেকে পুঁজিবাদী শ্রমব্যবস্থার কাঠামোগত বিশ্লেষণে রূপান্তরিত করেন। ফয়েরবাখ বলেছিলেন মানুষ নিজের ক্ষমতাকে ধর্মের ওপর আরোপ করে; মার্ক্স দেখান যে পুঁজিবাদী কারখানায় শ্রমিক নিজের সৃজনশীল প্রাণশক্তিকে পণ্যের মধ্যে ঢেলে দেয়, যা পরে তারই বিপরীতে এক আধিপত্যশীল শক্তি হয়ে দাঁড়ায়।',
          },
          {
            heading: 'Four Dimensions of Estrangement',
            headingBn: 'বিচ্ছিন্নতার চারটি মাত্রা',
            content:
              'Marx identifies four interlocking dimensions of alienation. First, workers are alienated from the product of their labor, which belongs to the capitalist rather than the creator. Second, they are alienated from the act of production itself, reduced to repetitive, externally dictated motions. Third, workers are alienated from their species-being (Gattungswesen)—humanity’s capacity for free, purposeful, creative activity. Fourth, competition in the labor market alienates workers from one another.',
            contentBn:
              'মার্ক্স বিচ্ছিন্নতার চারটি পরস্পরসংযুক্ত স্তর চিহ্নিত করেন: (১) উৎপাদিত পণ্য থেকে বিচ্ছিন্নতা—শ্রমিক যে পণ্য তৈরি করে তার মালিক সে নিজে নয়, বরং পুঁজিপতি; (২) উৎপাদন প্রক্রিয়া থেকে বিচ্ছিন্নতা—কাজ আনন্দের বদলে যান্ত্রিক ও একঘেয়ে বাধ্যবাধকতায় পরিণত হয়; (৩) মানবসত্তা (Species-Being) থেকে বিচ্ছিন্নতা—স্বাধীন ও সৃজনশীলভাবে কাজ করার মানবীয় ক্ষমতা হারিয়ে যায়; এবং (৪) অপর মানুষ বা সহকর্মী শ্রমিকদের থেকে বিচ্ছিন্নতা—চাকরি ও মজুরির প্রতিযোগিতায় সামাজিক সংহতি ভেঙে পড়ে।',
            quote: {
              text: 'The worker becomes all the poorer the more wealth he produces, the more his production increases in power and size.',
              attribution: 'Karl Marx, Economic and Philosophic Manuscripts of 1844',
            },
          },
          {
            heading: 'Relevance to Modern Work',
            headingBn: 'আধুনিক কর্মক্ষেত্রে প্রাসঙ্গিকতা',
            content:
              'Sociologists of work—from Harry Braverman’s study of deskilling to contemporary research on algorithmic management and gig-economy surveillance—use Marx’s framework to analyze burnout, fragmented tasks, and loss of workplace autonomy.',
            contentBn:
              'হ্যারি ব্রেভারম্যানের দক্ষতা-হ্রাস (Deskilling) তত্ত্ব থেকে শুরু করে আধুনিক গিগ-ইকোনমি, কল সেন্টার ও অ্যালগরিদম-নিয়ন্ত্রিত কর্মপরিবেশ নিয়ে সাম্প্রতিক গবেষণায় কর্মক্ষেত্রে স্বায়ত্তশাসন হারানো এবং মানসিক অবসাদ (Burnout) বোঝাতে মার্ক্সের বিচ্ছিন্নতা তত্ত্ব আজও সমানভাবে ব্যবহৃত হয়।',
          },
        ],
        references: [
          {
            label: 'Marx (1844)',
            citation: 'Economic and Philosophic Manuscripts of 1844. Moscow: Foreign Languages Publishing House.',
          },
          {
            label: 'Ollman (1971)',
            citation: 'Bertell Ollman, Alienation: Marx’s Conception of Man in Capitalist Society. Cambridge University Press.',
          },
        ],
      },
      {
        title: 'Class Struggle & Surplus Value',
        titleBn: 'শ্রেণি সংগ্রাম ও উদ্বৃত্ত মূল্য',
        slug: 'class-struggle-and-surplus-value',
        subtitle: 'Bourgeoisie, proletariat, and the extraction of unpaid labor',
        subtitleBn: 'বুর্জোয়া, সর্বহারা ও অবৈতনিক শ্রম শোষণ',
        category: 'Political Economy',
        publishedYear: '1867',
        readingMinutes: 5,
        summary:
          'Marx argues that capitalist profit originates in surplus value—the difference between the value workers create and the wages required to reproduce their labor power—generating structural conflict between classes.',
        summaryBn:
          'মার্ক্স দেখান যে পুঁজিবাদী মুনাফার উৎস হলো উদ্বৃত্ত মূল্য—শ্রমিকের সৃষ্ট মূল্য এবং তার মজুরির মধ্যকার পার্থক্য—যা বুর্জোয়া ও সর্বহারা শ্রেণির মধ্যে কাঠামোগত দ্বন্দ্ব সৃষ্টি করে।',
        keyConcepts: [
          'Bourgeoisie & Proletariat',
          'Labor Power',
          'Surplus Value',
          'Class Consciousness',
        ],
        keyConceptsBn: ['বুর্জোয়া ও সর্বহারা', 'শ্রমশক্তি', 'উদ্বৃত্ত মূল্য', 'শ্রেণি চেতনা'],
        keyTerms: [
          { en: 'Bourgeoisie', bn: 'বুর্জোয়া শ্রেণি', explanationBn: 'উৎপাদনের উপায় ও পুঁজির মালিক শ্রেণি।' },
          {
            en: 'Proletariat',
            bn: 'সর্বহারা শ্রেণি',
            explanationBn: 'মজুরির বিনিময়ে শ্রম বিক্রি করে জীবিকা নির্বাহকারী শ্রমিক শ্রেণি।',
          },
          {
            en: 'Surplus Value',
            bn: 'উদ্বৃত্ত মূল্য',
            explanationBn: 'শ্রমিকের মজুরির চেয়ে অতিরিক্ত উৎপাদিত মূল্য যা পুঁজিপতি আত্মসাৎ করে।',
          },
          {
            en: 'Class Consciousness',
            bn: 'শ্রেণি চেতনা',
            explanationBn: 'নিজ শ্রেণির অভিন্ন স্বার্থ ও ঐতিহাসিক অবস্থান সম্পর্কে সচেতনতা।',
          },
        ],
        sections: [
          {
            heading: 'Class Structure in Industrial Society',
            headingBn: 'শিল্পসমাজে শ্রেণি কাঠামো',
            content:
              'In Marx’s sociology, social class is defined objectively by relationship to the means of production rather than income brackets or lifestyle. Modern capitalism polarizes society primarily into the bourgeoisie, who own productive capital, and the proletariat, who own only their capacity to work and must sell labor power for wages.',
            contentBn:
              'মার্ক্সের সমাজবিজ্ঞানে শ্রেণি কেবল আয়ের পরিমাণ বা জীবনযাত্রার মান দিয়ে নির্ধারিত হয় না, বরং উৎপাদনের উপায়ের সাথে সম্পর্কের ভিত্তিতে সংজ্ঞায়িত হয়। আধুনিক পুঁজিবাদ সমাজকে প্রধানত দুটি পরস্পরবিরোধী মেরুতে বিভক্ত করে: বুর্জোয়া শ্রেণি (যারা কারখানা, জমি ও পুঁজির মালিক) এবং সর্বহারা শ্রেণি (যারা কেবল নিজেদের শ্রমশক্তি বিক্রি করে জীবনধারণ করে)।',
          },
          {
            heading: 'The Mechanism of Surplus Value',
            headingBn: 'উদ্বৃত্ত মূল্য সৃষ্টির প্রক্রিয়া',
            content:
              'In Das Kapital (1867), Marx distinguishes between labor and labor power. A worker’s wage reflects the cost of sustaining their ability to work (food, housing, training), which may be covered in the first half of a working day. The remaining hours produce surplus value appropriated by the owner of capital—not through market fraud, but through legal exchange within unequal property relations.',
            contentBn:
              'দাস ক্যাপিটাল (১৮৬৭) গ্রন্থে মার্ক্স "শ্রম" ও "শ্রমশক্তি"-র মধ্যে পার্থক্য দেখান। শ্রমিকের মজুরি নির্ধারিত হয় তার বেঁচে থাকা ও কাজ করার ক্ষমতা বজায় রাখার খরচের ওপর, যা হয়তো দিনের প্রথম কয়েক ঘণ্টার শ্রমেই উঠে আসে। দিনের বাকি সময়ের শ্রমে যে অতিরিক্ত মূল্য তৈরি হয়, তা পুঁজিপতি মুনাফা হিসেবে ভোগ করে—এটাই উদ্বৃত্ত মূল্য।',
          },
          {
            heading: 'From Class-in-Itself to Class-for-Itself',
            headingBn: 'স্বতঃসিদ্ধ শ্রেণি থেকে সচেতন শ্রেণিতে উত্তরণ',
            content:
              'Objective shared economic position (Klasse an sich) does not automatically produce collective political action. Only through shared struggle, communication, and critique of ideology do workers develop class consciousness (Klasse für sich), transforming latent structural tension into organized social change.',
            contentBn:
              'অভিন্ন অর্থনৈতিক অবস্থানে থাকা মানেই স্বয়ংক্রিয়ভাবে ঐক্যবদ্ধ রাজনৈতিক আন্দোলন নয় (Class-in-itself)। যখন শ্রমিকরা নিজেদের যৌথ স্বার্থ ও শোষণের কাঠামো উপলব্ধি করে সংগঠিত হয়, তখন তা সচেতন শ্রেণিতে (Class-for-itself) রূপান্তরিত হয়ে সমাজ পরিবর্তনের শক্তি অর্জন করে।',
          },
        ],
        references: [
          {
            label: 'Marx (1867)',
            citation: 'Capital: A Critique of Political Economy, Vol. 1. Hamburg: Verlag von Otto Meissner.',
          },
          { label: 'Wright (1997)', citation: 'Erik Olin Wright, Class Counts. Cambridge University Press.' },
        ],
      },
    ],
  },
  {
    name: 'Émile Durkheim',
    nameBn: 'এমিল ডুর্খেইম',
    slug: 'emile-durkheim',
    lifespan: '1858–1917',
    nationality: 'French',
    category: 'classical',
    tradition: 'Structural Functionalism & Sociological Method',
    traditionBn: 'কাঠামোগত ক্রিয়াবাদ ও সমাজতাত্ত্বিক পদ্ধতি',
    eraLabel: '19th-Century Classical Sociology',
    summary:
      'Principal architect of sociology as an autonomous academic discipline, emphasizing collective consciousness, moral integration, division of labor, and empirical study of social facts.',
    summaryBn:
      'সমাজবিজ্ঞানকে স্বতন্ত্র একাডেমিক শাখা হিসেবে প্রতিষ্ঠার প্রধান রূপকার, যিনি সমষ্টিগত চেতনা, নৈতিক সংহতি, শ্রমবিভাজন এবং সামাজিক তথ্যের (Social Facts) অভিজ্ঞতামূলক গবেষণায় গুরুত্ব দিয়েছেন।',
    notableWorks: [
      'The Division of Labour in Society / সমাজে শ্রমবিভাজন (1893)',
      'The Rules of Sociological Method / সমাজতাত্ত্বিক পদ্ধতির নিয়মাবলি (1895)',
      'Suicide / আত্মহত্যা (1897)',
      'The Elementary Forms of the Religious Life / ধর্মীয় জীবনের প্রাথমিক রূপ (1912)',
    ],
    influencedBy: ['Auguste Comte', 'Montesquieu', 'Herbert Spencer'],
    keyQuote:
      'A social fact is recognizable by the power of external coercion which it exercises or is capable of exercising over individuals.',
    monogramMotif: 'solidarity',
    isCustom: false,
    topics: [
      {
        title: 'Social Facts & Sociological Method',
        titleBn: 'সামাজিক তথ্য ও সমাজতাত্ত্বিক পদ্ধতি',
        slug: 'social-facts-and-method',
        subtitle: 'Treating collective phenomena as things sui generis',
        subtitleBn: 'সমষ্টিগত ঘটনাকে স্বতন্ত্র বস্তু হিসেবে পর্যবেক্ষণ',
        category: 'Methodology',
        publishedYear: '1895',
        readingMinutes: 5,
        summary:
          'Durkheim established sociology’s disciplinary boundaries by defining social facts—norms, institutions, legal codes, and shared beliefs—as objective realities external to and coercive over individual minds.',
        summaryBn:
          'ডুর্খেইম সমাজবিজ্ঞানের সীমারেখা নির্ধারণ করেন "সামাজিক তথ্য" (Social Facts) ধারণার মাধ্যমে—যা ব্যক্তির মনের বাইরে অবস্থিত এবং ব্যক্তির আচরণের ওপর বাহ্যিক চাপ প্রয়োগ করে।',
        keyConcepts: [
          'Social Facts',
          'Sui Generis Reality',
          'Collective Consciousness',
          'Empirical Positivism',
        ],
        keyConceptsBn: [
          'সামাজিক তথ্য',
          'স্বতন্ত্র বাস্তবতা',
          'সমষ্টিগত চেতনা',
          'দৃষ্টবাদী গবেষণা',
        ],
        keyTerms: [
          {
            en: 'Social Facts',
            bn: 'সামাজিক তথ্য',
            explanationBn: 'সমাজের প্রথা, আইন, ভাষা ও বিশ্বাস যা ব্যক্তির ওপর বাহ্যিক ও বাধ্যতামূলক প্রভাব ফেলে।',
          },
          {
            en: 'Collective Consciousness',
            bn: 'সমষ্টিগত চেতনা',
            explanationBn: 'সমাজের সদস্যদের মধ্যে প্রচলিত অভিন্ন বিশ্বাস ও নৈতিক অনুভূতির সমষ্টি।',
          },
          {
            en: 'Sui Generis',
            bn: 'স্বতন্ত্র ও অদ্বিতীয়',
            explanationBn: 'সমাজ কেবল ব্যক্তির সমষ্টি নয়, বরং নিজস্ব বৈশিষ্ট্যসম্পন্ন স্বতন্ত্র এক বাস্তবতা।',
          },
        ],
        sections: [
          {
            heading: 'Defining Social Facts',
            headingBn: 'সামাজিক তথ্যের সংজ্ঞা ও স্বরূপ',
            content:
              'In The Rules of Sociological Method (1895), Durkheim argued that sociology cannot be reduced to biology or individual psychology. Language, currency, religious rituals, and moral obligations exist prior to any single person’s birth and persist after their death. Because they exert external constraint when resisted, social facts possess an objective reality of their own.',
            contentBn:
              '"সমাজতাত্ত্বিক পদ্ধতির নিয়মাবলি" (১৮৯৫) গ্রন্থে ডুর্খেইম স্পষ্ট করেন যে সমাজবিজ্ঞানকে জীববিজ্ঞান বা ব্যক্তিগত মনোবিজ্ঞানে সংকুচিত করা যায় না। ভাষা, মুদ্রা, আইন, ধর্মীয় আচার ও নৈতিক দায়িত্ব ব্যক্তির জন্মের আগে থেকেই সমাজে বিদ্যমান এবং মৃত্যুর পরও টিকে থাকে। কেউ এগুলো অমান্য করলে সমাজ শাস্তি বা নিন্দার মাধ্যমে বাহ্যিক চাপ প্রয়োগ করে—এই বাহ্যিকতা ও বাধ্যবাধকতাই সামাজিক তথ্যের মূল বৈশিষ্ট্য।',
            quote: {
              text: 'The first and most fundamental rule is: Consider social facts as things.',
              attribution: 'Émile Durkheim, The Rules of Sociological Method (1895)',
            },
          },
          {
            heading: 'Methodological Rules',
            headingBn: 'বৈজ্ঞানিক অনুসন্ধানের নিয়মাবলি',
            content:
              'To study social facts scientifically, Durkheim urged researchers to eradicate preconceptions, define phenomena by observable external characteristics, and explain social facts exclusively through other social facts—never by reducing collective patterns to individual temperament.',
            contentBn:
              'বস্তুনিষ্ঠ গবেষণার জন্য ডুর্খেইম গবেষকদের পূর্বসংস্কার ত্যাগ করতে, পর্যবেক্ষণযোগ্য বাহ্যিক বৈশিষ্ট্যের ভিত্তিতে বিষয়কে সংজ্ঞায়িত করতে এবং একটি সামাজিক ঘটনাকে কেবল অন্য সামাজিক ঘটনার মাধ্যমেই ব্যাখ্যা করতে নির্দেশ দেন। ব্যক্তিগত মানসিকতা দিয়ে সমষ্টিগত সামাজিক ধারা ব্যাখ্যা করা বৈজ্ঞানিকভাবে ত্রুটিপূর্ণ।',
          },
          {
            heading: 'Enduring Influence',
            headingBn: 'সমাজবিজ্ঞানে দীর্ঘস্থায়ী প্রভাব',
            content:
              'Durkheim’s insistence on statistical regularity and institutional analysis laid the groundwork for quantitative sociology, organizational theory, and institutionalism.',
            contentBn:
              'পরিসংখ্যানগত নিয়মানুবর্তিতা ও প্রাতিষ্ঠানিক বিশ্লেষণের ওপর ডুর্খেইমের গুরুত্বারোপ আধুনিক পরিমাণগত সমাজবিজ্ঞান, সাংগঠনিক তত্ত্ব ও প্রাতিষ্ঠানিক গবেষণার পথ প্রশস্ত করেছে।',
          },
        ],
        references: [
          { label: 'Durkheim (1895)', citation: 'The Rules of Sociological Method. Paris: Félix Alcan.' },
          { label: 'Lukes (1973)', citation: 'Steven Lukes, Émile Durkheim: His Life and Work. Stanford University Press.' },
        ],
      },
      {
        title: 'Mechanical & Organic Solidarity',
        titleBn: 'যান্ত্রিক ও জৈবিক সংহতি',
        slug: 'mechanical-and-organic-solidarity',
        subtitle: 'How the division of labor transforms social cohesion',
        subtitleBn: 'শ্রমবিভাজন কীভাবে সামাজিক সংহতির রূপান্তর ঘটায়',
        category: 'Social Structure',
        publishedYear: '1893',
        readingMinutes: 5,
        summary:
          'In The Division of Labour in Society, Durkheim contrasted traditional cohesion based on shared likeness (mechanical solidarity) with modern cohesion forged through functional interdependence (organic solidarity).',
        summaryBn:
          'ডুর্খেইম ঐতিহ্যবাহী সমাজের সাদৃশ্য-ভিত্তিক যান্ত্রিক সংহতি এবং আধুনিক শিল্পসমাজের পারস্পরিক নির্ভরতা-ভিত্তিক জৈবিক সংহতির মধ্যে তুলনা করেছেন।',
        keyConcepts: [
          'Mechanical Solidarity',
          'Organic Solidarity',
          'Repressive vs. Restitutive Law',
          'Dynamic Density',
        ],
        keyConceptsBn: [
          'যান্ত্রিক সংহতি',
          'জৈবিক সংহতি',
          'দমনমূলক ও পুনরুদ্ধারমূলক আইন',
          'গতিশীল ঘনত্ব',
        ],
        keyTerms: [
          {
            en: 'Mechanical Solidarity',
            bn: 'যান্ত্রিক সংহতি',
            explanationBn: 'ঐতিহ্যবাহী সমাজে অভিন্ন বিশ্বাস ও একই ধরনের কাজের মাধ্যমে গড়ে ওঠা ঐক্য।',
          },
          {
            en: 'Organic Solidarity',
            bn: 'জৈবিক সংহতি',
            explanationBn: 'আধুনিক সমাজে বিশেষায়িত শ্রমবিভাজন ও পারস্পরিক নির্ভরতার মাধ্যমে সৃষ্ট সংহতি।',
          },
          {
            en: 'Repressive Law',
            bn: 'দমনমূলক আইন',
            explanationBn: 'অপরাধের বিরুদ্ধে কঠোর শাস্তিমূলক আইন, যা যান্ত্রিক সংহতির বৈশিষ্ট্য।',
          },
        ],
        sections: [
          {
            heading: 'Two Forms of Social Cohesion',
            headingBn: 'সামাজিক সংহতির দুইটি রূপ',
            content:
              'Durkheim posed a central question of modernity: as societies grow more specialized and individualistic, why do they not disintegrate? He argued that cohesion does not disappear; rather, its basis shifts. Traditional, small-scale societies rely on mechanical solidarity, where individuals perform similar tasks and share intense, uniform religious and moral beliefs.',
            contentBn:
              'ডুর্খেইম আধুনিক সমাজের একটি মৌলিক প্রশ্ন তুলে ধরেন: সমাজ যতই ব্যক্তিস্বাতন্ত্র্যবাদী ও বিশেষায়িত হচ্ছে, তবুও তা ভেঙে পড়ছে না কেন? তিনি দেখান যে ঐক্য নষ্ট হয় না, বরং তার ভিত্তি পরিবর্তিত হয়। ঐতিহ্যবাহী ক্ষুদ্র সমাজে মানুষ একই ধরনের কাজ করে এবং অভিন্ন ধর্মীয় ও নৈতিক বিশ্বাসে আবদ্ধ থাকে—একে তিনি "যান্ত্রিক সংহতি" বলেন।',
          },
          {
            heading: 'Organic Solidarity and Legal Systems',
            headingBn: 'জৈবিক সংহতি ও আইনের পরিবর্তন',
            content:
              'In modern industrial societies, specialized division of labor creates organic solidarity—analogous to organs in a living body. People differ in occupation and belief, yet depend intensely upon one another’s specialized roles. Durkheim measured this shift empirically through law: mechanical societies rely on repressive, punitive law to defend sacred norms, whereas organic societies expand restitutive law (contracts, commercial regulation) to restore disrupted cooperation.',
            contentBn:
              'আধুনিক শিল্পসমাজে ব্যাপক শ্রমবিভাজনের ফলে "জৈবিক সংহতি" গড়ে ওঠে—যেমন মানবদেহের প্রতিটি অঙ্গ ভিন্ন কাজ করেও একে অপরের ওপর নির্ভরশীল। ডুর্খেইম আইনের ধরন বিশ্লেষণ করে এই পরিবর্তন পরিমাপ করেন: যান্ত্রিক সমাজে প্রচলিত থাকে কঠোর শাস্তিমূলক বা দমনমূলক আইন (Repressive Law), আর আধুনিক জৈবিক সমাজে প্রাধান্য পায় চুক্তি ও ক্ষতিপূরণভিত্তিক পুনরুদ্ধারমূলক আইন (Restitutive Law)।',
          },
          {
            heading: 'Pathological Divisions of Labor',
            headingBn: 'শ্রমবিভাজনের অস্বাভাবিক রূপ',
            content:
              'Durkheim warned that specialization only produces solidarity when regulated by fair norms. Rapid economic upheaval or forced inequality creates anomic or forced divisions of labor that erode social trust.',
            contentBn:
              'ডুর্খেইম সতর্ক করেন যে কেবল শ্রমবিভাজন থাকলেই সংহতি তৈরি হয় না; যদি ন্যায্য নিয়ম না থাকে তবে দ্রুত অর্থনৈতিক পরিবর্তনে আদর্শহীন (Anomic) বা জোরপূর্বক শ্রমবিভাজন দেখা দেয়, যা সামাজিক আস্থা নষ্ট করে।',
          },
        ],
        references: [
          { label: 'Durkheim (1893)', citation: 'The Division of Labour in Society. Paris: Félix Alcan.' },
        ],
      },
      {
        title: 'Anomie & Social Integration',
        titleBn: 'আদর্শহীনতা (অ্যানোমি) ও সামাজিক সংহতি',
        slug: 'anomie-and-social-integration',
        subtitle: 'Normlessness and the social dimensions of suicide',
        subtitleBn: 'নীতিহীনতা ও আত্মহত্যার সমাজতাত্ত্বিক বিশ্লেষণ',
        category: 'Social Pathology & Deviance',
        publishedYear: '1897',
        readingMinutes: 5,
        summary:
          'Through comparative statistical analysis in Suicide (1897), Durkheim demonstrated that even the most intensely personal act varies systematically with degrees of social integration and moral regulation.',
        summaryBn:
          'সুইসাইড (১৮৯৭) গ্রন্থে পরিসংখ্যানগত তুলনার মাধ্যমে ডুর্খেইম প্রমাণ করেন যে ব্যক্তিগত মনে হলেও আত্মহত্যার হার সামাজিক সংহতি ও নৈতিক নিয়ন্ত্রণের মাত্রার ওপর নির্ভরশীল।',
        keyConcepts: ['Anomie', 'Egoistic Suicide', 'Altruistic Suicide', 'Fatalistic Suicide'],
        keyConceptsBn: [
          'অ্যানোমি / আদর্শহীনতা',
          'আত্মকেন্দ্রিক আত্মহত্যা',
          'পরার্থপর আত্মহত্যা',
          'নিয়তিবাদী আত্মহত্যা',
        ],
        keyTerms: [
          {
            en: 'Anomie',
            bn: 'অ্যানোমি (আদর্শহীনতা)',
            explanationBn: 'দ্রুত সামাজিক বা অর্থনৈতিক পরিবর্তনের ফলে প্রচলিত নৈতিক নিয়ম ভেঙে পড়া।',
          },
          {
            en: 'Social Integration',
            bn: 'সামাজিক সংহতি',
            explanationBn: 'ব্যক্তি তার গোষ্ঠী বা সমাজের সাথে কতটা দৃঢ়ভাবে যুক্ত।',
          },
          {
            en: 'Egoistic Suicide',
            bn: 'আত্মকেন্দ্রিক আত্মহত্যা',
            explanationBn: 'সামাজিক বন্ধন দুর্বল হয়ে পড়লে বিচ্ছিন্নতাবোধ থেকে সৃষ্ট আত্মহত্যা।',
          },
        ],
        sections: [
          {
            heading: 'Integration and Regulation',
            headingBn: 'সংহতি ও নিয়ন্ত্রণের দুটি অক্ষ',
            content:
              'Durkheim analyzed European mortality records across religious groups, marital statuses, and economic cycles. He identified two independent social axes: integration (how strongly individuals feel bound to a community) and regulation (how clearly social norms guide desires and expectations).',
            contentBn:
              'ইউরোপের বিভিন্ন ধর্মীয় সম্প্রদায়, বৈবাহিক অবস্থা ও অর্থনৈতিক উত্থান-পতনের পরিসংখ্যান বিশ্লেষণ করে ডুর্খেইম দুটি স্বাধীন সামাজিক অক্ষ চিহ্নিত করেন: সামাজিক সংহতি (Integration—ব্যক্তি সমাজের সাথে কতটা একাত্ম) এবং সামাজিক নিয়ন্ত্রণ (Regulation—সমাজের নৈতিক নিয়মকানুন মানুষের আকাঙ্ক্ষাকে কতটা সুশৃঙ্খল রাখে)।',
          },
          {
            heading: 'Four Sociological Types',
            headingBn: 'আত্মহত্যার চারটি সমাজতাত্ত্বিক প্রকারভেদ',
            content:
              'Too little integration yields egoistic suicide, marked by isolation and weakened communal ties. Excessive integration produces altruistic suicide, where individuals sacrifice life for collective duty. Insufficient regulation produces anomic suicide during sudden economic booms or crashes when old norms collapse and aspirations become boundless. Conversely, excessive, oppressive regulation yields fatalistic suicide.',
            contentBn:
              'সামাজিক সংহতি অতিমাত্রায় কমে গেলে বিচ্ছিন্নতাবোধ থেকে "আত্মকেন্দ্রিক আত্মহত্যা" (Egoistic) ঘটে; আর সংহতি অতিরিক্ত হলে সমষ্টির জন্য জীবন উৎসর্গের মাধ্যমে "পরার্থপর আত্মহত্যা" (Altruistic) দেখা যায়। অন্যদিকে, নৈতিক নিয়ন্ত্রণ ভেঙে পড়লে অস্থিরতার কারণে "অ্যানোমিক আত্মহত্যা" (Anomic) এবং অতিরিক্ত দমনমূলক নিয়ন্ত্রণের চাপে "নিয়তিবাদী আত্মহত্যা" (Fatalistic) সংঘটিত হয়।',
            quote: {
              text: 'No living being can be happy or even exist unless his needs are sufficiently proportioned to his means.',
              attribution: 'Émile Durkheim, Suicide (1897)',
            },
          },
          {
            heading: 'Legacy in Criminology and Public Health',
            headingBn: 'অপরাধবিজ্ঞান ও জনস্বাস্থ্যে প্রভাব',
            content:
              'Robert K. Merton later adapted Durkheim’s concept of anomie into strain theory, linking structural gaps between cultural goals and institutional means to deviance and innovation.',
            contentBn:
              'পরবর্তীতে রবার্ট কে. মার্টন ডুর্খেইমের অ্যানোমি ধারণাকে "স্ট্রেইন থিওরি"-তে (Strain Theory) রূপান্তরিত করেন এবং সাংস্কৃতিক লক্ষ্য ও প্রাতিষ্ঠানিক উপায়ের মধ্যকার বৈষম্য থেকে বিচ্যুতি ও অপরাধের ব্যাখ্যা দেন।',
          },
        ],
        references: [
          { label: 'Durkheim (1897)', citation: 'Suicide: A Study in Sociology. Paris: Félix Alcan.' },
          {
            label: 'Merton (1938)',
            citation: 'Robert K. Merton, "Social Structure and Anomie," American Sociological Review.',
          },
        ],
      },
    ],
  },
  {
    name: 'Max Weber',
    nameBn: 'ম্যাক্স ওয়েবার',
    slug: 'max-weber',
    lifespan: '1864–1920',
    nationality: 'German',
    category: 'classical',
    tradition: 'Interpretive Sociology (Verstehen) & Rationalization',
    traditionBn: 'ব্যাখ্যামূলক সমাজবিজ্ঞান ও যৌক্তিকীকরণ',
    eraLabel: '19th-Century Classical Sociology',
    summary:
      'Founding figure of interpretive sociology who examined how cultural meanings, religious ethics, rational-legal authority, and bureaucracy reshape modern institutional life.',
    summaryBn:
      'ব্যাখ্যামূলক সমাজবিজ্ঞানের অন্যতম প্রতিষ্ঠাতা, যিনি দেখিয়েছেন কীভাবে সাংস্কৃতিক অর্থ, ধর্মীয় নৈতিকতা, আমলাতন্ত্র ও যৌক্তিকীকরণ আধুনিক সমাজকে রূপান্তরিত করে।',
    notableWorks: [
      'The Protestant Ethic and the Spirit of Capitalism / প্রোটেস্ট্যান্ট নৈতিকতা ও পুঁজিবাদের চেতনা (1905)',
      'Economy and Society / অর্থনীতি ও সমাজ (1922)',
      'The Methodology of the Social Sciences (1949)',
      'Politics as a Vocation / পেশা হিসেবে রাজনীতি (1919)',
    ],
    influencedBy: ['Immanuel Kant', 'Friedrich Nietzsche', 'Karl Marx'],
    keyQuote:
      'Sociology is a science concerning itself with the interpretive understanding of social action and thereby with a causal explanation of its course.',
    monogramMotif: 'rationality',
    isCustom: false,
    topics: [
      {
        title: 'The Iron Cage & Rationalization',
        titleBn: 'লৌহ খাঁচা ও যৌক্তিকীকরণ',
        slug: 'iron-cage-and-rationalization',
        subtitle: 'Bureaucracy, disenchantment, and instrumental reason',
        subtitleBn: 'আমলাতন্ত্র, মোহভঙ্গ ও যান্ত্রিক যুক্তিবাদ',
        category: 'Modernity & Institutions',
        publishedYear: '1905',
        readingMinutes: 5,
        summary:
          'Weber traced how modern Western societies increasingly replace tradition, magic, and personal loyalty with calculable rules, efficiency, and bureaucratic administration—trapping human agency in an "iron cage."',
        summaryBn:
          'ওয়েবার বিশ্লেষণ করেছেন কীভাবে আধুনিক সমাজ ঐতিহ্য ও আবেগের পরিবর্তে হিসাব-নিকাশ, দক্ষতা ও আমলাতান্ত্রিক নিয়মকানুনকে প্রাধান্য দিয়ে মানুষকে এক "লৌহ খাঁচায়" আবদ্ধ করে।',
        keyConcepts: [
          'Rationalization',
          'Disenchantment (Entzauberung)',
          'Bureaucracy',
          'Instrumental Rationality',
        ],
        keyConceptsBn: ['যৌক্তিকীকরণ', 'বিশ্বের মোহভঙ্গ', 'আমলাতন্ত্র', 'উপকরণগত যুক্তি'],
        keyTerms: [
          {
            en: 'Iron Cage',
            bn: 'লৌহ খাঁচা',
            explanationBn: 'আমলাতান্ত্রিক ও পুঁজিবাদী নিয়মকানুনের কঠোর কাঠামো যা মানুষের স্বাধীনতাকে সংকুচিত করে।',
          },
          {
            en: 'Rationalization',
            bn: 'যৌক্তিকীকরণ',
            explanationBn: 'ঐতিহ্য ও বিশ্বাসের বদলে বৈজ্ঞানিক হিসাব ও দক্ষতার ভিত্তিতে সমাজ পরিচালনা।',
          },
          {
            en: 'Bureaucracy',
            bn: 'আমলাতন্ত্র',
            explanationBn: 'লিখিত বিধি, পদসোপান ও নৈর্ব্যক্তিক নিয়মের ওপর ভিত্তি করে গঠিত আধুনিক প্রশাসন।',
          },
        ],
        sections: [
          {
            heading: 'From Enchantment to Calculability',
            headingBn: 'জাদুবিশ্বাস থেকে হিসাব-নিকাশের যুগ',
            content:
              'Unlike Marx, who centered class exploitation, Weber viewed rationalization as the overarching trajectory of modernity. Through science, accounting, and legal codification, human beings came to assume that all things could, in principle, be mastered by calculation—a process Weber termed the disenchantment of the world.',
            contentBn:
              'মার্ক্স যেখানে শ্রেণি শোষণকে কেন্দ্র করেছিলেন, ওয়েবার সেখানে আধুনিকতার মূল প্রবণতা হিসেবে "যৌক্তিকীকরণ"-কে (Rationalization) চিহ্নিত করেন। বিজ্ঞান, হিসাববিদ্যা ও বিধিবদ্ধ আইনের মাধ্যমে মানুষ বিশ্বাস করতে শুরু করে যে যুক্তি ও পরিমাপ দিয়ে সবকিছু নিয়ন্ত্রণ করা সম্ভব—এই প্রক্রিয়াকে ওয়েবার "বিশ্বের মোহভঙ্গ" (Disenchantment) বলে অভিহিত করেন।',
          },
          {
            heading: 'Bureaucratic Efficiency and Constraint',
            headingBn: 'আমলাতান্ত্রিক দক্ষতা ও মানুষের সীমাবদ্ধতা',
            content:
              'Bureaucracy exemplifies formal rationality: written rules, hierarchical offices, specialized training, and impersonal decision-making. While technically superior in speed and predictability, bureaucratic systems gradually subordinate substantive human values—freedom, spontaneity, moral judgment—to procedural compliance.',
            contentBn:
              'আমলাতন্ত্র হলো আনুষ্ঠানিক যুক্তিবাদের চূড়ান্ত রূপ—যেখানে লিখিত নথিপত্র, পদসোপান, বিশেষায়িত দক্ষতা ও নৈর্ব্যক্তিক নিয়মের শাসন চলে। যদিও এটি গতি ও পূর্বাভাসযোগ্যতার দিক থেকে অতুলনীয়, তবুও এই ব্যবস্থা ধীরে ধীরে মানুষের স্বাধীনতা, সৃজনশীলতা ও নৈতিক বিচারবোধকে নিয়মের কঠিন "লৌহ খাঁচায়" বন্দি করে ফেলে।',
            quote: {
              text: 'Specialists without spirit, sensualists without heart; this nullity imagines that it has attained a level of civilization never before achieved.',
              attribution: 'Max Weber, The Protestant Ethic and the Spirit of Capitalism (1905)',
            },
          },
          {
            heading: 'Contemporary Applications',
            headingBn: 'সমকালীন সমাজে প্রয়োগ',
            content:
              'George Ritzer’s thesis on "McDonaldization" and critical studies of algorithmic metrics extend Weber’s iron cage into modern logistics, higher education, and healthcare.',
            contentBn:
              'জর্জ রিটজারের "ম্যাকডোনাল্ডাইজেশন" তত্ত্ব এবং আধুনিক ডিজিটাল কর্মক্ষেত্র, উচ্চশিক্ষা ও স্বাস্থ্যসেবায় অ্যালগরিদম-ভিত্তিক মূল্যায়ন ব্যবস্থা ওয়েবারের লৌহ খাঁচার সমকালীন উদাহরণ।',
          },
        ],
        references: [
          {
            label: 'Weber (1905)',
            citation: 'The Protestant Ethic and the Spirit of Capitalism. Translated by Talcott Parsons.',
          },
          { label: 'Weber (1922)', citation: 'Economy and Society. University of California Press.' },
        ],
      },
      {
        title: 'Three Types of Authority',
        titleBn: 'কর্তৃত্বের তিন প্রকারভেদ',
        slug: 'three-types-of-authority',
        subtitle: 'Traditional, charismatic, and rational-legal legitimacy',
        subtitleBn: 'ঐতিহ্যগত, ক্যারিশম্যাটিক ও যুক্তি-আইনি বৈধতা',
        category: 'Political Sociology',
        publishedYear: '1922',
        readingMinutes: 5,
        summary:
          'Weber distinguished raw power from legitimate authority (Herrschaft), identifying three ideal types through which rulers secure voluntary obedience: tradition, charisma, and rational-legal rules.',
        summaryBn:
          'ওয়েবার নিছক ক্ষমতা (Power) থেকে বৈধ কর্তৃত্বকে (Authority) আলাদা করে তিনটি আদর্শ রূপ চিহ্নিত করেন: ঐতিহ্যগত, সম্মোহনী (ক্যারিশম্যাটিক) এবং যুক্তি-আইনি কর্তৃত্ব।',
        keyConcepts: [
          'Legitimate Authority',
          'Traditional Authority',
          'Charismatic Authority',
          'Rational-Legal Authority',
        ],
        keyConceptsBn: [
          'বৈধ কর্তৃত্ব',
          'ঐতিহ্যগত কর্তৃত্ব',
          'ক্যারিশম্যাটিক কর্তৃত্ব',
          'যুক্তি-আইনি কর্তৃত্ব',
        ],
        keyTerms: [
          {
            en: 'Traditional Authority',
            bn: 'ঐতিহ্যগত কর্তৃত্ব',
            explanationBn: 'চিরন্তন প্রথা ও বংশানুক্রমিক মর্যাদার ওপর প্রতিষ্ঠিত শাসন।',
          },
          {
            en: 'Charismatic Authority',
            bn: 'সম্মোহনী (ক্যারিশম্যাটিক) কর্তৃত্ব',
            explanationBn: 'কোনো নেতার অসাধারণ ব্যক্তিগত গুণাবলি বা বীরত্বের প্রতি অনুগত্য।',
          },
          {
            en: 'Rational-Legal Authority',
            bn: 'যুক্তি-আইনি কর্তৃত্ব',
            explanationBn: 'সংবিধান, বিধিবদ্ধ আইন ও প্রাতিষ্ঠানিক পদের বৈধতার ওপর নির্ভরশীল কর্তৃত্ব।',
          },
        ],
        sections: [
          {
            heading: 'Power versus Legitimate Domination',
            headingBn: 'ক্ষমতা ও বৈধ কর্তৃত্বের পার্থক্য',
            content:
              'Power is the capacity to impose one’s will even against resistance, whereas authority requires a belief in legitimacy by the governed. Using his method of ideal types, Weber constructed three analytical models to compare political and organizational regimes across history.',
            contentBn:
              'ক্ষমতা হলো প্রতিরোধ সত্ত্বেও নিজের ইচ্ছা চাপিয়ে দেওয়ার সামর্থ্য; পক্ষান্তরে কর্তৃত্বের (Authority) জন্য শাসিত জনগণের চোখে শাসনের "বৈধতা" (Legitimacy) থাকা আবশ্যক। ওয়েবার তাঁর "আদর্শ রূপ" (Ideal Type) পদ্ধতির মাধ্যমে ইতিহাস জুড়ে শাসনব্যবস্থা তুলনার তিনটি মডেল তৈরি করেন।',
          },
          {
            heading: 'The Tripartite Typology',
            headingBn: 'কর্তৃত্বের তিনটি আদর্শ রূপ',
            content:
              'Traditional authority rests on the sanctity of immemorial customs and inherited status, as in monarchies or patriarchal households. Charismatic authority derives from devotion to the extraordinary personal heroism or sanctity of an individual leader—inherently revolutionary yet unstable. Rational-legal authority rests on impersonal constitutions, statutes, and appointed offices.',
            contentBn:
              '(১) ঐতিহ্যগত কর্তৃত্ব: প্রাচীন রীতিনীতি ও বংশপরম্পরার পবিত্রতার ওপর ভিত্তি করে গড়ে ওঠে (যেমন রাজতন্ত্র)। (২) ক্যারিশম্যাটিক বা সম্মোহনী কর্তৃত্ব: কোনো নেতার অসাধারণ ব্যক্তিগত গুণ, বীরত্ব বা আধ্যাত্মিক আকর্ষণের প্রতি মানুষের আনুগত্য থেকে জন্মে—যা পরিবর্তনশীল হলেও অস্থায়ী। (৩) যুক্তি-আইনি কর্তৃত্ব: আধুনিক রাষ্ট্রের সংবিধান, লিখিত আইন ও প্রাতিষ্ঠানিক পদের বৈধতার ওপর প্রতিষ্ঠিত।',
          },
          {
            heading: 'Routinization of Charisma',
            headingBn: 'ক্যারিশমার প্রাতিষ্ঠানিকীকরণ',
            content:
              'Because charismatic movements depend on a single founder, they inevitably face succession crises. Over time, charisma becomes routinized into either traditional rituals or rational-legal institutions.',
            contentBn:
              'যেহেতু ক্যারিশম্যাটিক আন্দোলন একজন নেতার ব্যক্তিত্বের ওপর নির্ভরশীল, তাই নেতার অবর্তমানে উত্তরাধিকারের সংকট দেখা দেয়। ফলে সময়ের সাথে সাথে ক্যারিশমা প্রথাগত আচার বা যুক্তি-আইনি প্রতিষ্ঠানে রূপান্তরিত হয়।',
          },
        ],
        references: [
          { label: 'Weber (1922)', citation: 'Economy and Society, Vol. 1: Types of Legitimate Domination.' },
        ],
      },
      {
        title: 'The Protestant Ethic',
        titleBn: 'প্রোটেস্ট্যান্ট নৈতিকতা ও পুঁজিবাদ',
        slug: 'the-protestant-ethic',
        subtitle: 'Elective affinity between ascetic Protestantism and capitalism',
        subtitleBn: 'প্রোটেস্ট্যান্ট সংযম ও আধুনিক পুঁজিবাদের সম্পর্ক',
        category: 'Sociology of Religion',
        publishedYear: '1905',
        readingMinutes: 5,
        summary:
          'Weber demonstrated how Calvinist doctrines of predestination and worldly calling cultivated disciplined saving, systematic work, and reinvestment—providing an ethical spark for modern rational capitalism.',
        summaryBn:
          'ওয়েবার দেখান কীভাবে ক্যালভিনবাদী ধর্মীয় বিশ্বাস, কঠোর পরিশ্রমকে ঈশ্বরের আহ্বান (Calling) হিসেবে দেখা এবং মিতব্যয়িতা আধুনিক পুঁজিবাদের বিকাশে সহায়ক ভূমিকা রেখেছিল।',
        keyConcepts: [
          'The Calling (Beruf)',
          'Predestination',
          'This-Worldly Asceticism',
          'Elective Affinity',
        ],
        keyConceptsBn: ['পেশাগত আহ্বান', 'পূর্বনির্ধারণবাদ', 'জাগতিক সংযম', 'নির্বাচনী সাদৃশ্য'],
        keyTerms: [
          {
            en: 'The Calling (Beruf)',
            bn: 'পেশাগত আহ্বান',
            explanationBn: 'দৈনন্দিন কর্ম ও পেশাকে ঈশ্বর-প্রদত্ত নৈতিক দায়িত্ব হিসেবে বিবেচনা।',
          },
          {
            en: 'Predestination',
            bn: 'পূর্বনির্ধারণবাদ',
            explanationBn: 'ক্যালভিনবাদের মতবাদ যেখানে মানুষের মুক্তি আগে থেকেই নির্ধারিত বলে মনে করা হয়।',
          },
        ],
        sections: [
          {
            heading: 'Culture and Economic Action',
            headingBn: 'সংস্কৃতি ও অর্থনৈতিক কর্মকাণ্ডের সম্পর্ক',
            content:
              'In contrast to crude materialism, Weber asked why rational industrial capitalism emerged in early modern Western Europe rather than equally wealthy civilizations. He observed an "elective affinity" between Protestant commercial regions and capitalist enterprise.',
            contentBn:
              'সরল অর্থনৈতিক বস্তুবাদের বিপরীতে ওয়েবার প্রশ্ন তোলেন: সমান সম্পদ থাকা সত্ত্বেও অন্যান্য সভ্যতার বদলে প্রারম্ভিক আধুনিক পশ্চিম ইউরোপেই কেন যুক্তিবাদী শিল্প পুঁজিবাদ বিকশিত হলো? তিনি দেখান যে প্রোটেস্ট্যান্ট ধর্মীয় মূল্যবোধ ও পুঁজিবাদী উদ্যোগের মধ্যে এক গভীর "নির্বাচনী সাদৃশ্য" (Elective Affinity) কাজ করেছিল।',
          },
          {
            heading: 'Anxiety of Salvation and Worldly Calling',
            headingBn: 'মুক্তির উদ্বেগ ও পেশাগত আহ্বান',
            content:
              'Martin Luther framed everyday labor as a divine calling (Beruf). Later, John Calvin’s doctrine of predestination created intense psychological anxiety among believers seeking signs of divine grace. Systematic diligence, avoidance of luxury, and reinvestment of profits became outward disciplines of an upright life.',
            contentBn:
              'মার্টিন লুথার দৈনন্দিন পেশাকে ঈশ্বরের "আহ্বান" (Calling) হিসেবে ব্যাখ্যা করেন। পরবর্তীতে জন ক্যালভিনের পূর্বনির্ধারণবাদ বিশ্বাসীদের মনে পরকালীন মুক্তি নিয়ে গভীর উদ্বেগ সৃষ্টি করে। মানুষ পার্থিব সাফল্য ও কঠোর পরিশ্রমকে ঈশ্বরের অনুগ্রহের নিদর্শন হিসেবে দেখতে শুরু করে—ফলে ভোগবিলাস বর্জন করে অর্জিত মুনাফা পুনরায় বিনিয়োগের মানসিকতা গড়ে ওঠে।',
          },
          {
            heading: 'Autonomous Capitalism',
            headingBn: 'স্বয়ংক্রিয় পুঁজিবাদী ব্যবস্থা',
            content:
              'Once industrial capitalism matured into a self-reinforcing market system, it shed its religious scaffolding. Modern individuals work within the economic order by structural compulsion rather than ascetic devotion.',
            contentBn:
              'শিল্প পুঁজিবাদ একবার স্বয়ংসম্পূর্ণ বাজার ব্যবস্থায় পরিণত হওয়ার পর তার আর ধর্মীয় প্রেরণার প্রয়োজন থাকেনি। আধুনিক যুগে মানুষ ধর্মীয় ভক্তি থেকে নয়, বরং অর্থনৈতিক কাঠামোর বাধ্যবাধকতায় কঠোর পরিশ্রম করে।',
          },
        ],
        references: [
          {
            label: 'Weber (1905)',
            citation: 'The Protestant Ethic and the Spirit of Capitalism. London: Allen & Unwin.',
          },
        ],
      },
    ],
  },
  {
    name: 'Auguste Comte',
    nameBn: 'অগাস্ট কোঁত',
    slug: 'auguste-comte',
    lifespan: '1798–1857',
    nationality: 'French',
    category: 'classical',
    tradition: 'Positivism & Social Physics',
    traditionBn: 'দৃষ্টবাদ ও সামাজিক পদার্থবিজ্ঞান',
    eraLabel: 'Foundational Era',
    summary:
      'Coined the term "sociology" and formulated positivism, proposing that human knowledge and social order evolve through empirical scientific laws and an organized hierarchy of sciences.',
    summaryBn:
      'যিনি প্রথম "Sociology" (সমাজবিজ্ঞান) শব্দটি প্রবর্তন করেন এবং দৃষ্টবাদী দর্শন, ত্রিস্তর সূত্র ও বিজ্ঞানের ক্রমবিন্যাসের মাধ্যমে বৈজ্ঞানিক নিয়মে সমাজ অধ্যয়নের ভিত্তি স্থাপন করেন।',
    notableWorks: [
      'Course in Positive Philosophy / দৃষ্টবাদী দর্শনের পাঠক্রম (1830–1842)',
      'System of Positive Polity / দৃষ্টবাদী রাষ্ট্রনীতির ব্যবস্থা (1851–1854)',
      'A General View of Positivism (1848)',
      'Plan of the Scientific Work Necessary for the Reorganization of Society (1822)',
    ],
    influencedBy: ['Henri de Saint-Simon', 'Condorcet', 'David Hume'],
    keyQuote: 'From science comes foresight; from foresight comes action.',
    monogramMotif: 'positivism',
    isCustom: false,
    topics: [
      {
        title: 'Law of Three Stages',
        titleBn: 'ত্রিস্তর সূত্র',
        slug: 'law-of-three-stages',
        subtitle: 'Theological, metaphysical, and positive epochs of thought',
        subtitleBn: 'ধর্মতাত্ত্বিক, অধিবিদ্যক ও দৃষ্টবাদী স্তরের বিবর্তন',
        category: 'History of Ideas',
        publishedYear: '1830',
        readingMinutes: 5,
        summary:
          'Comte proposed that human intellect and social organization progress sequentially through three historical stages: theological explanation, metaphysical abstraction, and scientific positivism.',
        summaryBn:
          'কোঁতের মতে মানবজ্ঞান ও সমাজ ধারাবাহিকভাবে তিনটি স্তরের মধ্য দিয়ে বিকশিত হয়: ধর্মতাত্ত্বিক স্তর, অধিবিদ্যক বা বিমূর্ত স্তর এবং বৈজ্ঞানিক বা দৃষ্টবাদী স্তর।',
        keyConcepts: [
          'Theological Stage',
          'Metaphysical Stage',
          'Positive Stage',
          'Intellectual Evolution',
        ],
        keyConceptsBn: ['ধর্মতাত্ত্বিক স্তর', 'অধিবিদ্যক স্তর', 'দৃষ্টবাদী স্তর', 'বৌদ্ধিক বিবর্তন'],
        keyTerms: [
          {
            en: 'Theological Stage',
            bn: 'ধর্মতাত্ত্বিক স্তর',
            explanationBn: 'প্রাকৃতিক ও সামাজিক ঘটনাকে অতিপ্রাকৃত শক্তির ফল হিসেবে ব্যাখ্যার যুগ।',
          },
          {
            en: 'Metaphysical Stage',
            bn: 'অধিবিদ্যক স্তর',
            explanationBn: 'বিমূর্ত দার্শনিক সত্তা বা প্রাকৃতিক নিয়মের মাধ্যমে জগতকে বোঝার পর্যায়।',
          },
          {
            en: 'Positive Stage',
            bn: 'দৃষ্টবাদী স্তর',
            explanationBn: 'পর্যবেক্ষণ ও বৈজ্ঞানিক পরীক্ষার মাধ্যমে কার্যকারণ সূত্র আবিষ্কারের যুগ।',
          },
        ],
        sections: [
          {
            heading: 'Intellectual Evolution and Social Order',
            headingBn: 'বৌদ্ধিক বিবর্তন ও সামাজিক শৃঙ্খলা',
            content:
              'Writing amid the post-revolutionary turbulence of early nineteenth-century France, Comte sought a stable intellectual foundation for modern society. He argued that crises persist when older ways of thinking coexist uneasily with new industrial realities.',
            contentBn:
              'ফরাসি বিপ্লব-পরবর্তী অস্থির ইউরোপে দাঁড়িয়ে অগাস্ট কোঁত আধুনিক সমাজের জন্য একটি স্থিতিশীল বৌদ্ধিক ভিত্তি খুঁজছিলেন। তাঁর মতে, পুরোনো চিন্তাধারার সাথে নতুন শিল্পসমাজের বাস্তবতার সংঘাতের কারণেই সামাজিক সংকট দীর্ঘস্থায়ী হয়।',
          },
          {
            heading: 'The Three Stages Explained',
            headingBn: 'ত্রিস্তর সূত্রের ব্যাখ্যা',
            content:
              'In the theological stage, phenomena are attributed to supernatural deities and spirits—progressing from fetishism to polytheism and monotheism. In the metaphysical stage, supernatural beings are replaced by abstract essences such as "Nature," "vital force," or natural rights. Finally, the positive stage abandons quests for ultimate origins and instead discovers invariable laws connecting observable phenomena.',
            contentBn:
              '(১) ধর্মতাত্ত্বিক স্তর: মানুষ প্রাকৃতিক ও সামাজিক ঘটনাকে দেবদেবী বা অতিপ্রাকৃত শক্তির ইচ্ছা হিসেবে ব্যাখ্যা করে (জড়োপাসনা থেকে বহুঈশ্বরবাদ ও একেশ্বরবাদ)। (২) অধিবিদ্যক স্তর: দেবদেবীর স্থান দখল করে "প্রকৃতি", "প্রাণশক্তি" বা বিমূর্ত দার্শনিক ধারণা। (৩) দৃষ্টবাদী স্তর: চূড়ান্ত রহস্য খোঁজা বাদ দিয়ে পর্যবেক্ষণ, পরীক্ষা ও তুলনার মাধ্যমে ঘটনার মধ্যকার বৈজ্ঞানিক নিয়ম আবিষ্কার করা হয়।',
          },
          {
            heading: 'Critical Assessment',
            headingBn: 'সমালোচনামূলক মূল্যায়ন',
            content:
              'Modern sociology rejects Comte’s unilinear evolutionary determinism, yet his insistence on empirical observation and systematic social inquiry remains central to the discipline’s institutional birth.',
            contentBn:
              'আধুনিক সমাজবিজ্ঞান কোঁতের একমাত্রিক বিবর্তনবাদকে পুরোপুরি গ্রহণ না করলেও, অভিজ্ঞতামূলক পর্যবেক্ষণ ও সুশৃঙ্খল সামাজিক গবেষণার ওপর তাঁর জোর সমাজবিজ্ঞানের প্রাতিষ্ঠানিক জন্মকে সম্ভব করেছে।',
          },
        ],
        references: [{ label: 'Comte (1830)', citation: 'Cours de Philosophie Positive. Paris: Bachelier.' }],
      },
      {
        title: 'Positivism & Social Physics',
        titleBn: 'দৃষ্টবাদ ও সামাজিক পদার্থবিজ্ঞান',
        slug: 'positivism-and-social-physics',
        subtitle: 'Social statics, social dynamics, and empirical sociology',
        subtitleBn: 'সামাজিক স্থিতিশীলতা, সামাজিক গতিশীলতা ও দৃষ্টবাদ',
        category: 'Epistemology',
        publishedYear: '1839',
        readingMinutes: 4,
        summary:
          'Comte positioned sociology as the scientific study of social order and progress, dividing it into social statics (conditions of cohesion) and social dynamics (laws of historical change).',
        summaryBn:
          'কোঁত সমাজবিজ্ঞানকে শৃঙ্খলা ও প্রগতির বিজ্ঞান হিসেবে প্রতিষ্ঠা করেন এবং একে সামাজিক স্থিতিশীলতা ও সামাজিক গতিশীলতা এই দুই ভাগে বিভক্ত করেন।',
        keyConcepts: ['Social Statics', 'Social Dynamics', 'Positivism', 'Empirical Observation'],
        keyConceptsBn: ['সামাজিক স্থিতিশীলতা', 'সামাজিক গতিশীলতা', 'দৃষ্টবাদ', 'অভিজ্ঞতামূলক পর্যবেক্ষণ'],
        keyTerms: [
          {
            en: 'Positivism',
            bn: 'দৃষ্টবাদ',
            explanationBn: 'ইন্দ্রিয়গ্রাহ্য অভিজ্ঞতা ও বৈজ্ঞানিক পদ্ধতিতে প্রাপ্ত জ্ঞানই প্রকৃত জ্ঞান।',
          },
          {
            en: 'Social Statics',
            bn: 'সামাজিক স্থিতিশীলতা',
            explanationBn: 'সমাজের প্রতিষ্ঠানগুলোর পারস্পরিক সম্পর্ক ও শৃঙ্খলা বজায় রাখার প্রক্রিয়া।',
          },
          {
            en: 'Social Dynamics',
            bn: 'সামাজিক গতিশীলতা',
            explanationBn: 'সমাজের ঐতিহাসিক পরিবর্তন ও প্রগতির নিয়মাবলি।',
          },
        ],
        sections: [
          {
            heading: 'Birth of the Term Sociology',
            headingBn: 'সমাজবিজ্ঞান (Sociology) শব্দের উৎপত্তি',
            content:
              'Initially naming the new field "social physics," Comte coined "sociology" in 1839 to distinguish empirical study of society from Belgian statistician Adolphe Quetelet’s demographic work. He envisioned sociology uniting order with human progress.',
            contentBn:
              'প্রথমে এই নতুন বিজ্ঞানকে "সামাজিক পদার্থবিজ্ঞান" (Social Physics) নাম দিলেও, ১৮৩৯ সালে কোঁত ল্যাটিন ও গ্রিক শব্দের সমন্বয়ে "Sociology" শব্দটি প্রবর্তন করেন। তাঁর লক্ষ্য ছিল সামাজিক শৃঙ্খলা ও প্রগতির বৈজ্ঞানিক নিয়ম আবিষ্কার করা।',
          },
          {
            heading: 'Statics and Dynamics',
            headingBn: 'সামাজিক স্থিতিশীলতা ও গতিশীলতা',
            content:
              'Social statics investigates how institutions—family, language, division of labor, and moral consensus—maintain coherence at a given moment. Social dynamics examines how societies transform over time without losing structural continuity.',
            contentBn:
              'সামাজিক স্থিতিশীলতা (Social Statics) বিশ্লেষণ করে কীভাবে পরিবার, ভাষা, শ্রমবিভাজন ও নৈতিক ঐকমত্য সমাজকে একত্রে ধরে রাখে। অন্যদিকে, সামাজিক গতিশীলতা (Social Dynamics) অধ্যয়ন করে সমাজ কীভাবে সময়ের সাথে ধারাবাহিকভাবে পরিবর্তিত ও বিকশিত হয়।',
          },
        ],
        references: [{ label: 'Comte (1851)', citation: 'System of Positive Polity. London: Longmans, Green.' }],
      },
      {
        title: 'Hierarchy of Sciences',
        titleBn: 'বিজ্ঞানের ক্রমবিন্যাস',
        slug: 'hierarchy-of-sciences',
        subtitle: 'Sociology as the culminating "Queen of Sciences"',
        subtitleBn: 'সকল বিজ্ঞানের শীর্ষে সমাজবিজ্ঞানের অবস্থান',
        category: 'Philosophy of Science',
        publishedYear: '1842',
        readingMinutes: 4,
        summary:
          'Comte arranged the fundamental sciences in an ascending hierarchy—mathematics, astronomy, physics, chemistry, biology, and sociology—ordered by decreasing generality and increasing complexity.',
        summaryBn:
          'কোঁত মৌলিক বিজ্ঞানসমূহকে সরলতা থেকে জটিলতার ক্রম অনুসারে সাজিয়েছেন: গণিত, জ্যোতির্বিজ্ঞান, পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান এবং সবার শীর্ষে সমাজবিজ্ঞান।',
        keyConcepts: ['Hierarchy of Sciences', 'Queen of Sciences', 'Complexity & Dependence', 'Altruism'],
        keyConceptsBn: ['বিজ্ঞানের ক্রমবিন্যাস', 'বিজ্ঞানের রানি', 'জটিলতা ও নির্ভরতা', 'পরার্থপরতা'],
        keyTerms: [
          {
            en: 'Hierarchy of Sciences',
            bn: 'বিজ্ঞানের ক্রমবিন্যাস',
            explanationBn: 'সাধারণ ও সরল বিজ্ঞান থেকে জটিল ও বিশেষায়িত বিজ্ঞানের দিকে স্তরবিন্যাস।',
          },
          {
            en: 'Altruism',
            bn: 'পরার্থপরতা',
            explanationBn: 'অন্যের মঙ্গলের জন্য নিঃস্বার্থভাবে কাজ করার নৈতিক নীতি (কোঁত শব্দটির প্রবর্তক)।',
          },
        ],
        sections: [
          {
            heading: 'Logic of Decreasing Generality',
            headingBn: 'সরলতা থেকে জটিলতার যুক্তি',
            content:
              'According to Comte, sciences develop historically in proportion to their simplicity and generality. Mathematics provides the abstract foundation, followed by astronomy, physics, chemistry, and biology. Each higher science depends upon the laws of the sciences beneath it while introducing irreducible phenomena of its own.',
            contentBn:
              'কোঁতের মতে, যে বিজ্ঞান যত সরল ও সার্বজনীন, তা ইতিহাসে তত আগে বিকশিত হয়েছে। গণিতের পর একে একে জ্যোতির্বিজ্ঞান, পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞানের বিকাশ ঘটেছে। প্রতিটি উচ্চতর বিজ্ঞান তার নিচের বিজ্ঞানগুলোর ওপর নির্ভরশীল হলেও নিজস্ব নতুন জটিলতা বহন করে।',
          },
          {
            heading: 'Sociology at the Apex',
            headingBn: 'সর্বোচ্চ শিখরে সমাজবিজ্ঞান',
            content:
              'Placed atop the hierarchy as the "Queen of Sciences," sociology is the most complex and latest science because human society encompasses biological organisms, historical memory, language, and collective morality. Comte also coined the term "altruism" (vivre pour autrui—"to live for others") as the ethical goal of positive social science.',
            contentBn:
              'সবার শীর্ষে অবস্থিত সমাজবিজ্ঞান হলো সবচেয়ে জটিল এবং "সকল বিজ্ঞানের রানি"—কারণ মানুষের সমাজে জীববৈজ্ঞানিক অস্তিত্বের পাশাপাশি ঐতিহাসিক স্মৃতি, ভাষা ও নৈতিকতা যুক্ত থাকে। দৃষ্টবাদী সমাজের আদর্শ হিসেবে কোঁত "পরার্থপরতা" (Altruism—অপরের জন্য বেঁচে থাকা) ধারণাটি প্রবর্তন করেন।',
          },
        ],
        references: [
          { label: 'Comte (1830–1842)', citation: 'Cours de Philosophie Positive, Vols. 1–6. Paris: Bachelier.' },
          { label: 'Pickering (1993)', citation: 'Mary Pickering, Auguste Comte: An Intellectual Biography. Cambridge University Press.' },
        ],
      },
    ],
  },
  {
    name: 'Georg Simmel',
    nameBn: 'গেয়র্গ সিমেল',
    slug: 'georg-simmel',
    lifespan: '1858–1918',
    nationality: 'German',
    category: 'classical',
    tradition: 'Formal Sociology & Micro-Interaction',
    traditionBn: 'আঙ্গিক সমাজবিজ্ঞান ও ক্ষুদ্র-মিথস্ক্রিয়া',
    eraLabel: '19th-Century Classical Sociology',
    summary:
      'Pioneer of micro-sociology who analyzed how urban density, money economies, social distance, and geometric interaction forms shape modern individuality.',
    summaryBn:
      'ক্ষুদ্র-সমাজবিজ্ঞানের পথিকৃৎ, যিনি বিশ্লেষণ করেছেন কীভাবে নগরায়ন, মুদ্রা অর্থনীতি, সামাজিক দূরত্ব এবং সামাজিক সম্পর্কের আঙ্গিক আধুনিক ব্যক্তিত্বকে গড়ে তোলে।',
    notableWorks: [
      'The Philosophy of Money / অর্থের দর্শন (1900)',
      'The Metropolis and Mental Life / মহানগর ও মানসিক জীবন (1903)',
      'Soziologie / সমাজবিজ্ঞান (1908)',
      'Conflict and the Web of Group-Affiliations (1955)',
    ],
    influencedBy: ['Immanuel Kant', 'Herbert Spencer'],
    keyQuote:
      'The deepest problems of modern life derive from the claim of the individual to preserve the autonomy and individuality of his existence.',
    monogramMotif: 'metropolis',
    isCustom: false,
    topics: [
      {
        title: 'The Metropolis and Mental Life',
        titleBn: 'মহানগর ও মানসিক জীবন',
        slug: 'metropolis-and-mental-life',
        subtitle: 'Sensory overload, the blasé attitude, and urban freedom',
        subtitleBn: 'নগর জীবনের উদ্দীপনা, ব্লাজে মনোভাব ও ব্যক্তিস্বাধীনতা',
        category: 'Urban Sociology',
        publishedYear: '1903',
        readingMinutes: 5,
        summary:
          'Simmel analyzed how the rapid tempo and monetary abstraction of modern cities reshape human perception, producing intellectual detachment alongside unprecedented personal freedom.',
        summaryBn:
          'সিমেল দেখিয়েছেন আধুনিক মহানগরের দ্রুতগতি ও অর্থনির্ভর জীবন মানুষের মানসিকতায় বুদ্ধিবৃত্তিক নির্লিপ্ততা (Blasé attitude) তৈরি করলেও ব্যক্তিস্বাধীনতা বৃদ্ধি করে।',
        keyConcepts: [
          'Blasé Attitude',
          'Intensification of Nervous Life',
          'Money Economy',
          'Reserve',
        ],
        keyConceptsBn: ['ব্লাজে বা উদাসীন মনোভাব', 'স্নায়বিক উদ্দীপনা', 'অর্থনীতি ও হিসাব', 'মানসিক দূরত্ব'],
        keyTerms: [
          {
            en: 'Blasé Attitude',
            bn: 'ব্লাজে (উদাসীন) মনোভাব',
            explanationBn: 'নগর জীবনের অতিরিক্ত উদ্দীপনার বিরুদ্ধে মানুষের মানসিক প্রতিরক্ষামূলক নির্লিপ্ততা।',
          },
          {
            en: 'Money Economy',
            bn: 'মুদ্রা অর্থনীতি',
            explanationBn: 'ব্যক্তিগত সম্পর্কের পরিবর্তে নৈর্ব্যক্তিক অর্থমূল্যে বিনিময় ব্যবস্থা।',
          },
        ],
        sections: [
          {
            heading: 'Urban Stimuli and Psychological Defense',
            headingBn: 'নগরীয় উদ্দীপনা ও মানসিক প্রতিরক্ষা',
            content:
              'Moving from rural villages to industrial metropolises exposes individuals to a relentless barrage of sights, encounters, and schedules. To protect emotional equilibrium, urbanites react with intellect rather than deep feeling, developing a cool, calculating buffer against constant change.',
            contentBn:
              'গ্রামীণ শান্ত পরিবেশ থেকে শিল্পনগরে স্থানান্তরিত মানুষ প্রতিনিয়ত অসংখ্য দৃশ্য, শব্দ, অপরিচিত মানুষ ও সময়ের কড়াকড়ির মুখোমুখি হয়। মানসিক ভারসাম্য রক্ষার জন্য নগরবাসী আবেগের বদলে বুদ্ধিবৃত্তি ও হিসাব-নিকাশের মাধ্যমে প্রতিক্রিয়া জানাতে অভ্যস্ত হয়।',
          },
          {
            heading: 'The Blasé Outlook and Individuality',
            headingBn: 'ব্লাজে মনোভাব ও ব্যক্তিস্বাতন্ত্র্য',
            content:
              'Continuous overstimulation dulls sensitivity to distinctions, yielding the blasé attitude—a protective indifference in which things appear uniformly gray and transactional. Yet this very impersonality frees individuals from stifling small-town surveillance, allowing subcultures and personal expression to flourish.',
            contentBn:
              'অবিরাম উদ্দীপনার ফলে জিনিসের প্রতি সূক্ষ্ম সংবেদনশীলতা ভোঁতা হয়ে যায়, যাকে সিমেল "ব্লাজে মনোভাব" (Blasé attitude) বলেছেন—সবকিছুর প্রতি এক ধরনের সুরক্ষামূলক উদাসীনতা। তবে এই নৈর্ব্যক্তিক পরিবেশই আবার গ্রাম্য সমাজের কঠোর নজরদারি থেকে মানুষকে মুক্ত করে ব্যক্তিস্বাধীনতা বিকাশের সুযোগ দেয়।',
          },
        ],
        references: [
          {
            label: 'Simmel (1903)',
            citation: 'The Metropolis and Mental Life, in The Sociology of Georg Simmel (ed. Kurt H. Wolff).',
          },
        ],
      },
      {
        title: 'The Stranger & Social Forms',
        titleBn: 'আগন্তুক ও সামাজিক আঙ্গিক',
        slug: 'the-stranger-and-social-forms',
        subtitle: 'Proximity, distance, and dyadic vs. triadic interaction',
        subtitleBn: 'নৈকট্য, দূরত্ব এবং দ্বৈত বনাম ত্রৈয়িক সামাজিক সম্পর্ক',
        category: 'Formal Sociology',
        publishedYear: '1908',
        readingMinutes: 5,
        summary:
          'Simmel argued that sociology should abstract recurring forms of interaction—such as conflict, secrecy, triad dynamics, and the social figure of the stranger—from their varied historical contents.',
        summaryBn:
          'সিমেলের মতে সমাজবিজ্ঞানের কাজ হলো সামাজিক মিথস্ক্রিয়ার পুনরাবৃত্ত আঙ্গিকগুলো—যেমন দ্বন্দ্ব, গোপনীয়তা, দ্বৈত ও ত্রৈয়িক সম্পর্ক এবং "আগন্তুক"—বিশ্লেষণ করা।',
        keyConcepts: [
          'The Stranger',
          'Dyad & Triad',
          'Sociation (Vergesellschaftung)',
          'Social Distance',
        ],
        keyConceptsBn: ['আগন্তুক (The Stranger)', 'দ্বৈত ও ত্রৈয়িক গোষ্ঠী', 'সামাজিকীকরণ', 'সামাজিক দূরত্ব'],
        keyTerms: [
          {
            en: 'The Stranger',
            bn: 'আগন্তুক',
            explanationBn: 'যে ব্যক্তি আজ এসে আগামীকালও থেকে যায়—একইসাথে সমাজের ভেতরের ও বাইরের অবস্থান।',
          },
          {
            en: 'Dyad & Triad',
            bn: 'দ্বৈত ও ত্রৈয়িক সম্পর্ক',
            explanationBn: 'দুজন ও তিনজন সদস্যের গোষ্ঠীর মধ্যকার কাঠামোগত ক্ষমতার পার্থক্য।',
          },
        ],
        sections: [
          {
            heading: 'Geometry of Social Life',
            headingBn: 'সামাজিক জীবনের জ্যামিতি',
            content:
              'In Simmel’s formal sociology, the shift from a two-person dyad to a three-person triad fundamentally alters human relations: coalitions, mediation, and divide-and-rule become structurally possible regardless of whether the group is a family, parliament, or business.',
            contentBn:
              'সিমেলের আঙ্গিক সমাজবিজ্ঞানে (Formal Sociology) দুইজনের গোষ্ঠী (Dyad) থেকে তিনজনের গোষ্ঠীতে (Triad) রূপান্তর সামাজিক সম্পর্কের প্রকৃতিই বদলে দেয়। তৃতীয় ব্যক্তির উপস্থিতিতে জোট গঠন, মধ্যস্থতা বা "বিভাজন ও শাসন" (Divide and Rule)-এর মতো কাঠামোগত সম্ভাবনা তৈরি হয়—তা পরিবার হোক বা সংসদ।',
          },
          {
            heading: 'The Figure of the Stranger',
            headingBn: 'আগন্তুক চরিত্রের সমাজতত্ত্ব',
            content:
              'The stranger is not a wanderer who comes today and leaves tomorrow, but the person who comes today and stays tomorrow. Simultaneously near and far, the stranger is often entrusted with confidential secrets or impartial judgment precisely because they are not bound by local kinship loyalties.',
            contentBn:
              'আগন্তুক (The Stranger) সেই ভবঘুরে নয় যে আজ এসে কাল চলে যায়; বরং সে আজ আসে এবং আগামীকালও থেকে যায়। গোষ্ঠীর মধ্যে বসবাস করেও মানসিকভাবে কিছুটা দূরত্ব বজায় রাখার কারণে আগন্তুকের কাছে মানুষ প্রায়ই নিরপেক্ষ বিচার আশা করে এবং গোপন কথা ভাগ করে নেয়।',
          },
        ],
        references: [
          {
            label: 'Simmel (1908)',
            citation: 'Soziologie: Untersuchungen über die Formen der Vergesellschaftung. Leipzig: Duncker & Humblot.',
          },
        ],
      },
      {
        title: 'The Philosophy of Money & Modernity',
        titleBn: 'অর্থের দর্শন ও আধুনিকতা',
        slug: 'philosophy-of-money-and-modernity',
        subtitle: 'Objective culture, trust, and quantitative exchange',
        subtitleBn: 'বস্তুগত সংস্কৃতি, আস্থা ও সংখ্যাত্মক বিনিময়',
        category: 'Economic Sociology',
        publishedYear: '1900',
        readingMinutes: 4,
        summary:
          'In The Philosophy of Money, Simmel examined how money transforms qualitative human relationships into quantifiable exchange, widening personal freedom while creating the "tragedy of culture."',
        summaryBn:
          '"দ্য ফিলোসফি অব মানি" (১৯০০) গ্রন্থে সিমেল দেখান কীভাবে মুদ্রা ব্যক্তিগত ও গুণগত সম্পর্ককে পরিমাপযোগ্য বিনিময়ে রূপান্তরিত করে ব্যক্তিস্বাধীনতা বাড়ায়, কিন্তু একইসাথে "সংস্কৃতির ট্র্যাজেডি" তৈরি করে।',
        keyConcepts: ['Objective vs. Subjective Culture', 'Tragedy of Culture', 'Abstract Value', 'Social Trust'],
        keyConceptsBn: ['বস্তুগত ও ব্যক্তিগত সংস্কৃতি', 'সংস্কৃতির ট্র্যাজেডি', 'বিমূর্ত মূল্য', 'সামাজিক আস্থা'],
        keyTerms: [
          {
            en: 'Tragedy of Culture',
            bn: 'সংস্কৃতির ট্র্যাজেডি',
            explanationBn: 'মানুষের সৃষ্ট প্রযুক্তি, জ্ঞান ও প্রতিষ্ঠান (বস্তুগত সংস্কৃতি) যখন ব্যক্তির আত্মিক বিকাশকে ছাপিয়ে যায়।',
          },
          {
            en: 'Objective Culture',
            bn: 'বস্তুগত সংস্কৃতি',
            explanationBn: 'সমাজে সঞ্চিত বিজ্ঞান, প্রযুক্তি, আইন ও শিল্পকর্মের সমষ্টি।',
          },
        ],
        sections: [
          {
            heading: 'Money as Social Institution',
            headingBn: 'সামাজিক প্রতিষ্ঠান হিসেবে মুদ্রা',
            content:
              'For Simmel, money is not merely an economic medium but a social bond built on institutional trust. Replacing barter and feudal obligations with monetary payments frees laborers and consumers from personal subjugation while making social interactions precise, punctual, and impersonal.',
            contentBn:
              'সিমেলের দৃষ্টিতে অর্থ কেবল বিনিময়ের মাধ্যম নয়, বরং প্রাতিষ্ঠানিক আস্থার ওপর গড়ে ওঠা এক সামাজিক বন্ধন। সামন্তবাদী ব্যক্তিগত আনুগত্যের বদলে মুদ্রাভিত্তিক মজুরি ও লেনদেন মানুষকে ব্যক্তিগত অধীনতা থেকে মুক্তি দিলেও সম্পর্ককে নৈর্ব্যক্তিক করে তোলে।',
          },
          {
            heading: 'The Tragedy of Culture',
            headingBn: 'আধুনিক সংস্কৃতির ট্র্যাজেডি',
            content:
              'As modern technology, specialized knowledge, and bureaucratic artifacts ("objective culture") multiply exponentially, no single human mind ("subjective culture") can absorb them. Individuals become surrounded by tools and symbols they rely upon without fully mastering.',
            contentBn:
              'আধুনিক সমাজে প্রযুক্তি, বিজ্ঞান ও প্রাতিষ্ঠানিক জ্ঞানের ("বস্তুগত সংস্কৃতি") এত দ্রুত বিস্তার ঘটে যে কোনো একজন ব্যক্তির পক্ষে ("ব্যক্তিগত সংস্কৃতি") তার সবকিছু আয়ত্ত করা সম্ভব হয় না। মানুষ নিজের তৈরি জগতের মাঝেই এক ধরনের অসহায়ত্ব অনুভব করে—একেই সিমেল সংস্কৃতির ট্র্যাজেডি বলেন।',
          },
        ],
        references: [
          { label: 'Simmel (1900)', citation: 'The Philosophy of Money. London: Routledge.' },
          { label: 'Frisby (2002)', citation: 'David Frisby, Georg Simmel (Key Sociologists). Routledge.' },
        ],
      },
    ],
  },
  {
    name: 'W. E. B. Du Bois',
    nameBn: 'ডব্লিউ. ই. বি. ডু বোয়াস',
    slug: 'web-du-bois',
    lifespan: '1868–1963',
    nationality: 'American',
    category: 'classical',
    tradition: 'Critical Race Sociology & Empirical Urban Studies',
    traditionBn: 'সমালোচনামূলক বর্ণ সমাজবিজ্ঞান ও নগর গবেষণা',
    eraLabel: 'Foundational American Sociology',
    summary:
      'Sociologist, historian, and civil rights scholar who pioneered empirical urban ethnography in The Philadelphia Negro and theorized double consciousness, racial capitalism, and the global color line.',
    summaryBn:
      'আমেরিকান সমাজবিজ্ঞানী ও নাগরিক অধিকার চিন্তাবিদ, যিনি প্রথম অভিজ্ঞতামূলক নগর জরিপ পরিচালনা করেন এবং "দ্বৈত চেতনা", "বর্ণরেখা" ও বর্ণভিত্তিক পুঁজিবাদ তত্ত্ব প্রণয়ন করেন।',
    notableWorks: [
      'The Philadelphia Negro / দ্য ফিলাডেলফিয়া নিগ্রো (1899)',
      'The Souls of Black Folk / দ্য সোলস অব ব্ল্যাক ফোক (1903)',
      'Black Reconstruction in America (1935)',
      'Dusk of Dawn (1940)',
    ],
    influencedBy: ['Max Weber', 'William James', 'Gustav von Schmoller'],
    keyQuote: 'The problem of the twentieth century is the problem of the color-line.',
    monogramMotif: 'double-vision',
    isCustom: false,
    topics: [
      {
        title: 'Double Consciousness',
        titleBn: 'দ্বৈত চেতনা',
        slug: 'double-consciousness',
        subtitle: 'Two-ness, self-perception, and racialized modernity',
        subtitleBn: 'বর্ণবৈষম্যমূলক সমাজে আত্মপরিচয়ের দ্বৈত সংকট',
        category: 'Sociology of Race & Identity',
        publishedYear: '1903',
        readingMinutes: 5,
        summary:
          'Du Bois formulated double consciousness to describe the internal tension of living within a racially stratified society—seeing oneself simultaneously through one’s own lived humanity and through the hostile gaze of a dominant world.',
        summaryBn:
          'ডু বোয়াস "দ্বৈত চেতনা" (Double Consciousness) বলতে বর্ণবাদী সমাজে বসবাসকারী মানুষের সেই মনস্তাত্ত্বিক দ্বন্দ্বকে বুঝিয়েছেন, যেখানে সে নিজেকে নিজের চোখে এবং প্রভাবশালী গোষ্ঠীর দৃষ্টিতে একসাথে দেখতে বাধ্য হয়।',
        keyConcepts: [
          'Double Consciousness',
          'Second-Sight',
          'The Veil',
          'Racialized Modernity',
        ],
        keyConceptsBn: [
          'দ্বৈত চেতনা',
          'দ্বিতীয় দৃষ্টি',
          'পর্দা বা ব্যবধান (The Veil)',
          'বর্ণভিত্তিক আধুনিকতা',
        ],
        keyTerms: [
          {
            en: 'Double Consciousness',
            bn: 'দ্বৈত চেতনা',
            explanationBn: 'নিজের সত্তা ও আধিপত্যশীল সমাজের দৃষ্টিভঙ্গির মধ্যকার দ্বৈত আত্ম-উপলব্ধি।',
          },
          {
            en: 'Second-Sight',
            bn: 'দ্বিতীয় দৃষ্টি',
            explanationBn: 'প্রান্তিক অবস্থানের কারণে সমাজের অন্তর্নিহিত বৈষম্য স্পষ্টভাবে দেখার বিশেষ অন্তর্দৃষ্টি।',
          },
        ],
        sections: [
          {
            heading: 'Origin in The Souls of Black Folk',
            headingBn: 'দ্য সোলস অব ব্ল্যাক ফোক গ্রন্থে উৎপত্তি',
            content:
              'In his 1903 masterwork, Du Bois examined the subjective and structural consequences of racial exclusion in the post-Reconstruction United States. Double consciousness names the fractured sense of always measuring one’s soul by the tape of a society that looks on with contempt and pity.',
            contentBn:
              '১৯০৩ সালে প্রকাশিত তাঁর কালজয়ী গ্রন্থে ডু বোয়াস বর্ণবাদের মনস্তাত্ত্বিক ও সামাজিক প্রভাব বিশ্লেষণ করেন। দ্বৈত চেতনা বলতে এমন এক খণ্ডিত অনুভূতিকে বোঝায়, যেখানে প্রান্তিক মানুষ সর্বদা আধিপত্যশীল সমাজের মাপকাঠিতে নিজেকে বিচার করতে বাধ্য হয় এবং নিজের ভেতরে দুইটি বিরোধী সত্তার টানাপোড়েন অনুভব করে।',
            quote: {
              text: 'One ever feels his two-ness,—an American, a Negro; two souls, two thoughts, two unreconciled strivings.',
              attribution: 'W. E. B. Du Bois, The Souls of Black Folk (1903)',
            },
          },
          {
            heading: 'Second-Sight as Epistemic Insight',
            headingBn: 'জ্ঞানতাত্ত্বিক অন্তর্দৃষ্টি হিসেবে "দ্বিতীয় দৃষ্টি"',
            content:
              'Far from being purely a burden, Du Bois showed that marginality produces "second-sight"—a critical vantage point that exposes contradictions between democratic ideals and racial hierarchy invisible to dominant groups.',
            contentBn:
              'ডু বোয়াস দেখান যে দ্বৈত চেতনা কেবল মানসিক বোঝা নয়, বরং এটি প্রান্তিক মানুষকে এক "দ্বিতীয় দৃষ্টি" (Second-Sight) দান করে—যার মাধ্যমে তারা গণতন্ত্রের আদর্শ ও বাস্তব বর্ণবৈষম্যের মধ্যকার অসঙ্গতিগুলো প্রভাবশালী গোষ্ঠীর চেয়েও স্পষ্টভাবে দেখতে পায়।',
          },
        ],
        references: [
          { label: 'Du Bois (1903)', citation: 'The Souls of Black Folk. Chicago: A. C. McClurg & Co.' },
          {
            label: 'Morris (2015)',
            citation: 'Aldon D. Morris, The Scholar Denied: W. E. B. Du Bois and the Birth of Modern Sociology. University of California Press.',
          },
        ],
      },
      {
        title: 'The Veil & the Color Line',
        titleBn: 'পর্দা ও বর্ণরেখা',
        slug: 'the-veil-and-color-line',
        subtitle: 'Structural segregation and empirical urban sociology',
        subtitleBn: 'কাঠামোগত বিচ্ছিন্নতা ও অভিজ্ঞতামূলক নগর সমাজবিজ্ঞান',
        category: 'Urban & Historical Sociology',
        publishedYear: '1899',
        readingMinutes: 5,
        summary:
          'Combining door-to-door surveys, spatial mapping, and historical political economy, Du Bois demonstrated that racial disparities in housing, health, and employment stem from institutional barriers rather than biological traits.',
        summaryBn:
          'বাড়ি বাড়ি জরিপ ও স্থানিক মানচিত্রায়নের মাধ্যমে ডু বোয়াস প্রমাণ করেন যে আবাসন, স্বাস্থ্য ও কর্মসংস্থানের বৈষম্য জৈবিক নয়, বরং প্রাতিষ্ঠানিক বর্ণবৈষম্যের ফল।',
        keyConcepts: [
          'Color Line',
          'The Veil',
          'Philadelphia Negro',
          'Empirical Urban Mapping',
        ],
        keyConceptsBn: ['বর্ণরেখা', 'সামাজিক পর্দা', 'ফিলাডেলফিয়া নিগ্রো', 'নগর মানচিত্রায়ন'],
        keyTerms: [
          {
            en: 'Color Line',
            bn: 'বর্ণরেখা',
            explanationBn: 'বৈশ্বিক ও জাতীয় পর্যায়ে বর্ণের ভিত্তিতে বিভক্ত সামাজিক ও অর্থনৈতিক স্তরবিন্যাস।',
          },
          {
            en: 'The Veil',
            bn: 'সামাজিক পর্দা',
            explanationBn: 'বর্ণবৈষম্যের অদৃশ্য দেয়াল যা মানুষের মধ্যে পারস্পরিক স্বীকৃতি আড়াল করে।',
          },
        ],
        sections: [
          {
            heading: 'Pioneering Empirical Urban Research',
            headingBn: 'অভিজ্ঞতামূলক নগর গবেষণার সূচনা',
            content:
              'In The Philadelphia Negro (1899), Du Bois conducted thousands of household interviews in Philadelphia’s Seventh Ward, producing detailed demographic maps, occupational tables, and neighborhood analyses years before the Chicago School institutionalized urban ethnography.',
            contentBn:
              '"দ্য ফিলাডেলফিয়া নিগ্রো" (১৮৯৯) গবেষণায় ডু বোয়াস ফিলাডেলফিয়া শহরের হাজার হাজার পরিবারের সাক্ষাৎকার গ্রহণ করেন এবং জনসংখ্যা, পেশা ও বাসস্থানের বিস্তারিত মানচিত্র তৈরি করেন—যা শিকাগো স্কুলের বহু আগেই আধুনিক অভিজ্ঞতামূলক নগর সমাজবিজ্ঞানের ভিত্তি গড়ে দেয়।',
          },
          {
            heading: 'The Color Line as Global Structure',
            headingBn: 'বৈশ্বিক কাঠামো হিসেবে বর্ণরেখা',
            content:
              'Du Bois linked domestic segregation to global colonialism and labor extraction. Through the metaphor of the Veil, he illustrated how structural separation obscures mutual recognition across racialized boundaries.',
            contentBn:
              'ডু বোয়াস আমেরিকার অভ্যন্তরীণ বর্ণবিভাজনকে বৈশ্বিক উপনিবেশবাদ ও শ্রম শোষণের সাথে যুক্ত করেন। "পর্দা" (The Veil) রূপকের মাধ্যমে তিনি দেখান কীভাবে কাঠামোগত বিভাজন মানুষের মধ্যে পারস্পরিক মানবিক স্বীকৃতিকে আড়াল করে রাখে।',
          },
        ],
        references: [
          {
            label: 'Du Bois (1899)',
            citation: 'The Philadelphia Negro: A Social Study. University of Pennsylvania Press.',
          },
        ],
      },
      {
        title: 'Racial Capitalism & Public Wage',
        titleBn: 'বর্ণভিত্তিক পুঁজিবাদ ও মনস্তাত্ত্বিক মজুরি',
        slug: 'racial-capitalism-and-public-wage',
        subtitle: 'Class solidarity, whiteness, and Black Reconstruction',
        subtitleBn: 'শ্রেণি সংহতি, বর্ণাধিপত্য ও পুনর্গঠন ইতিহাস',
        category: 'Historical Political Economy',
        publishedYear: '1935',
        readingMinutes: 4,
        summary:
          'In Black Reconstruction in America (1935), Du Bois revealed how racial division undermined interracial labor solidarity by offering poor white workers a "public and psychological wage" of status over Black laborers.',
        summaryBn:
          '"ব্ল্যাক রিকনস্ট্রাকশন" (১৯৩৫) গ্রন্থে ডু বোয়াস ব্যাখ্যা করেন কীভাবে বর্ণবৈষম্য শ্রমিক শ্রেণির ঐক্য ভেঙে দেয়—যেখানে শ্বেতাঙ্গ শ্রমিকরা কম মজুরির বিনিময়ে সামাজিক ও "মনস্তাত্ত্বিক মর্যাদা" লাভ করে।',
        keyConcepts: ['Psychological Wage', 'Black Reconstruction', 'Racial Capitalism', 'General Strike'],
        keyConceptsBn: ['মনস্তাত্ত্বিক মজুরি', 'ব্ল্যাক রিকনস্ট্রাকশন', 'বর্ণভিত্তিক পুঁজিবাদ', 'সাধারণ ধর্মঘট'],
        keyTerms: [
          {
            en: 'Public & Psychological Wage',
            bn: 'সামাজিক ও মনস্তাত্ত্বিক মজুরি',
            explanationBn: 'অর্থনৈতিকভাবে শোষিত হয়েও বর্ণগত উচ্চমর্যাদা ও নাগরিক অধিকার ভোগ করার সামাজিক সুবিধা।',
          },
          {
            en: 'Racial Capitalism',
            bn: 'বর্ণভিত্তিক পুঁজিবাদ',
            explanationBn: 'পুঁজি সঞ্চয়ের জন্য বর্ণগত শ্রেণিবিভাগ ও বৈষম্যকে কাঠামোগতভাবে ব্যবহার করা।',
          },
        ],
        sections: [
          {
            heading: 'Revising Reconstruction History',
            headingBn: 'পুনর্গঠন ইতিহাসের পুনর্পাঠ',
            content:
              'Challenging racist historiography of his era, Du Bois analyzed the American Civil War and Reconstruction through historical materialism and race theory, portraying enslaved workers’ collective refusal of labor as a decisive "general strike" that transformed democracy.',
            contentBn:
              'সমসাময়িক পক্ষপাতদুষ্ট ইতিহাসচর্চাকে চ্যালেঞ্জ করে ডু বোয়াস ঐতিহাসিক বস্তুবাদ ও বর্ণতত্ত্বের সমন্বয়ে গৃহযুদ্ধ ও পুনর্গঠন যুগ বিশ্লেষণ করেন। তিনি দেখান যে দাসশ্রমিকদের সম্মিলিত শ্রম-প্রত্যাখ্যান ছিল গণতন্ত্র প্রতিষ্ঠার এক নির্ণায়ক "সাধারণ ধর্মঘট"।',
          },
          {
            heading: 'The Psychological Wage of Whiteness',
            headingBn: 'বর্ণগত মর্যাদার মনস্তাত্ত্বিক মজুরি',
            content:
              'Du Bois explained why white and Black laborers failed to unite against economic exploitation: white workers were compensated with public deference, legal privileges, and access to civic spaces—a "public and psychological wage" that aligned them with elites rather than fellow workers.',
            contentBn:
              'অর্থনৈতিকভাবে শোষিত হওয়া সত্ত্বেও কেন শ্বেতাঙ্গ ও কৃষ্ণাঙ্গ শ্রমিকরা ঐক্যবদ্ধ হতে পারেনি, তার ব্যাখ্যায় ডু বোয়াস বলেন: শ্বেতাঙ্গ শ্রমিকদের কম আর্থিক মজুরির ক্ষতিপূরণ হিসেবে সমাজে মর্যাদা, আইনি সুবিধা ও নাগরিক অধিকারের একটি "মনস্তাত্ত্বিক মজুরি" দেওয়া হতো, যা শ্রেণি-সংহতি নষ্ট করত।',
          },
        ],
        references: [
          { label: 'Du Bois (1935)', citation: 'Black Reconstruction in America, 1860–1880. New York: Harcourt, Brace.' },
        ],
      },
    ],
  },
];
