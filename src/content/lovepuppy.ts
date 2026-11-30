export type PageId =
  | 'home'
  | 'gut-test'
  | 'report'
  | 'how-it-works'
  | 'science'
  | 'microbes'
  | 'research'
  | 'products'
  | 'journal'
  | 'about'
  | 'vets'
  | 'contact';

export const pageMeta: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'LovePuppy | More Than Love. It\'s Science.',
    description:
      'Science-led canine gut microbiome testing and wellness education, thoughtfully created for dogs and the people who love them.',
  },
  'gut-test': {
    title: 'Gut Microbiome Test | LovePuppy',
    description:
      'Learn how the LovePuppy Gut Microbiome Test explores a dog\'s gut microbial ecosystem through a stool sample.',
  },
  report: {
    title: 'Sample Report | LovePuppy',
    description:
      'Explore the sections, findings and limitations of a LovePuppy canine gut microbiome report.',
  },
  'how-it-works': {
    title: 'How It Works | LovePuppy',
    description:
      'Four simple steps from ordering a LovePuppy Gut Microbiome Test to understanding the report.',
  },
  science: {
    title: 'Our Science | LovePuppy',
    description:
      'How LovePuppy approaches canine microbiome testing, interpretation and wellness education.',
  },
  microbes: {
    title: 'Meet the Microbes | LovePuppy',
    description:
      'A plain-language guide to the canine gut microbiome, grounded in published veterinary research.',
  },
  research: {
    title: 'Research Case Studies | LovePuppy',
    description:
      'Published research on the canine gut microbiome, explained in plain language.',
  },
  products: {
    title: 'Products | LovePuppy',
    description:
      'Explore the LovePuppy canine gut wellness range, currently in development.',
  },
  journal: {
    title: 'Gut Health Journal | LovePuppy',
    description:
      'Plain-language articles on the canine gut microbiome, nutrition and everyday digestive wellness.',
  },
  about: {
    title: 'About LovePuppy | More Science. More Love.',
    description:
      'Meet LovePuppy, a canine gut wellness initiative by GeneAura Private Limited.',
  },
  vets: {
    title: 'For Veterinarians | LovePuppy',
    description:
      'Scientific context and collaboration opportunities for veterinary professionals.',
  },
  contact: {
    title: 'Contact LovePuppy | Get in Touch',
    description:
      'Send LovePuppy a question about the Gut Microbiome Test, products or partnerships.',
  },
};

export const navigation = [
  { label: 'Gut Test', page: 'gut-test' as const },
  { label: 'Our Science', page: 'science' as const },
  { label: 'Products', page: 'products' as const },
  { label: 'About Us', page: 'about' as const },
  { label: 'Contact', page: 'contact' as const },
];

export const footerExplore = [
  { label: 'Gut Microbiome Test', page: 'gut-test' as const },
  { label: 'Sample Report', page: 'report' as const },
  { label: 'How It Works', page: 'how-it-works' as const },
  { label: 'Our Science', page: 'science' as const },
  { label: 'Meet the Microbes', page: 'microbes' as const },
  { label: 'Research Case Studies', page: 'research' as const },
  { label: 'Products', page: 'products' as const },
];

export const heroContent = {
  eyebrow: 'THE SCIENCE OF A HAPPIER GUT',
  title: 'They Give Us Unconditional Love. Let\'s Understand Their Health.',
  paragraphs: [
    'Your dog\'s gut is home to a complex community of microorganisms that plays an important role in digestion, nutrient metabolism and interactions with the immune system.',
    'LovePuppy brings science-led gut microbiome testing and wellness solutions closer to every dog parent.',
  ],
  signature: 'More Than Love. It\'s Science.',
  endorsement: 'Thoughtfully created for dogs. Scientifically guided by GeneAura.',
};

