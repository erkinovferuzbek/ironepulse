export interface Exercise {
  id: string;
  name: string;
  category: string;
  img: string;
  video: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  equipment: string[];
  duration: string;
}

export const exercises: Exercise[] = [
  // Chest
  { id: 'bench-press', name: 'Bench Press', category: 'Chest', img: 'https://images.unsplash.com/photo-1652363722856-214ce6a06a44?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/rT7DgcrQWQE', difficulty: 'Intermediate', equipment: ['Barbell', 'Bench'], duration: '15 min' },
  { id: 'push-ups', name: 'Push Ups', category: 'Chest', img: 'https://images.unsplash.com/photo-1718633625616-e5f297177a26?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/IODxDxX7oi4', difficulty: 'Beginner', equipment: ['None'], duration: '10 min' },

  // Triceps
  { id: 'tricep-dips', name: 'Tricep Dips', category: 'Triceps', img: 'https://images.unsplash.com/photo-1530822847156-5df684ec5ee1?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/2z8JmcrW-As', difficulty: 'Beginner', equipment: ['Parallel Bars', 'Bench'], duration: '10 min' },
  { id: 'pushdowns', name: 'Pushdowns', category: 'Triceps', img: 'https://images.unsplash.com/photo-1734980339581-d46dced9adf5?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/2-LAMcpzHLU', difficulty: 'Beginner', equipment: ['Cable Machine'], duration: '10 min' },

  // Back
  { id: 'pull-ups', name: 'Pull Ups', category: 'Back', img: 'https://images.unsplash.com/photo-1605296867424-35fc25c9212a?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/eGo4IYlbE5g', difficulty: 'Intermediate', equipment: ['Pull-up Bar'], duration: '15 min' },
  { id: 'deadlift', name: 'Deadlift', category: 'Back', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/op9kVnSso6Q', difficulty: 'Advanced', equipment: ['Barbell'], duration: '20 min' },

  // Biceps
  { id: 'bicep-curl', name: 'Bicep Curl', category: 'Biceps', img: 'https://images.unsplash.com/photo-1598268030450-7a476f602bf6?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/ykJmrZ5v0BA', difficulty: 'Beginner', equipment: ['Dumbbells', 'Barbell'], duration: '10 min' },
  { id: 'hammer-curl', name: 'Hammer Curl', category: 'Biceps', img: 'https://images.unsplash.com/photo-1681040517791-aba993f05b2b?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/zC3nLlEvin4', difficulty: 'Beginner', equipment: ['Dumbbells'], duration: '10 min' },

  // Shoulders
  { id: 'overhead-press', name: 'Overhead Press', category: 'Shoulders', img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/8NIn4v_uT4Q', difficulty: 'Intermediate', equipment: ['Barbell', 'Dumbbells'], duration: '15 min' },
  { id: 'lateral-raises', name: 'Lateral Raises', category: 'Shoulders', img: 'https://plus.unsplash.com/premium_photo-1664299567740-34e1081e8100?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/3VcKaXpzqRo', difficulty: 'Beginner', equipment: ['Dumbbells'], duration: '10 min' },

  // Legs
  { id: 'squats', name: 'Squats', category: 'Legs', img: 'https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/gcNh17Ckjgg', difficulty: 'Beginner', equipment: ['None', 'Barbell'], duration: '15 min' },
  { id: 'lunges', name: 'Lunges', category: 'Legs', img: 'https://plus.unsplash.com/premium_photo-1663133854192-0f1efe797e00?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/D7KaRcUTQeE', difficulty: 'Beginner', equipment: ['None', 'Dumbbells'], duration: '15 min' },

  // Forearms
  { id: 'wrist-curls', name: 'Wrist Curls', category: 'Forearms', img: 'https://images.unsplash.com/photo-1688521010779-5a04998b6d1d?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/P69yosgsh2E', difficulty: 'Beginner', equipment: ['Barbell', 'Dumbbells'], duration: '8 min' },
  { id: 'reverse-curls', name: 'Reverse Curls', category: 'Forearms', img: 'https://images.unsplash.com/photo-1598575522694-d55ada5e48f4?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/3Uv08R_NToM', difficulty: 'Beginner', equipment: ['Barbell'], duration: '8 min' },

  // Calf
  { id: 'calf-raises', name: 'Calf Raises', category: 'Calf', img: 'https://plus.unsplash.com/premium_photo-1679635697818-2cdd42cbc6e0?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/gwLzBJYoWl4', difficulty: 'Beginner', equipment: ['None', 'Step'], duration: '10 min' },
  { id: 'seated-calf-raises', name: 'Seated Calf Raises', category: 'Calf', img: 'https://images.unsplash.com/photo-1571019613723-c7e5b75bd4c6?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/JpI426W9674', difficulty: 'Beginner', equipment: ['Machine'], duration: '10 min' },

  // ABS
  { id: 'crunches', name: 'Crunches', category: 'ABS', img: 'https://plus.unsplash.com/premium_photo-1661402015634-ecd5baa1481b?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/Xyd_ZGVNRmI', difficulty: 'Beginner', equipment: ['None'], duration: '10 min' },
  { id: 'plank', name: 'Plank', category: 'ABS', img: 'https://plus.unsplash.com/premium_photo-1661382292534-fdf10be6a1ec?auto=format&fit=crop&w=600&q=60', video: 'https://www.youtube.com/embed/pSHjTRCQxIw', difficulty: 'Beginner', equipment: ['None'], duration: '5 min' },
];

export const getExerciseById = (id: string) => {
  return exercises.find(ex => ex.id === id);
};

export const getExercisesByCategory = (category: string) => {
  return exercises.filter(ex => ex.category === category);
};

