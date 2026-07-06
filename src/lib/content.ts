export type Chapter = {
  slug: string;
  title: string;
  description: string;
  readingTime: string;
  updatedAt: string;
  excerpt: string;
};

export type Subject = {
  slug: string;
  title: string;
  description: string;
  classSlug: string;
  accent: string;
  chapters: Chapter[];
};

export type ClassItem = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  available: boolean;
  chapterCount: number;
  updatedAt: string;
  subjects: string[];
};

export type Note = {
  slug: string;
  title: string;
  subjectSlug: string;
  classSlug: string;
  description: string;
  readingTime: string;
  updatedAt: string;
  content: Array<{
    type: "heading" | "paragraph" | "list" | "callout";
    title?: string;
    text?: string;
    items?: string[];
    tone?: "default" | "tip" | "warning";
  }>;
};

export const classes: ClassItem[] = [
  {
    slug: "class-12",
    title: "Class 12",
    subtitle: "Science, Management and Humanities",
    description:
      "A premium study experience for NEB Class 12 with carefully structured notes, revision paths, and reading-first design.",
    accent: "from-sky-500 via-cyan-500 to-blue-600",
    available: true,
    chapterCount: 12,
    updatedAt: "2 days ago",
    subjects: ["physics", "chemistry", "mathematics", "biology"],
  },
  {
    slug: "class-11",
    title: "Class 11",
    subtitle: "Foundation for advanced studies",
    description:
      "A polished foundation for newcomers building strong habits and conceptual clarity in senior secondary studies.",
    accent: "from-violet-500 via-fuchsia-500 to-purple-600",
    available: false,
    chapterCount: 0,
    updatedAt: "Coming soon",
    subjects: ["physics", "chemistry", "english"],
  },
  {
    slug: "class-10",
    title: "Class 10 (SEE)",
    subtitle: "Exam-focused revision",
    description:
      "Simple, structured study notes designed to make revision calmer and more productive for SEE students.",
    accent: "from-emerald-500 via-teal-500 to-green-600",
    available: false,
    chapterCount: 0,
    updatedAt: "Coming soon",
    subjects: ["math", "science", "english"],
  },
  {
    slug: "class-9",
    title: "Class 9",
    subtitle: "Early academic confidence",
    description:
      "Thoughtful content for students who want a smooth transition into secondary school learning.",
    accent: "from-amber-500 via-orange-500 to-rose-500",
    available: false,
    chapterCount: 0,
    updatedAt: "Coming soon",
    subjects: ["math", "science", "computer"],
  },
];