export const homeContent = {
  gut: {
    eyebrow: 'THE SCIENCE INSIDE THEIR SMILE',
    title: 'A Healthy Gut Is More Than Digestion.',
    paragraphs: [
      'Inside your dog\'s digestive system lives a diverse ecosystem of microorganisms known as the gut microbiome.',
      'This microscopic community is part of a much bigger picture of canine wellness.',
    ],
    list: [
      'Gut microbial diversity.',
      'The composition of the gut microbiome.',
      'Microorganisms identified through the test.',
      'Selected microbial patterns relevant to gut health.',
      'Nutritional and wellness considerations.',
    ],
  },
  microbiome: {
    eyebrow: 'WHAT IS A GUT MICROBIOME?',
    title: 'A Whole World Inside One Little Tummy.',
    paragraphs: [
      'Your dog\'s gut is home to bacteria and other microorganisms. Together, they form a living ecosystem that interacts with food, digestion and the body\'s natural processes.',
      'The balance and composition of this ecosystem can vary between dogs. Age, diet, environment, lifestyle and other factors may influence the gut microbiome.',
      'That is why understanding each dog\'s individual gut profile can be valuable.',
    ],
  },
  test: {
    eyebrow: 'THE LOVEPUPPY GUT MICROBIOME TEST',
    title: 'Don\'t Just Guess. Understand What\'s Inside.',
    paragraphs: [
      'Every dog is different. Their gut microbiome is different too.',
      'The LovePuppy Gut Microbiome Test is designed to provide insights into your dog\'s gut microbial ecosystem through a stool sample.',
      'Get a structured report that helps you understand the microbial findings and explore relevant wellness considerations.',
    ],
    benefits: [
      'Convenient stool sample collection.',
      'Laboratory-based microbiome analysis.',
      'A structured and easy-to-understand report.',
      'Insights into microbial diversity and composition.',
      'Educational guidance to help you discuss findings with your veterinarian.',
    ],
    disclaimer:
      'The test is an informational wellness assessment and does not replace veterinary diagnosis or treatment.',
  },
  steps: [
    {
      title: 'Order Your Test',
      body: 'Choose the LovePuppy Gut Microbiome Test and receive your collection kit.',
    },
    {
      title: 'Collect the Sample',
      body: 'Follow the kit instructions to collect and pack your dog\'s stool sample.',
    },
    {
      title: 'Laboratory Analysis',
      body: 'Your sample is processed in an NABL-accredited laboratory using the specified testing workflow.',
    },
    {
      title: 'Understand the Report',
      body: 'Receive your report and explore the findings with appropriate veterinary or scientific guidance.',
    },
  ],
  productsIntro: {
    eyebrow: 'MORE THAN TESTING',
    title: 'Understanding Is Just the Beginning.',
    body: 'LovePuppy is being built as a complete canine gut wellness platform. Our vision extends beyond testing into science-led nutritional support and everyday wellness.',
  },
  why: {
    eyebrow: 'WHY LOVEPUPPY?',
    title: 'Because Every Wag Deserves Thoughtful Care.',
    items: [
      {
        title: 'Science-led thinking',
        body: 'Built around scientific understanding of canine gut health.',
      },
      {
        title: 'Individual understanding',
        body: 'Recognising that every dog\'s microbiome and wellness needs can differ.',
      },
      {
        title: 'Easy-to-understand insights',
        body: 'Making complex scientific information more accessible to dog parents.',
      },
      {
        title: 'A GeneAura initiative',
        body: 'Supported by GeneAura\'s experience in genomics and scientific wellness solutions.',
      },
    ],
  },
  closing: {
    eyebrow: 'UNDERSTAND THEIR GUT. SUPPORT THEIR HEALTH. CELEBRATE EVERY WAG.',
    title: 'They Make Our Lives Happier. Let\'s Help Them Live Healthier.',
    paragraphs: [
      'From their first playful steps to their golden years, every moment matters.',
      'Understand their gut. Support their wellness. Make every wag count.',
    ],
  },
};

export const gutTestContent = {
  title: 'Your Dog\'s Gut Has a Story. Let\'s Understand It.',
  intro: [
    'The gut microbiome is a complex ecosystem of microorganisms living within the digestive tract.',
    'Our gut microbiome test is designed to explore this ecosystem through a stool sample and provide a structured view of the microbial findings.',
  ],
  learn: [
    'Microbial diversity.',
    'Composition of detected microorganisms.',
    'Selected beneficial and potentially relevant microbial groups, where supported by the test.',
    'Patterns that may be relevant to digestive wellness.',
    'Educational insights for further discussion.',
  ],
  receive: [
    'Sample collection kit.',
    'Collection and shipping instructions.',
    'Laboratory analysis.',
    'Digital microbiome report.',
    'Guidance on understanding the report.',
  ],
  reportFeatures: [
    'Gut Balance Score and diversity, compared with healthy dogs.',
    'Core microbes at species level, each with a healthy reference range.',
    '35 probiotic species checked.',
    '50 disease-linked organisms screened, from Salmonella to Giardia and worms.',
    'Digestion of starch, fibre, fat and protein.',
    'Butyrate, bile acids and gut-brain compounds.',
    'Health and behaviour patterns, shown as resemblance, never as diagnosis.',
    'Foods and probiotic suggestions matched to the results.',
  ],
  facts: [
    { figure: '5', unit: 'big bacterial families', detail: 'make up most of a dog\'s gut community.1' },
    { figure: '6 weeks', unit: '', detail: 'is how long the variety of gut bacteria kept climbing in newborn puppies in one study.4' },
    { figure: '4 weeks+', unit: '', detail: 'is how long one antibiotic course left its mark on the gut bacteria of healthy dogs.3' },
    { figure: 'Closer to us', unit: '', detail: 'than a pig\'s or a mouse\'s: that is how a dog\'s gut microbe genes compared with a human\'s.2' },
  ],
  quiz: [
    {
      question: 'A bacterium linked with gut trouble in people is linked with healthy dogs.',
      correct: 'True',
      explanation:
        'Fusobacterium is associated with gut problems in humans, but in dogs it is associated with healthy animals. Dogs are not small humans.',
    },
    {
      question: 'A puppy is born with the same gut bacteria as its mother.',
      correct: 'False',
      explanation:
        'In one study, puppies\' gut communities were different from their mothers\' at every age tested up to eight weeks.',
    },
    {
      question: 'Changing what is in the bowl can change who lives in the gut.',
      correct: 'True',
      explanation:
        'In a trial of 64 dogs, switching between high-protein and high-carbohydrate diets shifted the gut community within four weeks.',
    },
  ],
  reasons: [
    'You want to understand your dog\'s gut, not just guess.',
    'You are thinking about a diet change and want a "before" picture to discuss with your veterinarian.',
    'Your dog has had a course of antibiotics and you wonder how their gut is doing now.',
    'You have a growing puppy or an ageing companion and want to follow their gut over time.',
    'You simply love your dog and love science.',
  ],
  questions: [
    {
      question: 'Does my dog have to do anything?',
      answer: 'Only what they do every day. You collect a small stool sample using the kit. Nothing touches your dog.',
    },
    {
      question: 'Can the test tell me if my dog is sick?',
      answer: 'No. It describes the microbes found in one stool sample. It does not diagnose any disease. Your veterinarian is the right person for that.',
    },
    {
      question: 'Where is my dog\'s sample analysed?',
      answer: 'All samples are processed in NABL-accredited laboratories. The sequencing data is then analysed with GeneAura\'s in-house bioinformatics pipeline.',
    },
    {
      question: 'My dog recently had antibiotics or changed food. Does that matter?',
      answer: 'Both can change the gut community, so please tell us in your enquiry. Do not stop or change any medicine for the test.',
    },
    {
      question: 'Will the report tell me what to feed or which supplement to give?',
      answer: 'The report offers general suggestions, not prescriptions. Please involve your veterinarian, especially if your dog has a known condition.',
    },
    {
      question: 'How much does it cost and how long does it take?',
      answer: 'Send us an enquiry below and the team will share current pricing and timelines.',
    },
  ],
};

