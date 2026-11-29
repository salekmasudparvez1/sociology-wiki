import type { Thinker } from '../../shared/types.ts';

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
      'Philosopher, political economist, and foundational social theorist who analyzed capitalism through class relations, labor exploitation, and material history.',
    summaryBn:
      'জার্মান দার্শনিক, রাজনৈতিক অর্থনীতিবিদ ও সমাজবিজ্ঞানের অন্যতম ভিত্তিপ্রস্তর স্থাপনকারী, যিনি শ্রেণি সম্পর্ক, শ্রম শোষণ এবং বস্তুগত ইতিহাসের আলোকে পুঁজিবাদ বিশ্লেষণ করেছেন।',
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
        keyConcepts: ['Base and Superstructure', 'Forces of Production', 'Relations of Production', 'Dialectical Change'],
        keyConceptsBn: ['ভিত্তি ও উপরিকাঠামো', 'উৎপাদন শক্তি', 'উৎপাদন সম্পর্ক', 'দ্বান্দ্বিক পরিবর্তন'],
        keyTerms: [
          {
            en: 'Base and Superstructure',
            bn: 'ভিত্তি ও উপরিকাঠামো',
            explanationBn: 'সমাজের অর্থনৈতিক ভিত্তি (Base) রাষ্ট্র, আইন ও মতাদর্শের উপরিকাঠামোকে (Superstructure) গড়ে তোলে।',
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
            explanationBn: 'উৎপাদন শক্তি ও উৎপাদন সম্পর্কের ঐতিহাসিক সমন্বয় (যেমন: সামন্তবাদ বা পুঁজিবাদ)।',
          },
        ],
        sections: [
          {
            heading: 'Core Premise and Methodology',
            content:
              'Developed in collaboration with Friedrich Engels in The German Ideology (1846), historical materialism inverts Hegelian idealism. Rather than treating ideas, spirit, or abstract reason as the primary motor of history, Marx argues that human survival begins with material production. Before societies can pursue philosophy, law, or religion, they must produce food, shelter, and tools. The organization of this labor forms the foundational matrix upon which social life develops.',
            quote: {
              text: 'It is not the consciousness of men that determines their existence, but their social existence that determines their consciousness.',
              attribution: 'Karl Marx, Preface to A Contribution to the Critique of Political Economy (1859)',
            },
          },
          {
            heading: 'Base and Superstructure',
            content:
              'Marx models society through a two-tiered analytical metaphor. The economic base comprises the forces of production (technology, raw materials, labor skills) and the relations of production (property ownership and class hierarchies). Resting upon this base is the superstructure: the state, judiciary, education, religion, and dominant cultural norms. While the superstructure generally legitimizes and reproduces the economic base, Marxians also note reciprocal tensions when new productive technologies outgrow older legal and property forms.',
          },
          {
            heading: 'Modes of Production Across History',
            content:
              'Historical change proceeds through transitions between distinct modes of production—from primitive communalism and ancient slave societies to feudalism and industrial capitalism. Each epoch contains internal contradictions between emerging technological capacities and entrenched class privileges. When these contradictions sharpen into crisis, social revolutions reorganize ownership and inaugurate a new historical stage.',
          },
          {
            heading: 'Critiques and Contemporary Legacy',
            content:
              'Later sociologists—including Max Weber and Antonio Gramsci—challenged strict economic determinism by emphasizing the relative autonomy of culture, bureaucracy, and hegemony. Contemporary sociological theory continues to draw upon historical materialism to examine global supply chains, platform capitalism, and ecological crisis.',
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
        readingMinutes: 4,
        summary:
          'In the Economic and Philosophic Manuscripts of 1844, Marx explains how industrial wage labor separates workers from their products, creative activity, human essence, and fellow workers.',
        summaryBn:
          '১৮৪৪ সালের পাণ্ডুলিপিতে মার্ক্স ব্যাখ্যা করেন কীভাবে মজুরি-ভিত্তিক শিল্পশ্রম শ্রমিককে তার উৎপাদিত পণ্য, সৃজনশীল প্রক্রিয়া, মানবসত্তা ও সহকর্মীদের থেকে বিচ্ছিন্ন করে ফেলে।',
        keyConcepts: ['Species-Being', 'Product Estrangement', 'Commodification of Labor', 'Division of Labor'],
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
            content:
              'Drawing critically on Hegel and Ludwig Feuerbach, Marx transformed alienation from a purely theological or psychological concept into a structural diagnosis of capitalist work. In Feuerbach’s view, humanity projected its own powers onto religion; Marx argued that under wage labor, workers project their creative life-energy into commodities that subsequently confront them as hostile, external forces.',
          },
          {
            heading: 'Four Dimensions of Estrangement',
            content:
              'Marx identifies four interlocking dimensions of alienation. First, workers are alienated from the product of their labor, which belongs to the capitalist rather than the creator. Second, they are alienated from the act of production itself, reduced to repetitive, externally dictated motions. Third, workers are alienated from their species-being (Gattungswesen)—humanity’s capacity for free, purposeful, creative activity. Fourth, competition in the labor market alienates workers from one another.',
            quote: {
              text: 'The worker becomes all the poorer the more wealth he produces, the more his production increases in power and size.',
              attribution: 'Karl Marx, Economic and Philosophic Manuscripts of 1844',
            },
          },
          {
            heading: 'Relevance to Modern Work',
            content:
              'Sociologists of work—from Harry Braverman’s study of deskilling to contemporary research on algorithmic management and gig-economy surveillance—use Marx’s framework to analyze burnout, fragmented tasks, and loss of workplace autonomy.',
          },
        ],
        references: [
          { label: 'Marx (1844)', citation: 'Economic and Philosophic Manuscripts of 1844. Moscow: Foreign Languages Publishing House.' },
          { label: 'Ollman (1971)', citation: 'Bertell Ollman, Alienation: Marx’s Conception of Man in Capitalist Society. Cambridge University Press.' },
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
        readingMinutes: 4,
        summary:
          'Marx argues that capitalist profit originates in surplus value—the difference between the value workers create and the wages required to reproduce their labor power—generating structural conflict between classes.',
        summaryBn:
          'মার্ক্স দেখান যে পুঁজিবাদী মুনাফার উৎস হলো উদ্বৃত্ত মূল্য—শ্রমিকের সৃষ্ট মূল্য এবং তার মজুরির মধ্যকার পার্থক্য—যা বুর্জোয়া ও সর্বহারা শ্রেণির মধ্যে কাঠামোগত দ্বন্দ্ব সৃষ্টি করে।',
        keyConcepts: ['Bourgeoisie & Proletariat', 'Labor Power', 'Surplus Value', 'Class Consciousness'],
        keyConceptsBn: ['বুর্জোয়া ও সর্বহারা', 'শ্রমশক্তি', 'উদ্বৃত্ত মূল্য', 'শ্রেণি চেতনা'],
        keyTerms: [
          { en: 'Bourgeoisie', bn: 'বুর্জোয়া শ্রেণি', explanationBn: 'উৎপাদনের উপায় ও পুঁজির মালিক শ্রেণি।' },
          { en: 'Proletariat', bn: 'সর্বহারা শ্রেণি', explanationBn: 'মজুরির বিনিময়ে শ্রম বিক্রি করে জীবিকা নির্বাহকারী শ্রমিক শ্রেণি।' },
          { en: 'Surplus Value', bn: 'উদ্বৃত্ত মূল্য', explanationBn: 'শ্রমিকের মজুরির চেয়ে অতিরিক্ত উৎপাদিত মূল্য যা পুঁজিপতি আত্মসাৎ করে।' },
          { en: 'Class Consciousness', bn: 'শ্রেণি চেতনা', explanationBn: 'নিজ শ্রেণির অভিন্ন স্বার্থ ও ঐতিহাসিক অবস্থান সম্পর্কে সচেতনতা।' },
        ],
        sections: [
          {
            heading: 'Class Structure in Industrial Society',
            content:
              'In Marx’s sociology, social class is defined objectively by relationship to the means of production rather than income brackets or lifestyle. Modern capitalism polarizes society primarily into the bourgeoisie, who own productive capital, and the proletariat, who own only their capacity to work and must sell labor power for wages.',
          },
          {
            heading: 'The Mechanism of Surplus Value',
            content:
              'In Das Kapital (1867), Marx distinguishes between labor and labor power. A worker’s wage reflects the cost of sustaining their ability to work (food, housing, training), which may be covered in the first half of a working day. The remaining hours produce surplus value appropriated by the owner of capital—not through market fraud, but through legal exchange within unequal property relations.',
          },
          {
            heading: 'From Class-in-Itself to Class-for-Itself',
            content:
              'Objective shared economic position (Klasse an sich) does not automatically produce collective political action. Only through shared struggle, communication, and critique of ideology do workers develop class consciousness (Klasse für sich), transforming latent structural tension into organized social change.',
          },
        ],
        references: [
          { label: 'Marx (1867)', citation: 'Capital: A Critique of Political Economy, Vol. 1. Hamburg: Verlag von Otto Meissner.' },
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
      'Principal architect of sociology as an autonomous academic discipline, emphasizing collective consciousness, moral integration, and empirical study of social facts.',
    summaryBn:
      'সমাজবিজ্ঞানকে স্বতন্ত্র একাডেমিক শাখা হিসেবে প্রতিষ্ঠার প্রধান রূপকার, যিনি সমষ্টিগত চেতনা, নৈতিক সংহতি এবং সামাজিক তথ্যের (Social Facts) অভিজ্ঞতামূলক গবেষণায় গুরুত্ব দিয়েছেন।',
    notableWorks: [
      'The Division of Labour in Society / সমাজে শ্রমবিভাজন (1893)',
      'The Rules of Sociological Method / সমাজতাত্ত্বিক পদ্ধতির নিয়মাবলি (1895)',
      'Suicide / আত্মহত্যা (1897)',
      'The Elementary Forms of the Religious Life / ধর্মীয় জীবনের প্রাথমিক রূপ (1912)',
    ],
    influencedBy: ['Auguste Comte', 'Montesquieu', 'Herbert Spencer'],
    keyQuote: 'A social fact is recognizable by the power of external coercion which it exercises or is capable of exercising over individuals.',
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
        readingMinutes: 4,
        summary:
          'Durkheim established sociology’s disciplinary boundaries by defining social facts—norms, institutions, legal codes, and shared beliefs—as objective realities external to and coercive over individual minds.',
        summaryBn:
          'ডুর্খেইম সমাজবিজ্ঞানের সীমারেখা নির্ধারণ করেন "সামাজিক তথ্য" (Social Facts) ধারণার মাধ্যমে—যা ব্যক্তির মনের বাইরে অবস্থিত এবং ব্যক্তির আচরণের ওপর বাহ্যিক চাপ প্রয়োগ করে।',
        keyConcepts: ['Social Facts', 'Sui Generis Reality', 'Collective Consciousness', 'Empirical Positivism'],
        keyConceptsBn: ['সামাজিক তথ্য', 'স্বতন্ত্র বাস্তবতা', 'সমষ্টিগত চেতনা', 'দৃষ্টবাদী গবেষণা'],
        keyTerms: [
          { en: 'Social Facts', bn: 'সামাজিক তথ্য', explanationBn: 'সমাজের প্রথা, আইন, ভাষা ও বিশ্বাস যা ব্যক্তির ওপর বাহ্যিক ও বাধ্যতামূলক প্রভাব ফেলে।' },
          { en: 'Collective Consciousness', bn: 'সমষ্টিগত চেতনা', explanationBn: 'সমাজের সদস্যদের মধ্যে প্রচলিত অভিন্ন বিশ্বাস ও নৈতিক অনুভূতির সমষ্টি।' },
          { en: 'Sui Generis', bn: 'স্বতন্ত্র ও অদ্বিতীয়', explanationBn: 'সমাজ কেবল ব্যক্তির সমষ্টি নয়, বরং নিজস্ব বৈশিষ্ট্যসম্পন্ন স্বতন্ত্র এক বাস্তবতা।' },
        ],
        sections: [
          {
            heading: 'Defining Social Facts',
            content:
              'In The Rules of Sociological Method (1895), Durkheim argued that sociology cannot be reduced to biology or individual psychology. Language, currency, religious rituals, and moral obligations exist prior to any single person’s birth and persist after their death. Because they exert external constraint when resisted, social facts possess an objective reality of their own.',
            quote: {
              text: 'The first and most fundamental rule is: Consider social facts as things.',
              attribution: 'Émile Durkheim, The Rules of Sociological Method (1895)',
            },
          },
          {
            heading: 'Methodological Rules',
            content:
              'To study social facts scientifically, Durkheim urged researchers to eradicate preconceptions, define phenomena by observable external characteristics, and explain social facts exclusively through other social facts—never by reducing collective patterns to individual temperament.',
          },
          {
            heading: 'Enduring Influence',
            content:
              'Durkheim’s insistence on statistical regularity and institutional analysis laid the groundwork for quantitative sociology, organizational theory, and institutionalism.',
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
        readingMinutes: 4,
        summary:
          'In The Division of Labour in Society, Durkheim contrasted traditional cohesion based on shared likeness (mechanical solidarity) with modern cohesion forged through functional interdependence (organic solidarity).',
        summaryBn:
          'ডুর্খেইম ঐতিহ্যবাহী সমাজের সাদৃশ্য-ভিত্তিক যান্ত্রিক সংহতি এবং আধুনিক শিল্পসমাজের পারস্পরিক নির্ভরতা-ভিত্তিক জৈবিক সংহতির মধ্যে তুলনা করেছেন।',
        keyConcepts: ['Mechanical Solidarity', 'Organic Solidarity', 'Repressive vs. Restitutive Law', 'Dynamic Density'],
        keyConceptsBn: ['যান্ত্রিক সংহতি', 'জৈবিক সংহতি', 'দমনমূলক ও পুনরুদ্ধারমূলক আইন', 'গতিশীল ঘনত্ব'],
        keyTerms: [
          { en: 'Mechanical Solidarity', bn: 'যান্ত্রিক সংহতি', explanationBn: 'ঐতিহ্যবাহী সমাজে অভিন্ন বিশ্বাস ও একই ধরনের কাজের মাধ্যমে গড়ে ওঠা ঐক্য।' },
          { en: 'Organic Solidarity', bn: 'জৈবিক সংহতি', explanationBn: 'আধুনিক সমাজে বিশেষায়িত শ্রমবিভাজন ও পারস্পরিক নির্ভরতার মাধ্যমে সৃষ্ট সংহতি।' },
          { en: 'Repressive Law', bn: 'দমনমূলক আইন', explanationBn: 'অপরাধের বিরুদ্ধে কঠোর শাস্তিমূলক আইন, যা যান্ত্রিক সংহতির বৈশিষ্ট্য।' },
        ],
        sections: [
          {
            heading: 'Two Forms of Social Cohesion',
            content:
              'Durkheim posed a central question of modernity: as societies grow more specialized and individualistic, why do they not disintegrate? He argued that cohesion does not disappear; rather, its basis shifts. Traditional, small-scale societies rely on mechanical solidarity, where individuals perform similar tasks and share intense, uniform religious and moral beliefs.',
          },
          {
            heading: 'Organic Solidarity and Legal Systems',
            content:
              'In modern industrial societies, specialized division of labor creates organic solidarity—analogous to organs in a living body. People differ in occupation and belief, yet depend intensely upon one another’s specialized roles. Durkheim measured this shift empirically through law: mechanical societies rely on repressive, punitive law to defend sacred norms, whereas organic societies expand restitutive law (contracts, commercial regulation) to restore disrupted cooperation.',
          },
          {
            heading: 'Pathological Divisions of Labor',
            content:
              'Durkheim warned that specialization only produces solidarity when regulated by fair norms. Rapid economic upheaval or forced inequality creates anomic or forced divisions of labor that erode social trust.',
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
        keyConceptsBn: ['অ্যানোমি / আদর্শহীনতা', 'আত্মকেন্দ্রিক আত্মহত্যা', 'পরার্থপর আত্মহত্যা', 'নিয়তিবাদী আত্মহত্যা'],
        keyTerms: [
          { en: 'Anomie', bn: 'অ্যানোমি (আদর্শহীনতা)', explanationBn: 'দ্রুত সামাজিক বা অর্থনৈতিক পরিবর্তনের ফলে প্রচলিত নৈতিক নিয়ম ভেঙে পড়া।' },
          { en: 'Social Integration', bn: 'সামাজিক সংহতি', explanationBn: 'ব্যক্তি তার গোষ্ঠী বা সমাজের সাথে কতটা দৃঢ়ভাবে যুক্ত।' },
          { en: 'Egoistic Suicide', bn: 'আত্মকেন্দ্রিক আত্মহত্যা', explanationBn: 'সামাজিক বন্ধন দুর্বল হয়ে পড়লে বিচ্ছিন্নতাবোধ থেকে সৃষ্ট আত্মহত্যা।' },
        ],
        sections: [
          {
            heading: 'Integration and Regulation',
            content:
              'Durkheim analyzed European mortality records across religious groups, marital statuses, and economic cycles. He identified two independent social axes: integration (how strongly individuals feel bound to a community) and regulation (how clearly social norms guide desires and expectations).',
          },
          {
            heading: 'Four Sociological Types',
            content:
              'Too little integration yields egoistic suicide, marked by isolation and weakened communal ties. Excessive integration produces altruistic suicide, where individuals sacrifice life for collective duty. Insufficient regulation produces anomic suicide during sudden economic booms or crashes when old norms collapse and aspirations become boundless. Conversely, excessive, oppressive regulation yields fatalistic suicide.',
            quote: {
              text: 'No living being can be happy or even exist unless his needs are sufficiently proportioned to his means.',
              attribution: 'Émile Durkheim, Suicide (1897)',
            },
          },
          {
            heading: 'Legacy in Criminology and Public Health',
            content:
              'Robert K. Merton later adapted Durkheim’s concept of anomie into strain theory, linking structural gaps between cultural goals and institutional means to deviance and innovation.',
          },
        ],
        references: [
          { label: 'Durkheim (1897)', citation: 'Suicide: A Study in Sociology. Paris: Félix Alcan.' },
          { label: 'Merton (1938)', citation: 'Robert K. Merton, "Social Structure and Anomie," American Sociological Review.' },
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
      'Founding figure of interpretive sociology who examined how cultural meanings, religious ethics, bureaucracy, and rationalization reshape modern institutional life.',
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
        readingMinutes: 4,
        summary:
          'Weber traced how modern Western societies increasingly replace tradition, magic, and personal loyalty with calculable rules, efficiency, and bureaucratic administration—trapping human agency in an "iron cage."',
        summaryBn:
          'ওয়েবার বিশ্লেষণ করেছেন কীভাবে আধুনিক সমাজ ঐতিহ্য ও আবেগের পরিবর্তে হিসাব-নিকাশ, দক্ষতা ও আমলাতান্ত্রিক নিয়মকানুনকে প্রাধান্য দিয়ে মানুষকে এক "লৌহ খাঁচায়" আবদ্ধ করে।',
        keyConcepts: ['Rationalization', 'Disenchantment (Entzauberung)', 'Bureaucracy', 'Instrumental Rationality'],
        keyConceptsBn: ['যৌক্তিকীকরণ', 'বিশ্বের মোহভঙ্গ', 'আমলাতন্ত্র', 'উপকরণগত যুক্তি'],
        keyTerms: [
          { en: 'Iron Cage', bn: 'লৌহ খাঁচা', explanationBn: 'আমলাতান্ত্রিক ও পুঁজিবাদী নিয়মকানুনের কঠোর কাঠামো যা মানুষের স্বাধীনতাকে সংকুচিত করে।' },
          { en: 'Rationalization', bn: 'যৌক্তিকীকরণ', explanationBn: 'ঐতিহ্য ও বিশ্বাসের বদলে বৈজ্ঞানিক হিসাব ও দক্ষতার ভিত্তিতে সমাজ পরিচালনা।' },
          { en: 'Bureaucracy', bn: 'আমলাতন্ত্র', explanationBn: 'লিখিত বিধি, পদসোপান ও নৈর্ব্যক্তিক নিয়মের ওপর ভিত্তি করে গঠিত আধুনিক প্রশাসন।' },
        ],
        sections: [
          {
            heading: 'From Enchantment to Calculability',
            content:
              'Unlike Marx, who centered class exploitation, Weber viewed rationalization as the overarching trajectory of modernity. Through science, accounting, and legal codification, human beings came to assume that all things could, in principle, be mastered by calculation—a process Weber termed the disenchantment of the world.',
          },
          {
            heading: 'Bureaucratic Efficiency and Constraint',
            content:
              'Bureaucracy exemplifies formal rationality: written rules, hierarchical offices, specialized training, and impersonal decision-making. While technically superior in speed and predictability, bureaucratic systems gradually subordinate substantive human values—freedom, spontaneity, moral judgment—to procedural compliance.',
            quote: {
              text: 'Specialists without spirit, sensualists without heart; this nullity imagines that it has attained a level of civilization never before achieved.',
              attribution: 'Max Weber, The Protestant Ethic and the Spirit of Capitalism (1905)',
            },
          },
          {
            heading: 'Contemporary Applications',
            content:
              'George Ritzer’s thesis on "McDonaldization" and critical studies of algorithmic metrics extend Weber’s iron cage into modern logistics, higher education, and healthcare.',
          },
        ],
        references: [
          { label: 'Weber (1905)', citation: 'The Protestant Ethic and the Spirit of Capitalism. Translated by Talcott Parsons.' },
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
        readingMinutes: 4,
        summary:
          'Weber distinguished raw power from legitimate authority (Herrschaft), identifying three ideal types through which rulers secure voluntary obedience: tradition, charisma, and rational-legal rules.',
        summaryBn:
          'ওয়েবার নিছক ক্ষমতা (Power) থেকে বৈধ কর্তৃত্বকে (Authority) আলাদা করে তিনটি আদর্শ রূপ চিহ্নিত করেন: ঐতিহ্যগত, সম্মোহনী (ক্যারিশম্যাটিক) এবং যুক্তি-আইনি কর্তৃত্ব।',
        keyConcepts: ['Legitimate Authority', 'Traditional Authority', 'Charismatic Authority', 'Rational-Legal Authority'],
        keyConceptsBn: ['বৈধ কর্তৃত্ব', 'ঐতিহ্যগত কর্তৃত্ব', 'ক্যারিশম্যাটিক কর্তৃত্ব', 'যুক্তি-আইনি কর্তৃত্ব'],
        keyTerms: [
          { en: 'Traditional Authority', bn: 'ঐতিহ্যগত কর্তৃত্ব', explanationBn: 'চিরন্তন প্রথা ও বংশানুক্রমিক মর্যাদার ওপর প্রতিষ্ঠিত শাসন।' },
          { en: 'Charismatic Authority', bn: 'সম্মোহনী (ক্যারিশম্যাটিক) কর্তৃত্ব', explanationBn: 'কোনো নেতার অসাধারণ ব্যক্তিগত গুণাবলি বা বীরত্বের প্রতি অনুগত্য।' },
          { en: 'Rational-Legal Authority', bn: 'যুক্তি-আইনি কর্তৃত্ব', explanationBn: 'সংবিধান, বিধিবদ্ধ আইন ও প্রাতিষ্ঠানিক পদের বৈধতার ওপর নির্ভরশীল কর্তৃত্ব।' },
        ],
        sections: [
          {
            heading: 'Power versus Legitimate Domination',
            content:
              'Power is the capacity to impose one’s will even against resistance, whereas authority requires a belief in legitimacy by the governed. Using his method of ideal types, Weber constructed three analytical models to compare political and organizational regimes across history.',
          },
          {
            heading: 'The Tripartite Typology',
            content:
              'Traditional authority rests on the sanctity of immemorial customs and inherited status, as in monarchies or patriarchal households. Charismatic authority derives from devotion to the extraordinary personal heroism or sanctity of an individual leader—inherently revolutionary yet unstable. Rational-legal authority rests on impersonal constitutions, statutes, and appointed offices.',
          },
          {
            heading: 'Routinization of Charisma',
            content:
              'Because charismatic movements depend on a single founder, they inevitably face succession crises. Over time, charisma becomes routinized into either traditional rituals or rational-legal institutions.',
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
        readingMinutes: 4,
        summary:
          'Weber demonstrated how Calvinist doctrines of predestination and worldly calling cultivated disciplined saving, systematic work, and reinvestment—providing an ethical spark for modern rational capitalism.',
        summaryBn:
          'ওয়েবার দেখান কীভাবে ক্যালভিনবাদী ধর্মীয় বিশ্বাস, কঠোর পরিশ্রমকে ঈশ্বরের আহ্বান (Calling) হিসেবে দেখা এবং মিতব্যয়িতা আধুনিক পুঁজিবাদের বিকাশে সহায়ক ভূমিকা রেখেছিল।',
        keyConcepts: ['The Calling (Beruf)', 'Predestination', 'This-Worldly Asceticism', 'Elective Affinity'],
        keyConceptsBn: ['পেশাগত আহ্বান', 'পূর্বনির্ধারণবাদ', 'জাগতিক সংযম', 'নির্বাচনী সাদৃশ্য'],
        keyTerms: [
          { en: 'The Calling (Beruf)', bn: 'পেশাগত আহ্বান', explanationBn: 'দৈনন্দিন কর্ম ও পেশাকে ঈশ্বর-প্রদত্ত নৈতিক দায়িত্ব হিসেবে বিবেচনা।' },
          { en: 'Predestination', bn: 'পূর্বনির্ধারণবাদ', explanationBn: 'ক্যালভিনবাদের মতবাদ যেখানে মানুষের মুক্তি আগে থেকেই নির্ধারিত বলে মনে করা হয়।' },
        ],
        sections: [
          {
            heading: 'Culture and Economic Action',
            content:
              'In contrast to crude materialism, Weber asked why rational industrial capitalism emerged in early modern Western Europe rather than equally wealthy civilizations. He observed an "elective affinity" between Protestant commercial regions and capitalist enterprise.',
          },
          {
            heading: 'Anxiety of Salvation and Worldly Calling',
            content:
              'Martin Luther framed everyday labor as a divine calling (Beruf). Later, John Calvin’s doctrine of predestination created intense psychological anxiety among believers seeking signs of divine grace. Systematic diligence, avoidance of luxury, and reinvestment of profits became outward disciplines of an upright life.',
          },
          {
            heading: 'Autonomous Capitalism',
            content:
              'Once industrial capitalism matured into a self-reinforcing market system, it shed its religious scaffolding. Modern individuals work within the economic order by structural compulsion rather than ascetic devotion.',
          },
        ],
        references: [
          { label: 'Weber (1905)', citation: 'The Protestant Ethic and the Spirit of Capitalism. London: Allen & Unwin.' },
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
      'Coined the term "sociology" and formulated positivism, proposing that human knowledge and social order evolve through empirical scientific laws.',
    summaryBn:
      'যিনি প্রথম "Sociology" (সমাজবিজ্ঞান) শব্দটি প্রবর্তন করেন এবং দৃষ্টবাদী দর্শনের মাধ্যমে বৈজ্ঞানিক নিয়মে সমাজ অধ্যয়নের ভিত্তি স্থাপন করেন।',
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
        readingMinutes: 4,
        summary:
          'Comte proposed that human intellect and social organization progress sequentially through three historical stages: theological explanation, metaphysical abstraction, and scientific positivism.',
        summaryBn:
          'কোঁতের মতে মানবজ্ঞান ও সমাজ ধারাবাহিকভাবে তিনটি স্তরের মধ্য দিয়ে বিকশিত হয়: ধর্মতাত্ত্বিক স্তর, অধিবিদ্যক বা বিমূর্ত স্তর এবং বৈজ্ঞানিক বা দৃষ্টবাদী স্তর।',
        keyConcepts: ['Theological Stage', 'Metaphysical Stage', 'Positive Stage', 'Hierarchy of Sciences'],
        keyConceptsBn: ['ধর্মতাত্ত্বিক স্তর', 'অধিবিদ্যক স্তর', 'দৃষ্টবাদী স্তর', 'বিজ্ঞানের ক্রমবিন্যাস'],
        keyTerms: [
          { en: 'Theological Stage', bn: 'ধর্মতাত্ত্বিক স্তর', explanationBn: 'প্রাকৃতিক ও সামাজিক ঘটনাকে অতিপ্রাকৃত শক্তির ফল হিসেবে ব্যাখ্যার যুগ।' },
          { en: 'Metaphysical Stage', bn: 'অধিবিদ্যক স্তর', explanationBn: 'বিমূর্ত দার্শনিক সত্তা বা প্রাকৃতিক নিয়মের মাধ্যমে জগতকে বোঝার পর্যায়।' },
          { en: 'Positive Stage', bn: 'দৃষ্টবাদী স্তর', explanationBn: 'পর্যবেক্ষণ ও বৈজ্ঞানিক পরীক্ষার মাধ্যমে কার্যকারণ সূত্র আবিষ্কারের যুগ।' },
        ],
        sections: [
          {
            heading: 'Intellectual Evolution and Social Order',
            content:
              'Writing amid the post-revolutionary turbulence of early nineteenth-century France, Comte sought a stable intellectual foundation for modern society. He argued that crises persist when older ways of thinking coexist uneasily with new industrial realities.',
          },
          {
            heading: 'The Three Stages Explained',
            content:
              'In the theological stage, phenomena are attributed to supernatural deities and spirits—progressing from fetishism to polytheism and monotheism. In the metaphysical stage, supernatural beings are replaced by abstract essences such as "Nature," "vital force," or natural rights. Finally, the positive stage abandons quests for ultimate origins and instead discovers invariable laws connecting observable phenomena.',
          },
          {
            heading: 'Critical Assessment',
            content:
              'Modern sociology rejects Comte’s unilinear evolutionary determinism, yet his insistence on empirical observation and systematic social inquiry remains central to the discipline’s institutional birth.',
          },
        ],
        references: [
          { label: 'Comte (1830)', citation: 'Cours de Philosophie Positive. Paris: Bachelier.' },
        ],
      },
      {
        title: 'Positivism & Social Physics',
        titleBn: 'দৃষ্টবাদ ও সামাজিক পদার্থবিজ্ঞান',
        slug: 'positivism-and-social-physics',
        subtitle: 'Social statics, social dynamics, and empirical sociology',
        subtitleBn: 'সামাজিক স্থিতিশীলতা, সামাজিক গতিশীলতা ও দৃষ্টবাদ',
        category: 'Epistemology',
        publishedYear: '1839',
        readingMinutes: 3,
        summary:
          'Comte positioned sociology at the apex of the sciences, dividing it into social statics (conditions of order) and social dynamics (laws of historical progress).',
        summaryBn:
          'কোঁত সমাজবিজ্ঞানকে সকল বিজ্ঞানের শীর্ষে স্থান দেন এবং একে সামাজিক স্থিতিশীলতা (শৃঙ্খলা) ও সামাজিক গতিশীলতা (প্রগতি) এই দুই ভাগে বিভক্ত করেন।',
        keyConcepts: ['Social Statics', 'Social Dynamics', 'Positivism', 'Queen of Sciences'],
        keyConceptsBn: ['সামাজিক স্থিতিশীলতা', 'সামাজিক গতিশীলতা', 'দৃষ্টবাদ', 'বিজ্ঞানের রানি'],
        keyTerms: [
          { en: 'Positivism', bn: 'দৃষ্টবাদ', explanationBn: 'ইন্দ্রিয়গ্রাহ্য অভিজ্ঞতা ও বৈজ্ঞানিক পদ্ধতিতে প্রাপ্ত জ্ঞানই প্রকৃত জ্ঞান।' },
          { en: 'Social Statics', bn: 'সামাজিক স্থিতিশীলতা', explanationBn: 'সমাজের প্রতিষ্ঠানগুলোর পারস্পরিক সম্পর্ক ও শৃঙ্খলা বজায় রাখার প্রক্রিয়া।' },
          { en: 'Social Dynamics', bn: 'সামাজিক গতিশীলতা', explanationBn: 'সমাজের ঐতিহাসিক পরিবর্তন ও প্রগতির নিয়মাবলি।' },
        ],
        sections: [
          {
            heading: 'Birth of the Term Sociology',
            content:
              'Initially naming the new field "social physics," Comte coined "sociology" in 1839 to distinguish empirical study of society from Belgian statistician Adolphe Quetelet’s demographic work. Placed atop mathematics, astronomy, physics, chemistry, and biology, sociology synthesizes the most complex domain of reality.',
          },
          {
            heading: 'Statics and Dynamics',
            content:
              'Social statics investigates how institutions—family, language, division of labor, and moral consensus—maintain coherence at a given moment. Social dynamics examines how societies transform over time without losing structural continuity.',
          },
        ],
        references: [
          { label: 'Comte (1851)', citation: 'System of Positive Polity. London: Longmans, Green.' },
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
      'Pioneer of micro-sociology who analyzed how urban density, money economies, and geometric social forms shape modern individuality and everyday interaction.',
    summaryBn:
      'ক্ষুদ্র-সমাজবিজ্ঞানের পথিকৃৎ, যিনি বিশ্লেষণ করেছেন কীভাবে নগরায়ন, অর্থনৈতিক লেনদেন এবং সামাজিক সম্পর্কের আঙ্গিক আধুনিক ব্যক্তিত্বকে গড়ে তোলে।',
    notableWorks: [
      'The Philosophy of Money / অর্থের দর্শন (1900)',
      'The Metropolis and Mental Life / মহানগর ও মানসিক জীবন (1903)',
      'Soziologie / সমাজবিজ্ঞান (1908)',
      'Conflict and the Web of Group-Affiliations (1955)',
    ],
    influencedBy: ['Immanuel Kant', 'Herbert Spencer'],
    keyQuote: 'The deepest problems of modern life derive from the claim of the individual to preserve the autonomy and individuality of his existence.',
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
        readingMinutes: 4,
        summary:
          'Simmel analyzed how the rapid tempo and monetary abstraction of modern cities reshape human perception, producing intellectual detachment alongside unprecedented personal freedom.',
        summaryBn:
          'সিমেল দেখিয়েছেন আধুনিক মহানগরের দ্রুতগতি ও অর্থনির্ভর জীবন মানুষের মানসিকতায় বুদ্ধিবৃত্তিক নির্লিপ্ততা (Blasé attitude) তৈরি করলেও ব্যক্তিস্বাধীনতা বৃদ্ধি করে।',
        keyConcepts: ['Blasé Attitude', 'Intensification of Nervous Life', 'Money Economy', 'Reserve'],
        keyConceptsBn: ['ব্লাজে বা উদাসীন মনোভাব', 'স্নায়বিক উদ্দীপনা', 'অর্থনীতি ও হিসাব', 'মানসিক দূরত্ব'],
        keyTerms: [
          { en: 'Blasé Attitude', bn: 'ব্লাজে (উদাসীন) মনোভাব', explanationBn: 'নগর জীবনের অতিরিক্ত উদ্দীপনার বিরুদ্ধে মানুষের মানসিক প্রতিরক্ষামূলক নির্লিপ্ততা।' },
          { en: 'Money Economy', bn: 'মুদ্রা অর্থনীতি', explanationBn: 'ব্যক্তিগত সম্পর্কের পরিবর্তে নৈর্ব্যক্তিক অর্থমূল্যে বিনিময় ব্যবস্থা।' },
        ],
        sections: [
          {
            heading: 'Urban Stimuli and Psychological Defense',
            content:
              'Moving from rural villages to industrial metropolises exposes individuals to a relentless barrage of sights, encounters, and schedules. To protect emotional equilibrium, urbanites react with intellect rather than deep feeling, developing a cool, calculating buffer against constant change.',
          },
          {
            heading: 'The Blasé Outlook and Individuality',
            content:
              'Continuous overstimulation dulls sensitivity to distinctions, yielding the blasé attitude—a protective indifference in which things appear uniformly gray and transactional. Yet this very impersonality frees individuals from stifling small-town surveillance, allowing subcultures and personal expression to flourish.',
          },
        ],
        references: [
          { label: 'Simmel (1903)', citation: 'The Metropolis and Mental Life, in The Sociology of Georg Simmel (ed. Kurt H. Wolff).' },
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
        readingMinutes: 4,
        summary:
          'Simmel argued that sociology should abstract recurring forms of interaction—such as conflict, secrecy, triad dynamics, and the social figure of the stranger—from their varied historical contents.',
        summaryBn:
          'সিমেলের মতে সমাজবিজ্ঞানের কাজ হলো সামাজিক মিথস্ক্রিয়ার পুনরাবৃত্ত আঙ্গিকগুলো—যেমন দ্বন্দ্ব, গোপনীয়তা, দ্বৈত ও ত্রৈয়িক সম্পর্ক এবং "আগন্তুক"—বিশ্লেষণ করা।',
        keyConcepts: ['The Stranger', 'Dyad & Triad', 'Sociation (Vergesellschaftung)', 'Social Distance'],
        keyConceptsBn: ['আগন্তুক (The Stranger)', 'দ্বৈত ও ত্রৈয়িক গোষ্ঠী', 'সামাজিকীকরণ', 'সামাজিক দূরত্ব'],
        keyTerms: [
          { en: 'The Stranger', bn: 'আগন্তুক', explanationBn: 'যে ব্যক্তি আজ এসে আগামীকালও থেকে যায়—একইসাথে সমাজের ভেতরের ও বাইরের অবস্থান।' },
          { en: 'Dyad & Triad', bn: 'দ্বৈত ও ত্রৈয়িক সম্পর্ক', explanationBn: 'দুজন ও তিনজন সদস্যের গোষ্ঠীর মধ্যকার কাঠামোগত ক্ষমতার পার্থক্য।' },
        ],
        sections: [
          {
            heading: 'Geometry of Social Life',
            content:
              'In Simmel’s formal sociology, the shift from a two-person dyad to a three-person triad fundamentally alters human relations: coalitions, mediation, and divide-and-rule become structurally possible regardless of whether the group is a family, parliament, or business.',
          },
          {
            heading: 'The Figure of the Stranger',
            content:
              'The stranger is not a wanderer who comes today and leaves tomorrow, but the person who comes today and stays tomorrow. Simultaneously near and far, the stranger is often entrusted with confidential secrets or impartial judgment precisely because they are not bound by local kinship loyalties.',
          },
        ],
        references: [
          { label: 'Simmel (1908)', citation: 'Soziologie: Untersuchungen über die Formen der Vergesellschaftung. Leipzig: Duncker & Humblot.' },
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
      'Sociologist, historian, and civil rights scholar who pioneered empirical urban ethnography in The Philadelphia Negro and theorized double consciousness and the global color line.',
    summaryBn:
      'আমেরিকান সমাজবিজ্ঞানী ও নাগরিক অধিকার চিন্তাবিদ, যিনি প্রথম অভিজ্ঞতামূলক নগর জরিপ পরিচালনা করেন এবং "দ্বৈত চেতনা" ও "বর্ণরেখা" তত্ত্ব প্রণয়ন করেন।',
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
        readingMinutes: 4,
        summary:
          'Du Bois formulated double consciousness to describe the internal tension of living within a racially stratified society—seeing oneself simultaneously through one’s own lived humanity and through the hostile gaze of a dominant world.',
        summaryBn:
          'ডু বোয়াস "দ্বৈত চেতনা" (Double Consciousness) বলতে বর্ণবাদী সমাজে বসবাসকারী মানুষের সেই মনস্তাত্ত্বিক দ্বন্দ্বকে বুঝিয়েছেন, যেখানে সে নিজেকে নিজের চোখে এবং প্রভাবশালী গোষ্ঠীর দৃষ্টিতে একসাথে দেখতে বাধ্য হয়।',
        keyConcepts: ['Double Consciousness', 'Second-Sight', 'The Veil', 'Racialized Modernity'],
        keyConceptsBn: ['দ্বৈত চেতনা', 'দ্বিতীয় দৃষ্টি', 'পর্দা বা ব্যবধান (The Veil)', 'বর্ণভিত্তিক আধুনিকতা'],
        keyTerms: [
          { en: 'Double Consciousness', bn: 'দ্বৈত চেতনা', explanationBn: 'নিজের সত্তা ও আধিপত্যশীল সমাজের দৃষ্টিভঙ্গির মধ্যকার দ্বৈত আত্ম-উপলব্ধি।' },
          { en: 'Second-Sight', bn: 'দ্বিতীয় দৃষ্টি', explanationBn: 'প্রান্তিক অবস্থানের কারণে সমাজের অন্তর্নিহিত বৈষম্য স্পষ্টভাবে দেখার বিশেষ অন্তর্দৃষ্টি।' },
        ],
        sections: [
          {
            heading: 'Origin in The Souls of Black Folk',
            content:
              'In his 1903 masterwork, Du Bois examined the subjective and structural consequences of racial exclusion in the post-Reconstruction United States. Double consciousness names the fractured sense of always measuring one’s soul by the tape of a society that looks on with contempt and pity.',
            quote: {
              text: 'One ever feels his two-ness,—an American, a Negro; two souls, two thoughts, two unreconciled strivings.',
              attribution: 'W. E. B. Du Bois, The Souls of Black Folk (1903)',
            },
          },
          {
            heading: 'Second-Sight as Epistemic Insight',
            content:
              'Far from being purely a burden, Du Bois showed that marginality produces "second-sight"—a critical vantage point that exposes contradictions between democratic ideals and racial hierarchy invisible to dominant groups.',
          },
        ],
        references: [
          { label: 'Du Bois (1903)', citation: 'The Souls of Black Folk. Chicago: A. C. McClurg & Co.' },
          { label: 'Morris (2015)', citation: 'Aldon D. Morris, The Scholar Denied: W. E. B. Du Bois and the Birth of Modern Sociology. University of California Press.' },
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
        readingMinutes: 4,
        summary:
          'Combining door-to-door surveys, spatial mapping, and historical political economy, Du Bois demonstrated that racial disparities in housing, health, and employment stem from institutional barriers rather than biological traits.',
        summaryBn:
          'বাড়ি বাড়ি জরিপ ও স্থানিক মানচিত্রায়নের মাধ্যমে ডু বোয়াস প্রমাণ করেন যে আবাসন, স্বাস্থ্য ও কর্মসংস্থানের বৈষম্য জৈবিক নয়, বরং প্রাতিষ্ঠানিক বর্ণবৈষম্যের ফল।',
        keyConcepts: ['Color Line', 'The Veil', 'Philadelphia Negro', 'Public Wage of Whiteness'],
        keyConceptsBn: ['বর্ণরেখা', 'সামাজিক পর্দা', 'ফিলাডেলফিয়া নিগ্রো', 'বর্ণাশ্রিত সুবিধা'],
        keyTerms: [
          { en: 'Color Line', bn: 'বর্ণরেখা', explanationBn: 'বৈশ্বিক ও জাতীয় পর্যায়ে বর্ণের ভিত্তিতে বিভক্ত সামাজিক ও অর্থনৈতিক স্তরবিন্যাস।' },
          { en: 'The Veil', bn: 'সামাজিক পর্দা', explanationBn: 'বর্ণবৈষম্যের অদৃশ্য দেয়াল যা মানুষের মধ্যে পারস্পরিক স্বীকৃতি আড়াল করে।' },
        ],
        sections: [
          {
            heading: 'Pioneering Empirical Urban Research',
            content:
              'In The Philadelphia Negro (1899), Du Bois conducted thousands of household interviews in Philadelphia’s Seventh Ward, producing detailed demographic maps, occupational tables, and neighborhood analyses years before the Chicago School institutionalized urban ethnography.',
          },
          {
            heading: 'The Color Line as Global Structure',
            content:
              'Du Bois linked domestic segregation to global colonialism and labor extraction. Through the metaphor of the Veil, he illustrated how structural separation obscures mutual recognition across racialized boundaries.',
          },
        ],
        references: [
          { label: 'Du Bois (1899)', citation: 'The Philadelphia Negro: A Social Study. University of Pennsylvania Press.' },
        ],
      },
    ],
  },
  {
    name: 'Claude Lévi-Strauss',
    nameBn: 'ক্লদ লেভি-স্ত্রস',
    slug: 'claude-levi-strauss',
    lifespan: '1908–2009',
    nationality: 'French',
    category: 'others',
    tradition: 'Structural Anthropology',
    traditionBn: 'কাঠামোবাদী নৃবিজ্ঞান',
    eraLabel: 'Anthropology & Structuralism',
    summary:
      'Founder of structural anthropology who applied linguistic models to kinship, myth, and human culture, revealing universal cognitive patterns beneath diverse customs.',
    summaryBn:
      'কাঠামোবাদী নৃবিজ্ঞানের জনক, যিনি ভাষাতত্ত্বের মডেল প্রয়োগ করে আত্মীয়তা, পুরাণ ও সংস্কৃতির অন্তর্নিহিত সার্বজনীন কাঠামো উন্মোচন করেছেন।',
    notableWorks: [
      'The Elementary Structures of Kinship / আত্মীয়তার প্রাথমিক কাঠামো (1949)',
      'Tristes Tropiques / ত্রিস্তে ত্রপিক (1955)',
      'Structural Anthropology / কাঠামোবাদী নৃবিজ্ঞান (1958)',
      'The Savage Mind / বন্য মন (1962)',
      'The Raw and the Cooked / কাঁচা ও রান্না (1964)',
    ],
    influencedBy: ['Ferdinand de Saussure', 'Roman Jakobson', 'Marcel Mauss'],
    keyQuote: 'The scientist is not a person who gives the right answers, he’s one who asks the right questions.',
    monogramMotif: 'structure',
    isCustom: false,
    topics: [
      {
        title: 'Structural Anthropology',
        titleBn: 'কাঠামোবাদী নৃবিজ্ঞান',
        slug: 'structural-anthropology',
        subtitle: 'Uncovering deep grammatical structures of culture and kinship',
        subtitleBn: 'সংস্কৃতি ও আত্মীয়তা ব্যবস্থার অন্তর্নিহিত ব্যাকরণ',
        category: 'Cultural Anthropology',
        publishedYear: '1958',
        readingMinutes: 4,
        summary:
          'Inspired by structural linguistics, Lévi-Strauss argued that myths, kinship rules, and food taboos function like language—governed by unconscious relational systems rather than isolated customs.',
        summaryBn:
          'ভাষাতত্ত্ব থেকে অনুপ্রাণিত হয়ে লেভি-স্ত্রস দেখান যে পুরাণ, বিবাহ প্রথা ও খাদ্যনিষেধ ভাষার মতোই অচেতন সম্পর্কগত কাঠামো দ্বারা পরিচালিত।',
        keyConcepts: ['Structuralism', 'Kinship Alliance', 'Reciprocity', 'Synchronic Analysis'],
        keyConceptsBn: ['কাঠামোবাদ', 'আত্মীয়তা জোট', 'পারস্পরিকতা', 'সমকালিক বিশ্লেষণ'],
        keyTerms: [
          { en: 'Structuralism', bn: 'কাঠামোবাদ', explanationBn: 'পৃথক উপাদানের বদলে উপাদানগুলোর মধ্যকার সম্পর্কগত কাঠামো বিশ্লেষণের তত্ত্ব।' },
          { en: 'Alliance Theory', bn: 'বৈবাহিক জোট তত্ত্ব', explanationBn: 'বিবাহ ও অজাচার নিষেধাজ্ঞার মাধ্যমে গোষ্ঠীগুলোর মধ্যে সামাজিক মৈত্রী গঠন।' },
        ],
        sections: [
          {
            heading: 'From Phonemes to Kinship Systems',
            content:
              'Working closely with linguist Roman Jakobson, Lévi-Strauss proposed that cultural elements acquire meaning only through their relations within an overarching system. Just as speakers follow grammatical rules without consciously reciting them, societies organize marriage alliances through deep structural rules of exchange.',
          },
          {
            heading: 'Alliance Theory and the Incest Taboo',
            content:
              'In The Elementary Structures of Kinship (1949), he argued that prohibitions on close-kin marriage serve a positive sociological function: they compel families to form alliances with outsiders, weaving isolated households into cooperative communities.',
          },
        ],
        references: [
          { label: 'Lévi-Strauss (1958)', citation: 'Structural Anthropology. New York: Basic Books.' },
        ],
      },
      {
        title: 'Binary Oppositions & Myth',
        titleBn: 'দ্বিমুখী বৈপরীত্য ও পুরাণ',
        slug: 'binary-oppositions-and-myth',
        subtitle: 'The raw, the cooked, and bricolage in human thought',
        subtitleBn: 'প্রকৃতি বনাম সংস্কৃতি ও পৌরাণিক চিন্তার কাঠামো',
        category: 'Myth & Cognition',
        publishedYear: '1962',
        readingMinutes: 4,
        summary:
          'Lévi-Strauss showed that mythical thought is neither irrational nor primitive; rather, it operates as intellectual "bricolage" that mediates universal binary oppositions such as nature versus culture.',
        summaryBn:
          'লেভি-স্ত্রস প্রমাণ করেন যে পৌরাণিক চিন্তা অযৌক্তিক নয়; বরং এটি "ব্রিকোলাজ" প্রক্রিয়ায় প্রকৃতি ও সংস্কৃতির মতো সার্বজনীন দ্বিমুখী বৈপরীত্যের মীমাংসা করে।',
        keyConcepts: ['Binary Oppositions', 'Bricolage', 'Mythemes', 'Nature vs. Culture'],
        keyConceptsBn: ['দ্বিমুখী বৈপরীত্য', 'ব্রিকোলাজ', 'মিথিম (পুরাণের একক)', 'প্রকৃতি ও সংস্কৃতি'],
        keyTerms: [
          { en: 'Binary Oppositions', bn: 'দ্বিমুখী বৈপরীত্য', explanationBn: 'মানব মনের বিপরীত জোড়ায় (যেমন: কাঁচা/রান্না, জীবন/মৃত্যু) অর্থ গঠনের প্রবণতা।' },
          { en: 'Bricolage', bn: 'ব্রিকোলাজ', explanationBn: 'হাতের কাছে থাকা প্রচলিত প্রতীক ও উপকরণ জুড়ে নতুন সাংস্কৃতিক অর্থ নির্মাণ।' },
        ],
        sections: [
          {
            heading: 'The Science of the Concrete',
            content:
              'In The Savage Mind (1962), Lévi-Strauss dismantled racist hierarchies between "primitive" and "modern" minds. Both modes of thought classify the world rigorously; mythical thought acts as a bricoleur, assembling meaning from tangible plants, animals, and weather phenomena.',
          },
          {
            heading: 'Mediating Contradictions',
            content:
              'Analyzing hundreds of Indigenous myths in Mythologiques, he broke stories into minimal relational units ("mythemes"). Across cultures, myths grapple with enduring tensions—life and death, raw and cooked, chaos and social order.',
          },
        ],
        references: [
          { label: 'Lévi-Strauss (1962)', citation: 'The Savage Mind. University of Chicago Press.' },
        ],
      },
    ],
  },
  {
    name: 'Bronisław Malinowski',
    nameBn: 'ব্রনিস্ল ম্যালিনোস্কি',
    slug: 'bronislaw-malinowski',
    lifespan: '1884–1942',
    nationality: 'Polish-British',
    category: 'others',
    tradition: 'Ethnography & Psychological Functionalism',
    traditionBn: 'নৃকুলবিদ্যা ও মনস্তাত্ত্বিক ক্রিয়াবাদ',
    eraLabel: 'Modern Field Anthropology',
    summary:
      'Transformed social anthropology through long-term immersive fieldwork in the Trobriand Islands, pioneering participant observation and functionalist institutional analysis.',
    summaryBn:
      'ট্রোব্রিয়ান্ড দ্বীপপুঞ্জে দীর্ঘমেয়াদি মাঠপর্যায়ের গবেষণার মাধ্যমে নৃবিজ্ঞানে "অংশগ্রহণমূলক পর্যবেক্ষণ" পদ্ধতি ও ক্রিয়াবাদের আধুনিক ধারা প্রবর্তন করেন।',
    notableWorks: [
      'Argonauts of the Western Pacific / পশ্চিম প্রশান্ত মহাসাগরের আরগোনটস (1922)',
      'Crime and Custom in Savage Society (1926)',
      'Coral Gardens and Their Magic (1935)',
      'A Scientific Theory of Culture (1944)',
    ],
    influencedBy: ['James Frazer', 'Émile Durkheim', 'Ernst Mach'],
    keyQuote: 'To grasp the native’s point of view, his relation to life, to realize his vision of his world.',
    monogramMotif: 'ethnography',
    isCustom: false,
    topics: [
      {
        title: 'Participant Observation',
        titleBn: 'অংশগ্রহণমূলক পর্যবেক্ষণ',
        slug: 'participant-observation',
        subtitle: 'Immersive ethnographic fieldwork as scientific method',
        subtitleBn: 'বৈজ্ঞানিক পদ্ধতি হিসেবে গভীর মাঠপর্যায়ের গবেষণা',
        category: 'Research Methodology',
        publishedYear: '1922',
        readingMinutes: 4,
        summary:
          'Malinowski replaced armchair speculation with extended residence inside studied communities—learning local languages and recording everyday "imponderabilia of actual life."',
        summaryBn:
          'ম্যালিনোস্কি কেবল অনুমাননির্ভর তত্ত্বের বদলে গবেষিত সমাজের ভেতর দীর্ঘদিন বসবাস করে স্থানীয় ভাষা ও দৈনন্দিন জীবনধারার প্রত্যক্ষ পর্যবেক্ষণ প্রতিষ্ঠা করেন।',
        keyConcepts: ['Participant Observation', 'Ethnographic Fieldwork', 'Emic Perspective', 'Thick Description'],
        keyConceptsBn: ['অংশগ্রহণমূলক পর্যবেক্ষণ', 'নৃতাত্ত্বিক ক্ষেত্রসমীক্ষা', 'অভ্যন্তরীণ দৃষ্টিভঙ্গি', 'দৈনন্দিন জীবনবৃত্তান্ত'],
        keyTerms: [
          { en: 'Participant Observation', bn: 'অংশগ্রহণমূলক পর্যবেক্ষণ', explanationBn: 'গবেষকের নিজস্ব উপস্থিতি ও অংশগ্রহণের মাধ্যমে কোনো সম্প্রদায়ের সংস্কৃতি অধ্যয়ন।' },
          { en: 'Emic Perspective', bn: 'অভ্যন্তরীণ দৃষ্টিভঙ্গি', explanationBn: 'স্থানীয় মানুষ নিজের সংস্কৃতি ও জগতকে যেভাবে দেখে সেই দৃষ্টিভঙ্গি বোঝা।' },
        ],
        sections: [
          {
            heading: 'Leaving the Veranda',
            content:
              'Before Malinowski, European anthropologists rarely lived among the peoples they described, relying instead on missionary letters and colonial administrators. During World War I, Malinowski spent years in the Trobriand Islands pitching his tent directly inside villages.',
          },
          {
            heading: 'Principles of Modern Ethnography',
            content:
              'In Argonauts of the Western Pacific (1922), he outlined three pillars: documenting institutional outlines statistically, observing daily habits and unspoken routines firsthand, and recording verbatim narratives in the vernacular language.',
          },
        ],
        references: [
          { label: 'Malinowski (1922)', citation: 'Argonauts of the Western Pacific. London: Routledge.' },
        ],
      },
      {
        title: 'The Kula Ring & Functionalism',
        titleBn: 'কুলা চক্র ও ক্রিয়াবাদ',
        slug: 'kula-ring-and-functionalism',
        subtitle: 'Ceremonial exchange, reciprocity, and human needs',
        subtitleBn: 'আনুষ্ঠানিক বিনিময়, পারস্পরিকতা ও মানবীয় চাহিদা',
        category: 'Economic Anthropology',
        publishedYear: '1922',
        readingMinutes: 4,
        summary:
          'Malinowski’s study of the Trobriand Kula exchange revealed that ceremonial gift circulation sustains inter-island peace, prestige, and trade—illustrating how cultural institutions fulfill biological and social needs.',
        summaryBn:
          'ট্রোব্রিয়ান্ড দ্বীপপুঞ্জের "কুলা বিনিময়" গবেষণায় ম্যালিনোস্কি দেখান কীভাবে আনুষ্ঠানিক উপহার বিনিময় সামাজিক মৈত্রী, মর্যাদা ও মানুষের মৌলিক চাহিদা পূরণ করে।',
        keyConcepts: ['Kula Ring', 'Reciprocity', 'Functionalism', 'Ceremonial Exchange'],
        keyConceptsBn: ['কুলা চক্র', 'পারস্পরিক বিনিময়', 'ক্রিয়াবাদ', 'আনুষ্ঠানিক উপহার প্রথা'],
        keyTerms: [
          { en: 'Kula Ring', bn: 'কুলা চক্র', explanationBn: 'প্রশান্ত মহাসাগরীয় দ্বীপগুলোর মধ্যে শঙ্খমালা ও বাহুবন্ধের আনুষ্ঠানিক বিনিময় ব্যবস্থা।' },
          { en: 'Functionalism', bn: 'ক্রিয়াবাদ', explanationBn: 'প্রতিটি সাংস্কৃতিক প্রতিষ্ঠান মানুষের জৈবিক ও সামাজিক চাহিদা পূরণে কাজ করে।' },
        ],
        sections: [
          {
            heading: 'More Than Utilitarian Trade',
            content:
              'Trobriand islanders undertook perilous canoe voyages across open ocean to exchange shell necklaces (soulava) clockwise and shell armbands (mwali) counterclockwise. These valuables were never hoarded; passing them along forged lasting political alliances across islands.',
          },
          {
            heading: 'Functional Analysis of Institutions',
            content:
              'Malinowski argued that magic, ritual, law, and kinship exist because they satisfy foundational biological, psychological, and organizational needs—managing uncertainty during dangerous sea voyages or crop cycles.',
          },
        ],
        references: [
          { label: 'Mauss (1925)', citation: 'Marcel Mauss, The Gift: Forms and Functions of Exchange in Archaic Societies.' },
        ],
      },
    ],
  },
  {
    name: 'Pierre Bourdieu',
    nameBn: 'পিয়ের বোর্দ্যু',
    slug: 'pierre-bourdieu',
    lifespan: '1930–2002',
    nationality: 'French',
    category: 'others',
    tradition: 'Reflexive Sociology & Practice Theory',
    traditionBn: 'প্রতিফলিত সমাজবিজ্ঞান ও অনুশীলন তত্ত্ব',
    eraLabel: 'Contemporary Social Theory',
    summary:
      'Bridged objectivism and subjectivism by showing how internalized bodily dispositions (habitus) and unequal forms of capital reproduce class inequality across social fields.',
    summaryBn:
      'ফরাসি সমকালীন সমাজবিজ্ঞানী, যিনি দেখিয়েছেন কীভাবে অভ্যন্তরীণ প্রবণতা (হ্যাবিটাস), সাংস্কৃতিক পুঁজি ও সামাজিক ক্ষেত্র (Field) শ্রেণি বৈষম্য পুনরুৎপাদন করে।',
    notableWorks: [
      'Outline of a Theory of Practice / অনুশীলন তত্ত্বের রূপরেখা (1972)',
      'Distinction: A Social Critique of the Judgement of Taste / ডিস্টিংশন (1979)',
      'The Logic of Practice (1980)',
      'Reproduction in Education, Society and Culture (1970)',
    ],
    influencedBy: ['Max Weber', 'Émile Durkheim', 'Karl Marx', 'Maurice Merleau-Ponty'],
    keyQuote: 'Taste classifies, and it classifies the classifier.',
    monogramMotif: 'habitus',
    isCustom: false,
    topics: [
      {
        title: 'Habitus & Social Field',
        titleBn: 'হ্যাবিটাস ও সামাজিক ক্ষেত্র',
        slug: 'habitus-and-social-field',
        subtitle: 'How social structures become embodied dispositions',
        subtitleBn: 'সামাজিক কাঠামো কীভাবে মানুষের অভ্যস্ত আচরণে রূপ নেয়',
        category: 'Contemporary Theory',
        publishedYear: '1979',
        readingMinutes: 4,
        summary:
          'Bourdieu developed the paired concepts of habitus and field to overcome false oppositions between free individual agency and rigid structural determinism.',
        summaryBn:
          'বোর্দ্যু ব্যক্তির স্বাধীন ইচ্ছা এবং কাঠামোগত নিয়ন্ত্রণের মধ্যকার দ্বন্দ্ব দূর করতে "হ্যাবিটাস" ও "সামাজিক ক্ষেত্র" (Field) ধারণার প্রবর্তন করেন।',
        keyConcepts: ['Habitus', 'Social Field', 'Doxa', 'Practice Theory'],
        keyConceptsBn: ['হ্যাবিটাস', 'সামাজিক ক্ষেত্র', 'ডক্সা (অলিখিত নিয়ম)', 'অনুশীলন তত্ত্ব'],
        keyTerms: [
          { en: 'Habitus', bn: 'হ্যাবিটাস', explanationBn: 'শ্রেণি ও পারিবারিক পরিবেশ থেকে অর্জিত স্থায়ী রুচি, আচরণ ও চিন্তার প্রবণতা।' },
          { en: 'Social Field', bn: 'সামাজিক ক্ষেত্র', explanationBn: 'শিল্প, শিক্ষা বা রাজনীতির মতো স্বতন্ত্র প্রতিযোগিতামূলক সামাজিক অঙ্গন।' },
          { en: 'Doxa', bn: 'ডক্সা', explanationBn: 'কোনো ক্ষেত্রের অলিখিত ও প্রশ্নাতীতভাবে মেনে নেওয়া নিয়মকানুন।' },
        ],
        sections: [
          {
            heading: 'Embodied History: The Habitus',
            content:
              'Habitus refers to the deeply ingrained habits, tastes, posture, and perceptual schemes acquired through upbringing and class position. Rather than mechanically obeying rules, people improvise naturally within limits set by their socialized "feel for the game."',
          },
          {
            heading: 'Competitive Arenas: Social Fields',
            content:
              'Modern society consists of semi-autonomous arenas—art, academia, law, politics, sports—each governed by its own unwritten rules (doxa) and stakes. Actors whose habitus aligns smoothly with a field’s expectations move through it like "a fish in water."',
          },
        ],
        references: [
          { label: 'Bourdieu (1979)', citation: 'Distinction: A Social Critique of the Judgement of Taste. Harvard University Press.' },
        ],
      },
      {
        title: 'Cultural & Symbolic Capital',
        titleBn: 'সাংস্কৃতিক ও প্রতীকী পুঁজি',
        slug: 'cultural-and-symbolic-capital',
        subtitle: 'Educational credentials, taste, and hidden class reproduction',
        subtitleBn: 'শিক্ষাগত যোগ্যতা, রুচি ও প্রচ্ছন্ন শ্রেণি পুনরুৎপাদন',
        category: 'Sociology of Stratification',
        publishedYear: '1986',
        readingMinutes: 4,
        summary:
          'Expanding capital beyond money, Bourdieu demonstrated how cultural knowledge, credentials, and social networks convert into lasting economic and status advantages.',
        summaryBn:
          'অর্থের বাইরে গিয়ে বোর্দ্যু দেখান কীভাবে শিক্ষাগত সনদ, ভাষা, রুচি ও সামাজিক যোগাযোগ মর্যাদা ও অর্থনৈতিক সুবিধায় রূপান্তরিত হয়।',
        keyConcepts: ['Cultural Capital', 'Social Capital', 'Symbolic Violence', 'Class Reproduction'],
        keyConceptsBn: ['সাংস্কৃতিক পুঁজি', 'সামাজিক পুঁজি', 'প্রতীকী সহিংসতা', 'শ্রেণি পুনরুৎপাদন'],
        keyTerms: [
          { en: 'Cultural Capital', bn: 'সাংস্কৃতিক পুঁজি', explanationBn: 'জ্ঞান, রুচি, বাচনভঙ্গি ও শিক্ষাগত ডিগ্রি যা সামাজিক মর্যাদা এনে দেয়।' },
          { en: 'Social Capital', bn: 'সামাজিক পুঁজি', explanationBn: 'পারস্পরিক পরিচিতি, নেটওয়ার্ক ও গোষ্ঠীগত সংযোগ থেকে প্রাপ্ত সম্পদ।' },
          { en: 'Symbolic Violence', bn: 'প্রতীকী সহিংসতা', explanationBn: 'সাংস্কৃতিক আধিপত্যকে বৈধ ও স্বাভাবিক বলে মেনে নেওয়ার ফলে সৃষ্ট অদৃশ্য বৈষম্য।' },
        ],
        sections: [
          {
            heading: 'Three Forms of Capital',
            content:
              'Alongside economic capital, Bourdieu identified social capital (durable networks of mutual recognition) and cultural capital—which exists in embodied form (accent, aesthetic ease), objectified form (books, art), and institutionalized form (university degrees).',
          },
          {
            heading: 'Symbolic Violence in Schools',
            content:
              'Schools appear meritocratic while quietly rewarding the linguistic style and cultural familiarity of privileged households. When disadvantaged students internalize academic failure as personal lack of talent rather than structural bias, symbolic violence occurs.',
          },
        ],
        references: [
          { label: 'Bourdieu (1986)', citation: '"The Forms of Capital," in Handbook of Theory and Research for the Sociology of Education.' },
        ],
      },
    ],
  },
];