export const subjects: Subject[] = [
  {
    slug: "physics",
    title: "Physics",
    description:
      "Concept-rich notes that explain formulas, derivations, and application with calm, readable structure.",
    classSlug: "class-12",
    accent: "from-sky-500 to-cyan-500",
    chapters: [
      {
        slug: "units-and-measurements",
        title: "Units and Measurements",
        description: "Understand the language of physics with dimensions, uncertainty, and measurement tools.",
        readingTime: "6 min read",
        updatedAt: "Updated 2 days ago",
        excerpt: "Build a strong foundation with SI units, significant figures, and dimensional analysis.",
      },
      {
        slug: "laws-of-motion",
        title: "Newton's Laws of Motion",
        description: "See the relationship between force, inertia, momentum, and everyday motion.",
        readingTime: "8 min read",
        updatedAt: "Updated 4 days ago",
        excerpt: "A clear guide to forces, equilibrium, and practical examples that stick.",
      },
    ],
  },
  {
    slug: "chemistry",
    title: "Chemistry",
    description:
      "Readable notes that balance theory with exam-ready summaries and quick recall points.",
    classSlug: "class-12",
    accent: "from-emerald-500 to-lime-500",
    chapters: [
      {
        slug: "chemical-equilibrium",
        title: "Chemical Equilibrium",
        description: "Learn how reversible reactions stabilize and how to read equilibrium expressions.",
        readingTime: "7 min read",
        updatedAt: "Updated 1 week ago",
        excerpt: "A compact chapter with clear examples and diagrams for fast revision.",
      },
    ],
  },
  {
    slug: "mathematics",
    title: "Mathematics",
    description:
      "Step-by-step explanations that help students follow logic instead of memorizing blindly.",
    classSlug: "class-12",
    accent: "from-indigo-500 to-violet-500",
    chapters: [
      {
        slug: "derivatives",
        title: "Derivatives",
        description: "Master the rate of change and discover intuitive shortcuts for exam practice.",
        readingTime: "5 min read",
        updatedAt: "Updated 3 days ago",
        excerpt: "An approachable chapter that turns a tough topic into a calm study ritual.",
      },
    ],
  },
  {
    slug: "biology",
    title: "Biology",
    description:
      "Visual, structured notes for students who want clarity over clutter in life sciences.",
    classSlug: "class-12",
    accent: "from-rose-500 to-pink-500",
    chapters: [
      {
        slug: "cell-structure",
        title: "Cell Structure",
        description: "Break down the essential building blocks of life with simple visuals and summaries.",
        readingTime: "6 min read",
        updatedAt: "Updated 5 days ago",
        excerpt: "A revision-friendly note designed for quick understanding and retention.",
      },
    ],
  },
  {
    slug: "english-11",
    title: "English",
    description: "Clear English notes for comprehension, grammar, and writing practice.",
    classSlug: "class-11",
    accent: "from-blue-500 to-sky-500",
    chapters: [
      {
        slug: "essay-structure",
        title: "Essay Structure",
        description: "Build stronger writing with simple, exam-friendly essay layouts.",
        readingTime: "5 min read",
        updatedAt: "Updated recently",
        excerpt: "A helpful note for clear writing and comprehension practice.",
      },
    ],
  },
  {
    slug: "nepali-11",
    title: "Nepali",
    description: "Friendly Nepali notes with vocabulary, grammar, and text interpretation support.",
    classSlug: "class-11",
    accent: "from-violet-500 to-fuchsia-500",
    chapters: [
      {
        slug: "poetry-analysis",
        title: "Poetry Analysis",
        description: "Understand Nepali poetry with easy steps for meaning and style.",
        readingTime: "6 min read",
        updatedAt: "Updated recently",
        excerpt: "A concise guide to reading poems and answering exam questions.",
      },
    ],
  },
  {
    slug: "physics-11",
    title: "Physics",
    description: "Concept-first physics notes for mechanics, heat, and light.",
    classSlug: "class-11",
    accent: "from-cyan-500 to-sky-500",
    chapters: [
      {
        slug: "motion-and-forces",
        title: "Motion and Forces",
        description: "Build a strong foundation in motion, velocity, and Newton’s laws.",
        readingTime: "7 min read",
        updatedAt: "Updated recently",
        excerpt: "A clear introduction to core class 11 physics ideas.",
      },
    ],
  },
  {
    slug: "chemistry-11",
    title: "Chemistry",
    description: "Class 11 chemistry notes with clean explanations of reactions and structure.",
    classSlug: "class-11",
    accent: "from-emerald-500 to-lime-500",
    chapters: [
      {
        slug: "atomic-structure",
        title: "Atomic Structure",
        description: "Understand the building blocks of matter with clear diagrams and examples.",
        readingTime: "7 min read",
        updatedAt: "Updated recently",
        excerpt: "A strong first chapter for class 11 chemistry revision.",
      },
    ],
  },
  {
    slug: "mathematics-11",
    title: "Mathematics",
    description: "Step-by-step math notes for algebra, functions, and vectors.",
    classSlug: "class-11",
    accent: "from-orange-500 to-amber-500",
    chapters: [
      {
        slug: "functions-and-equations",
        title: "Functions and Equations",
        description: "Master the basics of class 11 functions with clear examples.",
        readingTime: "6 min read",
        updatedAt: "Updated recently",
        excerpt: "A helpful note for understanding algebraic relationships.",
      },
    ],
  },
  {
    slug: "biology-11",
    title: "Biology",
    description: "Class 11 biology notes for cell biology, organisms, and ecosystems.",
    classSlug: "class-11",
    accent: "from-lime-500 to-emerald-500",
    chapters: [
      {
        slug: "cell-systems",
        title: "Cell Systems",
        description: "Explore cell structure and function with easy revision notes.",
        readingTime: "6 min read",
        updatedAt: "Updated recently",
        excerpt: "A solid foundation for biology revision.",
      },
    ],
  },
  {
    slug: "computer-11",
    title: "Computer Science",
    description: "Introductory computer science notes for programming logic and digital systems.",
    classSlug: "class-11",
    accent: "from-indigo-500 to-violet-500",
    chapters: [
      {
        slug: "programming-basics",
        title: "Programming Basics",
        description: "Learn the logic behind computer programs with easy examples.",
        readingTime: "6 min read",
        updatedAt: "Updated recently",
        excerpt: "A beginner-friendly note for class 11 computer science.",
      },
    ],
  },
  {
    slug: "mathematics-10",
    title: "Mathematics",
    description: "Class 10 math notes with revision-friendly formulas and examples.",
    classSlug: "class-10",
    accent: "from-orange-500 to-yellow-500",
    chapters: [
      {
        slug: "linear-equations",
        title: "Linear Equations",
        description: "Practice solving linear equations with step-by-step guidance.",
        readingTime: "5 min read",
        updatedAt: "Updated recently",
        excerpt: "A simple note for exam-ready math practice.",
      },
    ],
  },
  {
    slug: "science-10",
    title: "Science",
    description: "Class 10 science notes for physical and life science concepts.",
    classSlug: "class-10",
    accent: "from-teal-500 to-green-500",
    chapters: [
      {
        slug: "matter-and-energy",
        title: "Matter and Energy",
        description: "Understand basic science ideas with clear examples and review.",
        readingTime: "5 min read",
        updatedAt: "Updated recently",
        excerpt: "A useful overview for class 10 science.",
      },
    ],
  },
  {
    slug: "english-10",
    title: "English",
    description: "English revision notes for class 10 grammar and comprehension.",
    classSlug: "class-10",
    accent: "from-sky-500 to-blue-500",
    chapters: [
      {
        slug: "grammar-basics",
        title: "Grammar Basics",
        description: "Build strong sentence and grammar skills for exams.",
        readingTime: "5 min read",
        updatedAt: "Updated recently",
        excerpt: "A compact note for class 10 English preparation.",
      },
    ],
  },
  {
    slug: "mathematics-9",
    title: "Mathematics",
    description: "Class 9 math notes with clear examples and step-by-step practice.",
    classSlug: "class-9",
    accent: "from-amber-500 to-orange-500",
    chapters: [
      {
        slug: "basic-algebra",
        title: "Basic Algebra",
        description: "Learn the fundamentals of algebra with easy-to-follow notes.",
        readingTime: "5 min read",
        updatedAt: "Updated recently",
        excerpt: "A great note for class 9 algebra review.",
      },
    ],
  },
  {
    slug: "science-9",
    title: "Science",
    description: "Sensitive science notes that cover class 9 physics and chemistry introductions.",
    classSlug: "class-9",
    accent: "from-emerald-500 to-teal-500",
    chapters: [
      {
        slug: "matter-and-energy-9",
        title: "Matter and Energy",
        description: "A gentle introduction to science concepts for class 9 students.",
        readingTime: "5 min read",
        updatedAt: "Updated recently",
        excerpt: "A simple study note for science beginning topics.",
      },
    ],
  },
  {
    slug: "computer-9",
    title: "Computer Science",
    description: "Introductory computer notes for class 9 digital skills.",
    classSlug: "class-9",
    accent: "from-indigo-500 to-purple-500",
    chapters: [
      {
        slug: "computing-basics",
        title: "Computing Basics",
        description: "Start with the basics of computers, software, and digital thinking.",
        readingTime: "5 min read",
        updatedAt: "Updated recently",
        excerpt: "A friendly intro note for class 9 computer science.",
      },
    ],
  },
];