export const reportContent = {
  title: 'A Whole Health Story, From One Small Sample.',
  intro:
    'Your dog\'s report reads every piece of DNA in the stool sample and turns it into a scorecard, species-by-species detail and practical food and probiotic suggestions. Here is a walk through a sample report.',
  score: {
    dog: 'Labrador Retriever, 4 yr 5 mo',
    value: '82',
    label: 'Gut Balance Score: Healthy',
    range: ['0-50 marked deviation', '51-70 mild', '71-100 healthy'],
    note: 'The score sums up how close the whole gut community is to that of healthy dogs. It is a snapshot, not a diagnosis.',
  },
  traits: [
    {
      group: 'Digestive potential',
      items: ['Starch digestion - High capacity', 'Fibre digestion - High capacity', 'Fat digestion - Moderate capacity', 'Protein digestion - High capacity'],
    },
    {
      group: 'Metabolite potential',
      items: ['Butyrate - High potential', 'Secondary bile acids - Moderate potential', 'GABA - High potential', 'Dopamine - High potential', 'Serotonin - High potential'],
    },
    {
      group: 'Health markers',
      items: ['Osteoarthritis - Low potential', 'Atopic dermatitis - Low potential', 'Diarrhoea - Moderate potential', 'Enteropathies - Low potential', 'Inflammatory bowel disease - Low potential', 'Diabetes - Low potential', 'Obesity - Low potential', 'Cardiovascular disease - Low potential'],
    },
    {
      group: 'Temperament and behaviour',
      items: ['Aggression - Low potential', 'Fear / anxiety - Low potential', 'Memory impairment - Low potential'],
    },
  ],
  highlights: [
    { value: '1.88', label: 'Diversity score in the sample report, inside the healthy range of 0.73 to 2.41.' },
    { value: '35', label: 'Probiotic species checked, from lactobacilli and bifidobacteria to Saccharomyces.' },
    { value: '50', label: 'Disease-linked organisms screened: bacteria, fungi, protozoa and worms.' },
    { value: '20', label: 'Traits scored across digestion, metabolites, health markers and behaviour.' },
  ],
  sections: [
    { title: 'Gut Balance and Diversity', category: 'The big picture', text: 'An overall score out of 100, a diversity score with its healthy range, and the split between bacteria, fungi, archaea and other organisms.' },
    { title: 'Core Microbes', category: 'The regulars', text: 'Species found in almost every healthy dog, listed with your dog\'s amount, healthy reference range and status: typical, high, low or not detected.' },
    { title: 'Probiotic Species', category: 'The helpers', text: 'Which of 35 probiotic species with evidence from dog studies were detected, and how to bring missing ones back.' },
    { title: 'Pathogen Screen', category: 'The troublemakers', text: 'Fifty organisms that can cause gut disease, marked not detected, trace, detected or above healthy range, with context for each result.' },
    { title: 'Digestive Potential', category: 'The bowl', text: 'How well your dog\'s gut community is equipped to handle starch, fibre, fat and protein.' },
    { title: 'Metabolite Potential', category: 'The chemistry', text: 'The community\'s capacity to make butyrate and secondary bile acids, plus emerging science on GABA, dopamine and serotonin.' },
    { title: 'Health Markers', category: 'The patterns', text: 'How closely your dog\'s gut resembles patterns reported in dogs with eight conditions.' },
    { title: 'Temperament and Behaviour', category: 'The gut-brain link', text: 'Gut patterns that studies have associated with aggression, fear and anxiety, and memory performance.' },
    { title: 'Foods and Probiotics', category: 'The action plan', text: 'Foods selected for your dog\'s results with portion guidance, a foods-to-avoid list and probiotic species to look for on a label.' },
  ],
  terms: [
    { term: 'Typical / Atypical', text: 'Whether a microbe sits inside or outside the range seen in healthy dogs. A few atypical results are normal for any dog.' },
    { term: 'Not detected', text: 'A species was not found in this sample.' },
    { term: 'High / Moderate / Low capacity', text: 'How well the gut community is equipped for a job, such as digesting fibre. High is the goal.' },
    { term: 'Low / Moderate / Elevated potential', text: 'For health and behaviour traits, how far the gut resembles a pattern seen in dogs with that condition. It is not a diagnosis and not a probability.' },
  ],
  limitations: [
    'It is not a diagnostic report. A health marker shows a resemblance to a pattern, not the presence of a disease.',
    'Finding an organism\'s DNA does not prove it is alive or causing illness.',
    'The test reads DNA, so viruses made of RNA are not included.',
    'Parasites that shed eggs only now and then may be missed. It does not replace a faecal parasite test.',
    'The GABA, dopamine and serotonin results describe what microbes could make. They are not measurements of mood or brain chemistry.',
    'Food and probiotic suggestions are general guidance, not prescriptions.',
  ],
};

