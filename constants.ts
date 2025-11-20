import { Profession } from './types';

export const PROFESSIONS: Profession[] = [
  // HEALTH (Kesehatan)
  {
    id: 'doctor',
    title: 'Doctor',
    description: 'General Practitioner in a modern hospital.',
    icon: '🩺',
    promptSuffix: 'wearing a clean white medical coat over professional attire, stethoscope around neck, standing in a bright modern hospital corridor, friendly and professional expression, identity clearly visible, sharp focus.',
    color: 'from-teal-400 to-emerald-600'
  },
  {
    id: 'surgeon',
    title: 'Surgeon',
    description: 'Ready for the operating theater.',
    icon: '😷',
    promptSuffix: 'wearing blue surgical scrubs, holding a surgical mask in hand (NOT on face), wearing surgical attire (cap optional), identity fully visible and identifiable, standing in a high-tech operating room, dramatic lighting.',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 'nurse',
    title: 'Nurse',
    description: 'Caring professional in a clinic.',
    icon: '🏥',
    promptSuffix: 'wearing professional nursing scrubs, ID badge visible, standing in a clean medical clinic or patient room, warm lighting, kind expression, identity clearly visible.',
    color: 'from-emerald-400 to-green-600'
  },
  {
    id: 'pharmacist',
    title: 'Pharmacist',
    description: 'Expert in medicine and healthcare.',
    icon: '💊',
    promptSuffix: 'wearing a white lab coat, standing in front of organized pharmacy shelves filled with medicine bottles, professional demeanor, bright lighting, identity clearly visible.',
    color: 'from-green-300 to-teal-500'
  },

  // EDUCATION (Pendidikan)
  {
    id: 'teacher',
    title: 'Teacher',
    description: 'Inspiring the next generation.',
    icon: '📚',
    promptSuffix: 'wearing smart casual professional teaching attire, holding a textbook, standing in a warm inviting classroom with a blackboard behind, educational atmosphere, identity clearly visible.',
    color: 'from-amber-400 to-orange-500'
  },
  {
    id: 'professor',
    title: 'Professor',
    description: 'Lecturing at a prestigious university.',
    icon: '🎓',
    promptSuffix: 'wearing a tweed jacket or formal blazer, standing at a podium in a university lecture hall with students in background (blurred), academic atmosphere, wisdom, identity clearly visible.',
    color: 'from-indigo-400 to-indigo-700'
  },

  // ENGINEERING & TECH (Teknik)
  {
    id: 'civil_engineer',
    title: 'Civil Engineer',
    description: 'Building the infrastructure of tomorrow.',
    icon: '👷',
    promptSuffix: 'wearing a safety vest over work clothes, holding a white hard hat under arm (no helmet on head), standing at a busy construction site with cranes in background, blue hour lighting, identity clearly visible.',
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 'architect',
    title: 'Architect',
    description: 'Designing modern skylines.',
    icon: '📐',
    promptSuffix: 'wearing stylish modern professional attire, holding rolled blueprints, standing in a modern glass-walled architecture studio with city skyline view, creative lighting, identity clearly visible.',
    color: 'from-slate-500 to-zinc-700'
  },
  {
    id: 'mechanic',
    title: 'Engineer/Mechanic',
    description: 'Master of machines and engines.',
    icon: '🔧',
    promptSuffix: 'wearing clean mechanic coveralls or engineering workshop attire, holding a wrench, standing in a high-tech workshop or hangar, industrial lighting, identity clearly visible.',
    color: 'from-gray-500 to-blue-600'
  },
  {
    id: 'software_eng',
    title: 'Software Engineer',
    description: 'Coding the future in a tech hub.',
    icon: '💻',
    promptSuffix: 'wearing modern tech-casual hoodie or t-shirt, sitting in a high-tech server room or modern startup office with multiple monitors displaying code, matrix style lighting, identity clearly visible.',
    color: 'from-violet-500 to-purple-600'
  },

  // CIVIL SERVICE / KEDINASAN
  {
    id: 'police',
    title: 'Police Officer',
    description: 'Serving and protecting the community.',
    icon: '👮',
    promptSuffix: 'wearing a formal police uniform with badge, no hat or hat held in hand, standing on a city street during the day, authoritative yet approachable, identity clearly visible.',
    color: 'from-blue-700 to-slate-800'
  },
  {
    id: 'army',
    title: 'Army Soldier',
    description: 'Defending the nation with honor.',
    icon: '🎖️',
    promptSuffix: 'wearing military camouflage fatigues, no helmet (or wearing a beret), standing on a military base with vehicles in background, golden hour sun, identity clearly visible.',
    color: 'from-green-700 to-olive-800'
  },
  {
    id: 'diplomat',
    title: 'Diplomat',
    description: 'Representing the state on the global stage.',
    icon: '🤝',
    promptSuffix: 'wearing a formal dark suit with a flag lapel pin, standing in a grand government hall or United Nations style podium, official and dignified, identity clearly visible.',
    color: 'from-slate-700 to-black'
  },
  {
    id: 'firefighter',
    title: 'Firefighter',
    description: 'Brave hero amidst the flames.',
    icon: '🔥',
    promptSuffix: 'wearing heavy firefighter turnout gear, holding helmet under arm, no helmet on head, identity clearly visible, standing in front of a fire truck, heroic lighting, no mask.',
    color: 'from-red-600 to-orange-700'
  },

  // LAW (Hukum)
  {
    id: 'lawyer',
    title: 'Lawyer',
    description: 'Advocate for justice in the courtroom.',
    icon: '⚖️',
    promptSuffix: 'wearing a sharp tailored business suit, standing in a classic law library with leather books or a courtroom, confident and persuasive look, identity clearly visible.',
    color: 'from-navy-600 to-blue-900'
  },
  {
    id: 'judge',
    title: 'Judge',
    description: 'Presiding over the court.',
    icon: '🔨',
    promptSuffix: 'wearing a traditional black judge\'s robe, holding a gavel, sitting at a high bench in a courtroom, solemn and wise expression, identity clearly visible.',
    color: 'from-zinc-800 to-black'
  },

  // CREATIVE & ARTS (Seni)
  {
    id: 'artist',
    title: 'Artist / Painter',
    description: 'Creating masterpieces in a studio.',
    icon: '🎨',
    promptSuffix: 'wearing paint-splattered artist smock or casual stylish clothes, holding a palette and brush, standing in a sunlit art studio with canvases in background, creative atmosphere, identity clearly visible.',
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 'musician',
    title: 'Musician',
    description: 'Performing on stage.',
    icon: '🎸',
    promptSuffix: 'wearing stylish stage outfit, holding a musical instrument (guitar or violin), standing on a stage with dramatic concert lighting, artistic and cool, identity clearly visible.',
    color: 'from-purple-600 to-fuchsia-600'
  },
  {
    id: 'photographer',
    title: 'Photographer',
    description: 'Capturing the world through a lens.',
    icon: '📸',
    promptSuffix: 'wearing practical photographer vest or stylish jacket, camera strap around neck, holding a professional camera, standing in an urban street or scenic nature spot, identity clearly visible.',
    color: 'from-stone-500 to-zinc-600'
  },

  // SCIENCE & SPACE (Sains)
  {
    id: 'scientist',
    title: 'Scientist',
    description: 'Discovering new breakthroughs.',
    icon: '🧪',
    promptSuffix: 'wearing a clean white lab coat, holding a test tube or tablet, standing in a modern high-tech laboratory with glassware, clean bright lighting, intelligent look, identity clearly visible.',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 'astronaut',
    title: 'Astronaut',
    description: 'Exploring the final frontier.',
    icon: '🚀',
    promptSuffix: 'wearing a futuristic white space suit, helmet held under arm (no helmet on head), standing inside a sci-fi spaceship corridor or on a planetary surface, dramatic lighting, identity clearly visible.',
    color: 'from-indigo-600 to-violet-800'
  },

  // SPORTS (Olahraga)
  {
    id: 'athlete',
    title: 'Pro Athlete',
    description: 'Ready for the big game.',
    icon: '🏆',
    promptSuffix: 'wearing professional sportswear or team jersey, standing in a stadium or arena with bright floodlights, athletic stance, energetic atmosphere, identity clearly visible.',
    color: 'from-yellow-500 to-orange-600'
  },

  // OTHERS
  {
    id: 'pilot',
    title: 'Airline Pilot',
    description: 'Captain of the skies.',
    icon: '✈️',
    promptSuffix: 'wearing a pilot uniform with epaulets, no hat or hat properly seated, no sunglasses, in an airplane cockpit with blue sky outside, professional, identity clearly visible.',
    color: 'from-sky-500 to-blue-700'
  },
  {
    id: 'chef',
    title: 'Executive Chef',
    description: 'Culinary master in a top kitchen.',
    icon: '👨‍🍳',
    promptSuffix: 'wearing a pristine white chef\'s uniform, standing in a professional stainless steel kitchen, holding a signature dish, warm ambient lighting, identity clearly visible.',
    color: 'from-orange-400 to-red-500'
  },
  {
    id: 'journalist',
    title: 'Journalist',
    description: 'Reporting live from the scene.',
    icon: '🎤',
    promptSuffix: 'wearing smart casual field reporter attire, holding a microphone, standing in a bustling city center or newsroom, press pass visible, dynamic, identity clearly visible.',
    color: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'executive',
    title: 'Business Executive',
    description: 'Leading industry from the top floor.',
    icon: '💼',
    promptSuffix: 'wearing a high-end luxury suit, standing in a corner office with floor-to-ceiling windows overlooking a metropolis skyline, confident, powerful, identity clearly visible.',
    color: 'from-slate-600 to-gray-800'
  },
  {
    id: 'farmer',
    title: 'Modern Farmer',
    description: 'Cultivating nature\'s bounty.',
    icon: '🌾',
    promptSuffix: 'wearing plaid shirt and denim overalls or durable farming gear, standing in a lush green field or orchard during golden hour, warm natural lighting, approachable, identity clearly visible.',
    color: 'from-green-600 to-emerald-700'
  }
];