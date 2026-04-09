export interface ProgramDay {
  id: number;
  name: string;
  exercises: string[]; // IDs from exerciseService
}

export interface Program {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  img: string;
  description: string;
  days: ProgramDay[];
}

export const programs: Program[] = [
  {
    id: 'beginner-7day',
    name: 'Beginner Full Body',
    level: 'Beginner',
    duration: '7 Days',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=70',
    description: 'A perfect start for newcomers. Focuses on building a foundation using core compound movements.',
    days: [
      {
        id: 1,
        name: 'Day 1: Upper Body Focus',
        exercises: ['push-ups', 'bench-press', 'pull-ups', 'overhead-press']
      },
      {
        id: 2,
        name: 'Day 2: Rest & Recovery',
        exercises: []
      },
      {
        id: 3,
        name: 'Day 3: Lower Body Focus',
        exercises: ['squats', 'lunges', 'calf-raises', 'plank']
      },
      {
        id: 4,
        name: 'Day 4: Rest & Recovery',
        exercises: []
      },
      {
        id: 5,
        name: 'Day 5: Full Body Blast',
        exercises: ['bench-press', 'deadlift', 'bicep-curl', 'crunches']
      },
      {
          id: 6,
          name: 'Day 6: Mobility',
          exercises: ['plank', 'lunges']
      },
      {
          id: 7,
          name: 'Day 7: Final Push',
          exercises: ['push-ups', 'pull-ups', 'squats', 'plank']
      }
    ]
  },
  {
    id: 'muscle-gain-split',
    name: 'Muscle Gain Split',
    level: 'Intermediate',
    duration: '5 Days',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=70',
    description: 'Designed for those with some experience looking to increase hypertrophy through isolated splits.',
    days: [
      {
        id: 1,
        name: 'Day 1: Chest & Triceps',
        exercises: ['bench-press', 'push-ups', 'tricep-dips', 'pushdowns']
      },
      {
        id: 2,
        name: 'Day 2: Back & Biceps',
        exercises: ['pull-ups', 'deadlift', 'bicep-curl', 'hammer-curl']
      },
      {
        id: 3,
        name: 'Day 3: Shoulders & Abs',
        exercises: ['overhead-press', 'lateral-raises', 'crunches', 'plank']
      },
      {
        id: 4,
        name: 'Day 4: Legs & Forearms',
        exercises: ['squats', 'lunges', 'wrist-curls', 'reverse-curls']
      },
      {
        id: 5,
        name: 'Day 5: Full Body Re-cap',
        exercises: ['bench-press', 'deadlift', 'overhead-press', 'squats']
      }
    ]
  },
  {
    id: 'home-hero',
    name: 'Home Hero (No Gear)',
    level: 'Beginner',
    duration: '4 Weeks',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=70',
    description: 'Transform your body from home with zero equipment needed. pure bodyweight efficiency.',
    days: [
      {
        id: 1,
        name: 'Day 1: Strength foundation',
        exercises: ['push-ups', 'squats', 'plank', 'crunches']
      },
      {
        id: 2,
        name: 'Day 2: Functional Cardio',
        exercises: ['lunges', 'plank', 'push-ups']
      },
      {
        id: 3,
        name: 'Day 3: Core Mastery',
        exercises: ['crunches', 'plank', 'squats']
      }
    ]
  }
];

export const getProgramById = (id: string) => {
  return programs.find(p => p.id === id);
};