export const howItWorks = {
  intro: 'From ordering the kit to reading the report, here is what to expect.',
  note: 'Your report is an informational wellness assessment. Please discuss any health concerns with your veterinarian.',
};

export const scienceContent = {
  intro: [
    'At LovePuppy, we believe science should be understandable, relevant and responsible.',
    'The canine gut microbiome is an evolving area of scientific research. Our approach focuses on explaining what a microbiome test can show, what its limitations are and how the findings may contribute to a broader understanding of canine wellness.',
  ],
  process: [
    { title: 'Sample collection and quality control', text: 'You collect a stool sample at home with our kit. On arrival, each sample is checked before it enters the laboratory workflow, because a poor sample gives poor data.' },
    { title: 'Laboratory processing', text: 'In an NABL-accredited laboratory, DNA is extracted from the sample and read by shotgun sequencing. This method reads DNA present and does not read RNA, so RNA viruses are outside its scope.' },
    { title: 'Bioinformatics analysis', text: 'GeneAura\'s in-house pipeline filters low-quality sequences, matches the remaining ones against reference databases and calculates each group\'s share of the community and measures of diversity.' },
    { title: 'Interpretation within the validated scope', text: 'Findings are interpreted only as far as the test has been validated to support, in the light of published canine research rather than human data.' },
    { title: 'Structured reporting', text: 'Results are organised into a report written for dog parents, with enough detail for your veterinarian.' },
    { title: 'Responsible wellness education', text: 'We explain what the findings may mean, what they do not mean, and when to involve your veterinarian.' },
  ],
  questions: [
    { category: 'Composition', title: 'Who is there?', text: 'Sequencing identifies the groups of microorganisms in a sample and each group\'s share of the whole, known as relative abundance. Healthy dog faecal samples are co-dominated by Fusobacteria, Bacteroidetes and Firmicutes.1' },
    { category: 'Diversity', title: 'How varied is the community?', text: 'Diversity has two parts: richness, the number of different kinds present, and evenness, how balanced their numbers are. Lower diversity is a common finding in dogs with gut disease and after broad-spectrum antibiotics.1,3' },
    { category: 'Function', title: 'What are they doing?', text: 'Microbes matter for what they make. Faecalibacterium, Blautia and Turicibacter produce short-chain fatty acids; butyrate is a preferred fuel of cells lining the colon.1' },
    { category: 'Dynamics', title: 'What makes it shift?', text: 'The gut community responds to diet, antibiotics and age. Some antibiotic effects can last four weeks or more, while the community changes rapidly in early life.1-4' },
    { category: 'Patterns', title: 'Why look at the whole community?', text: 'No single microbe tells the story. In one study of 201 dogs, the combined pattern across several bacterial groups separated healthy dogs from dogs with chronic gut disease.5' },
    { category: 'Species matters', title: 'Why canine-specific interpretation?', text: 'Fusobacterium is linked with gut disease in humans and with health in dogs.1 Reading a dog\'s results through human research would get this backwards.' },
  ],
  reasons: [
    { title: 'Dogs are not small humans', text: 'We interpret against canine research, because the same microbe can mean different things in different species.' },
    { title: 'We own the analysis', text: 'The bioinformatics pipeline is built and run by GeneAura. We know how every number in your report was produced.' },
    { title: 'Accredited laboratories', text: 'All samples are processed in NABL-accredited laboratories.' },
    { title: 'Genomics is our day job', text: 'LovePuppy comes from a company whose core work is genomic testing and interpretation.' },
    { title: 'Explained, not just reported', text: 'Our roots are in genetic counselling, where making results understandable is part of the science.' },
    { title: 'Honest about limits', text: 'We state what the evidence supports and where it stops. A wellness test is never presented as a diagnosis.' },
  ],
  show: [
    'Microbial diversity in the sample.',
    'The composition of detected microorganisms.',
    'Selected microbial groups and patterns, where supported by the test.',
  ],
  notShow: [
    'It does not diagnose diseases.',
    'It does not identify every gut condition.',
    'It does not independently prescribe supplements or treatment.',
  ],
  glossary: [
    { term: 'Microbiota and microbiome', text: 'The microbiota is the community of microorganisms itself. The microbiome is that community together with its genes.' },
    { term: 'Relative abundance', text: 'The share of the community that one group makes up, given as a percentage of the whole.' },
    { term: 'Richness and evenness', text: 'Richness is how many different kinds of microbes are present. Evenness is how balanced their numbers are. Together they describe diversity.' },
    { term: 'Dysbiosis', text: 'A gut community that has shifted away from patterns usually seen in healthy dogs.' },
    { term: 'Short-chain fatty acids', text: 'Small molecules, including butyrate, that gut bacteria make when they ferment food components. They nourish the gut lining.' },
    { term: 'Bile acids', text: 'Compounds made by the liver to help digest fat. Certain gut bacteria convert them into secondary bile acids.' },
    { term: 'Probiotic, prebiotic, synbiotic', text: 'A probiotic is a live microorganism given for a benefit. A prebiotic is food for gut microbes. A synbiotic combines both.' },
    { term: 'Bioinformatics pipeline', text: 'The chain of software steps that turns raw DNA sequences into the findings in a report.' },
  ],
};