export const notes: Note[] = [
  {
    slug: "units-and-measurements",
    title: "Units and Measurements",
    subjectSlug: "physics",
    classSlug: "class-12",
    description: "A calm introduction to the measurement language behind physics.",
    readingTime: "6 min read",
    updatedAt: "June 25, 2026",
    content: [
      {
        type: "paragraph",
        text:
          "Physics begins with observation. Every measurement is a comparison between a physical quantity and a standard unit. A strong foundation in units and measurements helps students understand the rest of the subject more clearly.",
      },
      {
        type: "heading",
        title: "Why measurement matters",
      },
      {
        type: "paragraph",
        text:
          "In science, numbers are not enough. We also need units, precision, and consistency. That is why SI units, dimensions, and significant figures form the backbone of physics study.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Tip: Always write the unit with every numerical answer. A correct number without a unit can lose marks in exams.",
      },
      {
        type: "heading",
        title: "Core ideas",
      },
      {
        type: "list",
        items: [
          "Physical quantities are classified as fundamental and derived.",
          "SI units provide a standard system for measurement across the world.",
          "Dimensional analysis helps verify formulas and relationships.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Warning: Avoid mixing units such as centimeters and meters without conversion before solving a problem.",
      },
      {
        type: "paragraph",
        text:
          "As you continue through the chapter, connect every formula to a real-world idea. Physics becomes easier when the symbols feel meaningful rather than abstract.",
      },
    ],
  },
  {
    slug: "laws-of-motion",
    title: "Newton's Laws of Motion",
    subjectSlug: "physics",
    classSlug: "class-12",
    description: "A clear look at force, inertia, and acceleration in motion.",
    readingTime: "8 min read",
    updatedAt: "June 18, 2026",
    content: [
      {
        type: "paragraph",
        text:
          "Newton's laws describe how objects respond when forces act upon them. These principles connect everyday experience with the mathematics of motion.",
      },
      {
        type: "heading",
        title: "First law of motion",
      },
      {
        type: "paragraph",
        text:
          "The first law tells us that an object remains at rest or continues moving at constant velocity unless an external force changes its state.",
      },
      {
        type: "heading",
        title: "Second law of motion",
      },
      {
        type: "paragraph",
        text:
          "The second law describes acceleration as directly proportional to the net force and inversely proportional to mass.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Tip: Write the net force equation carefully before solving any numerical problem.",
      },
    ],
  },
];

export function getClassBySlug(slug: string) {
  return classes.find((item) => item.slug === slug);
}

export function getSubjectBySlug(slug: string) {
  return subjects.find((item) => item.slug === slug);
}

export function getNoteBySlug(slug: string) {
  return notes.find((item) => item.slug === slug);
}

export function getSubjectByClassSlug(classSlug: string) {
  return subjects.filter((subject) => subject.classSlug === classSlug);
}

export function getAllNoteLinks() {
  return notes.map((note) => ({
    slug: note.slug,
    title: note.title,
    subjectSlug: note.subjectSlug,
    classSlug: note.classSlug,
  }));
}
