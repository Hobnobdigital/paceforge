import { AudioClip } from '@/types';

export const AUDIO_CLIPS: AudioClip[] = [
  // Countdown
  { id: 'three', category: 'countdown', path: '/audio/countdown/three.mp3', text: 'Three!' },
  { id: 'two', category: 'countdown', path: '/audio/countdown/two.mp3', text: 'Two!' },
  { id: 'one', category: 'countdown', path: '/audio/countdown/one.mp3', text: 'One!' },
  { id: 'countdown_321', category: 'countdown', path: '/audio/countdown/countdown_321.mp3', text: 'Three! Two! One!' },

  // Set Start — Motivational
  { id: 'lets_go_kwame', category: 'start', path: '/audio/start/lets_go_kwame.mp3', text: "Let's GO Kwamey! Time to work!" },
  { id: 'go_time', category: 'start', path: '/audio/start/go_time.mp3', text: 'GO! This is YOUR time! Leave NOTHING behind!' },
  { id: 'attack', category: 'start', path: '/audio/start/attack.mp3', text: "ATTACK IT! Every single rep! Let's GO!" },
  { id: 'show_me', category: 'start', path: '/audio/start/show_me.mp3', text: "Show me what you're made of Kwamey! GO!" },
  { id: 'no_excuses', category: 'start', path: '/audio/start/no_excuses.mp3', text: 'No excuses! No shortcuts! GIVE ME EVERYTHING!' },
  { id: 'beast_mode', category: 'start', path: '/audio/start/beast_mode.mp3', text: 'Beast mode ACTIVATED! Let\'s get it Kwamey!' },
  { id: 'own_it', category: 'start', path: '/audio/start/own_it.mp3', text: 'You OWN this set! Now PROVE IT!' },
  { id: 'fire', category: 'start', path: '/audio/start/fire.mp3', text: 'Light it UP! This is where champions are MADE!' },
  { id: 'dig_deep', category: 'start', path: '/audio/start/dig_deep.mp3', text: "DIG DEEP Kwamey! You've got MORE in the tank!" },
  { id: 'now', category: 'start', path: '/audio/start/now.mp3', text: 'RIGHT NOW! This is the moment! GO GO GO!' },
  { id: 'warrior', category: 'start', path: '/audio/start/warrior.mp3', text: 'Warrior mentality! Nothing can stop you! MOVE!' },
  { id: 'unleash', category: 'start', path: '/audio/start/unleash.mp3', text: 'UNLEASH IT! All that power! All that energy! NOW!' },

  // Rest / Recovery
  { id: 'great_work', category: 'rest', path: '/audio/rest/great_work.mp3', text: "GREAT work Kwamey! That's how it's done! Breathe." },
  { id: 'crushed_it', category: 'rest', path: '/audio/rest/crushed_it.mp3', text: 'You absolutely CRUSHED that set! Take your rest, you earned it.' },
  { id: 'incredible', category: 'rest', path: '/audio/rest/incredible.mp3', text: 'Incredible effort! Recovery time. Stay focused.' },
  { id: 'proud', category: 'rest', path: '/audio/rest/proud.mp3', text: "That's the Kwamey I know! Strong set. Recover and reload." },
  { id: 'halfway', category: 'rest', path: '/audio/rest/halfway.mp3', text: "Halfway there! You're doing amazing. Catch your breath." },
  { id: 'keep_going', category: 'rest', path: '/audio/rest/keep_going.mp3', text: "Don't stop now! Quick rest, then we go AGAIN!" },
  { id: 'respect', category: 'rest', path: '/audio/rest/respect.mp3', text: 'RESPECT! That intensity was unreal. Shake it off, next set incoming.' },
  { id: 'champion', category: 'rest', path: '/audio/rest/champion.mp3', text: "Champions don't quit! You're proving it right now. Rest up." },

  // Workout Complete
  { id: 'workout_done', category: 'complete', path: '/audio/complete/workout_done.mp3', text: "WORKOUT COMPLETE! Kwamey, you showed UP today! That's a CHAMPION's effort!" },
  { id: 'victory', category: 'complete', path: '/audio/complete/victory.mp3', text: 'VICTORY! Every rep, every set, you gave it ALL! Be proud of yourself!' },
  { id: 'legend', category: 'complete', path: '/audio/complete/legend.mp3', text: 'Absolute LEGEND! You left everything on the floor today! Recovery time!' },

  // Warnings
  { id: 'ten_seconds', category: 'warning', path: '/audio/warnings/ten_seconds.mp3', text: 'Ten seconds! Finish STRONG!' },
  { id: 'five_seconds', category: 'warning', path: '/audio/warnings/five_seconds.mp3', text: 'Five seconds! PUSH!' },
  { id: 'last_set', category: 'warning', path: '/audio/warnings/last_set.mp3', text: "LAST SET! Give me EVERYTHING you've got!" },
  { id: 'almost_there', category: 'warning', path: '/audio/warnings/almost_there.mp3', text: "Almost there! DON'T quit on me now!" },
];

export function getClipsByCategory(category: AudioClip['category']): AudioClip[] {
  return AUDIO_CLIPS.filter((clip) => clip.category === category);
}

export function getRandomClip(category: AudioClip['category'], excludeId?: string): AudioClip {
  const clips = getClipsByCategory(category).filter((c) => c.id !== excludeId);
  return clips[Math.floor(Math.random() * clips.length)];
}