export const microbesContent = {
  intro:
    'A plain-language guide to the tiny residents of your dog\'s tummy: what they are, why they matter and when they change. Everything here comes from published veterinary research, listed at the end of the page.',
  basics: [
    { label: 'What', question: 'What is the gut microbiome?', text: 'It is the community of bacteria and other tiny organisms living in your dog\'s digestive tract. Think of it as a busy neighbourhood where every resident has a job.' },
    { label: 'Who', question: 'Who lives there?', text: 'Most gut bacteria in dogs belong to five big families, called phyla. In stool samples from healthy dogs, three usually share the top spot: Fusobacteria, Bacteroidetes and Firmicutes.1' },
    { label: 'Why', question: 'Why do they matter?', text: 'Gut bacteria break down parts of food that your dog cannot digest alone. In return they make short-chain fatty acids. One of these, butyrate, is the favourite fuel of the cells that line the large intestine.1 Some bacteria also help process bile acids, which the body uses to digest fat.' },
    { label: 'When', question: 'When does it form?', text: 'It starts at birth and changes quickly. In one study, the variety of bacteria in puppies grew steadily between day 2 and day 42 of life.4 The mix becomes more adult-like around weaning.1' },
    { label: 'What changes it', question: 'What can shift the balance?', text: 'Diet is a big one. The balance of protein, carbohydrate and fibre in the bowl shifts which bacteria thrive.1,2 Antibiotics, tummy illness and even outdoor access have also been linked to changes.1,3' },
    { label: 'What is dysbiosis', question: 'What happens when it is out of balance?', text: 'Scientists call an unsettled gut community dysbiosis. In dogs with long-term gut disease, some helpful groups tend to be lower and others, such as E. coli, tend to be higher.5 Researchers are still working out whether this is a cause of illness or a result of it.1' },
    { label: 'When to test', question: 'When might a gut test be useful?', text: 'A test gives a snapshot of one stool sample. Dog parents use it to learn about their dog\'s gut and to have a more informed conversation with their veterinarian about diet and wellness. It is not a diagnosis.' },
    { label: 'When to see the vet', question: 'When is a test not the answer?', text: 'Ongoing vomiting or diarrhoea, blood in the stool, weight loss or a dog who seems unwell needs a veterinary visit first. A wellness test does not replace that.' },
  ],
  families: ['Firmicutes', 'Fusobacteria', 'Bacteroidetes', 'Proteobacteria', 'Actinobacteria'],
  species: [
    { status: 'Lower in gut disease', name: 'Faecalibacterium', title: 'The gut-lining feeder', text: 'Makes short-chain fatty acids, including butyrate, that feed the cells lining the gut.' },
    { status: 'Lower in gut disease', name: 'Fusobacterium', title: 'The surprise good neighbour', text: 'In people this group is linked with gut problems. In dogs it is linked with healthy animals, and it is more plentiful in dogs that spend time outdoors. A good reminder that dogs are not small humans.' },
    { status: 'Lower in gut disease', name: 'Blautia', title: 'The steady producer', text: 'Another core producer of short-chain fatty acids in the dog gut.' },
    { status: 'Lower in gut disease', name: 'Turicibacter', title: 'The quiet regular', text: 'A core member of the healthy dog gut that also contributes short-chain fatty acids.' },
    { status: 'Lower in gut disease', name: 'Clostridium hiranonis', title: 'The bile acid converter', text: 'Converts bile acids from the liver into secondary bile acids. When it drops, this conversion can be disturbed.' },
    { status: 'Higher in gut disease', name: 'Escherichia coli', title: 'The opportunist', text: 'Present in healthy dogs too, but its numbers tend to rise when the gut community is unsettled.' },
    { status: 'Higher in gut disease', name: 'Streptococcus', title: 'The fast grower', text: 'Another group that tends to increase in dogs with long-term gut disease.' },
  ],
  lifeStages: [
    { title: 'Puppy', text: 'The first weeks bring the fastest change. Early on, Proteobacteria are prominent; they decline by about nine weeks of age as the gut matures.1 Puppies\' gut communities look different from their mothers\' at every age studied up to eight weeks.4' },
    { title: 'Adult', text: 'The adult gut community is thought to be fairly stable, although long-term studies in dogs are still limited.1 Diet changes and antibiotic courses are the best-documented reasons for a shift.' },
    { title: 'Senior', text: 'This is an open question. Researchers note that the ageing dog gut has not been studied enough to draw firm conclusions.1' },
  ],
};

export const researchStudies = [
  {
    category: 'Diet',
    title: 'Does changing the bowl change the gut?',
    citation: 'Coelho and colleagues, Microbiome, 2018.2',
    what: '64 dogs, half beagles and half retrievers, ate the same food for four weeks. They were then randomly moved to either a high-protein, low-carbohydrate diet or a high-carbohydrate, low-protein diet for four more weeks.',
    found: 'Diet shifted the gut community regardless of breed or sex. Overweight dogs\' gut communities changed more on the high-protein diet than lean dogs\' did.',
    means: 'What goes in the bowl reaches the microbes too. A dog\'s starting point may influence how strongly the gut responds to a diet change.',
    caveat: 'Two breeds, eight weeks. Dogs and humans carry related microbes, not identical ones.',
  },
  {
    category: 'Antibiotics',
    title: 'How long does an antibiotic course echo in the gut?',
    citation: 'Pilla and colleagues, Journal of Veterinary Internal Medicine, 2020.3',
    what: '24 healthy pet dogs were followed in three groups. Two groups received the antibiotic metronidazole for 14 days; one group received nothing.',
    found: 'The variety of gut bacteria dropped and Fusobacteria declined. Some changes had not fully recovered four weeks after the antibiotic was stopped.',
    means: 'Antibiotics can be necessary, and that decision belongs to your veterinarian. They can also affect helpful gut bacteria.',
    caveat: 'A small study in healthy dogs with one antibiotic. Never stop or skip a prescribed medicine without speaking to your veterinarian.',
  },
  {
    category: 'Gut disease',
    title: 'Can a handful of bacteria show an unsettled gut?',
    citation: 'AlShawaqfeh and colleagues, FEMS Microbiology Ecology, 2017.5',
    what: 'Researchers compared stool from 95 healthy dogs and 106 dogs with long-term inflammatory gut disease, measuring seven bacterial groups plus total bacteria.',
    found: 'Several bacterial groups differed between dogs with and without gut disease. Combining them into one score separated the two groups reasonably well.',
    means: 'Patterns across several microbes tell more than any single microbe. This is why a microbiome report looks at the community as a whole.',
    caveat: 'The score in this study is a research and veterinary tool. It does not diagnose a disease by itself and is different from the LovePuppy report.',
  },
  {
    category: 'Puppies',
    title: 'How does a puppy\'s gut grow up?',
    citation: 'Guard and colleagues, PLoS One, 2017.4',
    what: 'Stool from puppies was collected at 2, 21, 42 and 56 days of age and compared with samples from their mothers.',
    found: 'The variety of bacteria rose between day 2 and day 42. The community at each age was distinct, and puppies\' communities stayed different from their mothers\' throughout.',
    means: 'A young puppy\'s gut is still under construction. Results from a very young puppy should not be read against adult expectations.',
    caveat: 'The study followed puppies only to eight weeks of age.',
  },
  {
    category: 'Family',
    title: 'Do we share microbes with our dogs?',
    citation: 'Song and colleagues, eLife, 2013.6',
    what: 'Researchers sampled the skin, mouth and gut microbes of families, including households with dogs, and the dogs themselves.',
    found: 'People who live together share more microbes with each other than with other households, most clearly on the skin. Dog owners shared more skin microbes with their own dogs.',
    means: 'Your dog really is part of the family, down to the microscopic level.',
    caveat: 'The sharing was strongest for skin microbes, not gut microbes.',
  },
];

export const products = [
  { slug: 'product-pro', name: 'LovePuppy Pro', category: 'Probiotic support', description: 'Canine probiotic formulations designed to support gut wellness.' },
  { slug: 'product-pre', name: 'LovePuppy Pre', category: 'Prebiotic support', description: 'Prebiotic nutritional support for beneficial gut microorganisms.' },
  { slug: 'product-synbiotic', name: 'LovePuppy Synbiotic', category: 'Combined support', description: 'A combination of probiotic and prebiotic support.' },
  { slug: 'product-nutri', name: 'LovePuppy Nutri', category: 'Nutritional wellness', description: 'Thoughtfully developed nutritional supplements for dogs.' },
];

export const productNotice =
  'These products are in development and are not yet available for purchase. Full details will be published once formulations, quality and claims have been validated. Packaging shown is illustrative.';

export const journalArticles = [
  { slug: 'journal-what-is-the-gut-microbiome', title: 'What is a dog\'s gut microbiome?', summary: 'The community of microorganisms living in your dog\'s digestive tract, and why researchers study it.' },
  { slug: 'journal-why-diversity-matters', title: 'Why does gut microbial diversity matter?', summary: 'What diversity means in a microbiome report and how to think about it.' },
  { slug: 'journal-diet-and-the-gut', title: 'How does diet influence the canine gut?', summary: 'Food is one of several factors that may shape the gut microbiome.' },
  { slug: 'journal-probiotics-vs-prebiotics', title: 'Probiotics vs prebiotics: what is the difference?', summary: 'Two words that sound alike and mean different things.' },
  { slug: 'journal-reading-a-microbiome-report', title: 'What does a canine microbiome report tell you?', summary: 'What a report describes, and where its limits are.' },
  { slug: 'journal-stool-sample-collection', title: 'What should dog parents know about stool sample collection?', summary: 'A few general points before your kit arrives.' },
  { slug: 'journal-supporting-digestive-wellness', title: 'How can you support your dog\'s digestive wellness?', summary: 'Everyday habits, and when to call your veterinarian.' },
  { slug: 'journal-nutrition-by-life-stage', title: 'Puppy, adult and senior dog nutrition: what changes?', summary: 'Nutritional needs shift as dogs grow and age.' },
];

export const aboutContent = {
  intro: 'LovePuppy was created with one simple belief: understanding a dog\'s health is another way of showing love.',
  story: [
    'Dogs cannot tell us when their tummy feels uncomfortable, when their digestion is not right or when something feels different. But their gut has a story to tell.',
    'As an initiative of GeneAura Private Limited, LovePuppy brings scientific thinking into canine gut wellness.',
    'We aim to make microbiome science easier to understand and help dog parents explore responsible, informed wellness choices.',
  ],
  mission: 'To make canine gut health more understandable through science-led testing, education and nutritional support.',
  vision: 'To build a trusted canine gut wellness ecosystem for dogs and the people who love them.',
  geneAura: [
    'GeneAura Private Limited is a genomics company that runs genetic tests and consultations for clinical and wellness genomics.',
    'Reading DNA is what GeneAura does every day. A gut microbiome test is also a DNA test: it reads the genetic signatures of the microbes in a stool sample to work out who is there.',
    'LovePuppy brings that same genomics discipline to dogs, so the science behind your dog\'s report is handled by people who work with genomic data for a living.',
  ],
  founder: {
    name: 'Dr Janani Dakshina Moorthy',
    intro:
      'Dr Janani is a clinical geneticist and genomics scientist. Her work is about turning complex genetic information into guidance that people can understand and use, and LovePuppy applies that same approach to canine gut health.',
    credentials: [
      'Doctorate in genetic engineering',
      'Board-certified genetic counselor',
      'Genomics scientist from IIT Madras',
      'Founder of ISFPW, a professional society for functional and precision wellness practitioners',
      'Teaches doctors, nutritionists and functional medicine practitioners through GeneAura workshops',
    ],
  },
  differences: [
    { title: 'In-house bioinformatics', label: 'Our own pipeline', text: 'We built and run our own pipeline, so we know how every result in your report was produced.' },
    { title: 'Every sample, an NABL-accredited lab', label: 'Accredited laboratories', text: 'All samples are processed in NABL-accredited laboratories.' },
    { title: 'Reports written for dog parents', label: 'Plain language', text: 'Your report is designed to be read by you and shared with your veterinarian.' },
    { title: 'Clear about what a test cannot do', label: 'Honest science', text: 'We say what the research supports, where it stops, and never present a wellness test as a diagnosis.' },
    { title: 'A platform that grows with the science', label: 'Future-ready', text: 'The pipeline can be updated as canine microbiome research advances.' },
    { title: 'Alongside veterinary care', label: 'Working with vets', text: 'We want microbiome insights to support the conversation between dog parents and veterinarians, never to replace it.' },
  ],
};

export const vetContent = {
  intro: [
    'We welcome collaboration with veterinarians, animal healthcare professionals, researchers and canine wellness organisations.',
    'LovePuppy aims to support responsible interpretation of microbiome information and encourage collaboration between scientific services and veterinary care.',
  ],
  evidence: [
    { category: 'Composition', title: 'Core taxa', text: 'Sequences from the canine GI tract fall mostly into five phyla: Firmicutes, Fusobacteria, Bacteroidetes, Proteobacteria and Actinobacteria. Faecal samples are co-dominated by Fusobacteria, Bacteroidetes and Firmicutes.1' },
    { category: 'Function', title: 'Short-chain fatty acids', text: 'Butyrate is a preferred energy source for colonocytes. Faecalibacterium, Blautia and Turicibacter are core SCFA producers.1' },
    { category: 'Function', title: 'Bile acid metabolism', text: 'Clostridium hiranonis is associated with normal conversion of primary to secondary bile acids. Its depletion is associated with reduced secondary bile acids.1,3' },
    { category: 'Dysbiosis', title: 'Pattern in chronic enteropathy', text: 'Dogs with chronic inflammatory enteropathy show differences in several bacterial groups, and diversity is typically reduced.1,5' },
    { category: 'Antimicrobials', title: 'Effect and recovery', text: 'In healthy dogs, 14 days of metronidazole changed microbial richness and metabolites. Some changes had not fully resolved four weeks after withdrawal.3' },
    { category: 'Diet', title: 'Macronutrients drive the shift', text: 'In a randomised trial of 64 dogs, protein-to-carbohydrate ratio shifted the microbiota independently of breed and sex.2' },
  ],
  index: {
    title: 'The Canine Dysbiosis Index.',
    body: 'AlShawaqfeh and colleagues developed a qPCR-based index from seven bacterial groups plus total bacteria, expressed as a single value. A negative value indicates normobiosis and a positive value indicates dysbiosis.5',
    note: 'We cite it as the best-characterised published measure of canine faecal dysbiosis. It is a separate assay from the LovePuppy report, and we do not claim equivalence with it.',
    stats: [
      { figure: '95', label: 'healthy dogs' },
      { figure: '106', label: 'dogs with histology-confirmed chronic enteropathy' },
      { figure: '74%', label: 'sensitivity at a threshold of 0' },
      { figure: '95%', label: 'specificity at a threshold of 0' },
    ],
  },
  context: [
    'Antimicrobial use in the preceding weeks, including metronidazole and tylosin.',
    'Recent diet change and current diet type.',
    'Current GI signs and their duration.',
    'Age. The microbiota is still maturing in puppies and approaches an adult-like profile around weaning.',
    'Probiotic, prebiotic or other supplement use.',
    'Collection and storage as per the kit instructions.',
  ],
  limits: [
    'Associations in the literature do not establish causation. Dysbiosis may be a consequence of disease.',
    'A report reflects one faecal sample at one time point.',
    'Faecal samples may not represent mucosa-associated or small-intestinal communities.',
    'Study sizes are often small, and methods vary between laboratories.',
    'Microbiome recovery does not always track clinical recovery.',
    'The LovePuppy report is not a diagnostic report. Its health markers describe resemblance to published patterns, and food and probiotic suggestions are general guidance for use under professional supervision.',
  ],
  workflow: [
    'Samples are processed in NABL-accredited laboratories.',
    'Data analysis runs on GeneAura\'s in-house bioinformatics pipeline, so we can answer questions about how a result was generated.',
    'Reports are written so that owners can bring them to you for interpretation in clinical context.',
    'We welcome clinic partnerships, case discussions and research collaborations.',
  ],
  method:
    'Method in brief: shotgun DNA sequencing of the whole stool sample, with species-level reporting against reference ranges from healthy dogs. The report covers core species, probiotic species, a 50-organism pathogen screen and trait scores. RNA viruses and intermittently shed parasites may be missed, and detected DNA does not establish viability or causation.',
};

export const references = [
  {
    citation:
      'Pilla R, Suchodolski JS. The role of the canine gut microbiome and metabolome in health and gastrointestinal disease. Frontiers in Veterinary Science, 2020.',
    href: 'https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2019.00498',
  },
  {
    citation:
      'Coelho LP, et al. Similarity of the dog and human gut microbiomes in gene content and response to diet. Microbiome, 2018.',
    href: 'https://doi.org/10.1186/s40168-018-0450-3',
  },
  {
    citation:
      'Pilla R, et al. Effects of metronidazole on the fecal microbiome and metabolome in healthy dogs. Journal of Veterinary Internal Medicine, 2020.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/32856349/',
  },
  {
    citation:
      'Guard BC, et al. Characterization of the fecal microbiome during neonatal and early pediatric development in puppies. PLoS One, 2017.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5407640',
  },
  {
    citation:
      'AlShawaqfeh MK, et al. A dysbiosis index to assess microbial changes in fecal samples of dogs with chronic inflammatory enteropathy. FEMS Microbiology Ecology, 2017.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/29040443/',
  },
  {
    citation:
      'Song SJ, et al. Cohabiting family members share microbiota with one another and with their dogs. eLife, 2013.',
    href: 'https://elifesciences.org/articles/00458',
  },
];

export const disclaimers = {
  short:
    'LovePuppy microbiome testing is an informational wellness assessment. It does not replace veterinary consultation, diagnosis or treatment. Products are not intended to diagnose, treat, cure or prevent any disease.',
  science:
    'Microbiome insights, nutritional support and veterinary diagnosis are three different things. Your veterinarian remains the right person for diagnosis and treatment.',
  cookie:
    'This site uses no tracking cookies. Details you send through our forms are used only to respond to your enquiry.',
};
