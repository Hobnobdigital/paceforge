import * as fs from 'fs';
import * as path from 'path';

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

if (!ELEVENLABS_API_KEY) {
  console.error('Error: ELEVENLABS_API_KEY environment variable is not set');
  console.error('Set it with: export ELEVENLABS_API_KEY=your_key_here');
  process.exit(1);
}

const VOICE_ID = 'pNInz6obpgDQGcFmaJgB'; // Adam — deep male
const MODEL_ID = 'eleven_multilingual_v2';

const VOICE_SETTINGS = {
  stability: 0.3,
  similarity_boost: 0.75,
  style: 0.8,
  use_speaker_boost: true,
};

// All audio clips to generate
const CLIPS = [
  // Countdown
  { path: 'public/audio/countdown/three.mp3', text: 'Three!' },
  { path: 'public/audio/countdown/two.mp3', text: 'Two!' },
  { path: 'public/audio/countdown/one.mp3', text: 'One!' },
  { path: 'public/audio/countdown/countdown_321.mp3', text: 'Three! Two! One!' },

  // Set Start
  { path: 'public/audio/start/lets_go_kwame.mp3', text: "Let's GO Kwamey! Time to work!" },
  { path: 'public/audio/start/go_time.mp3', text: 'GO! This is YOUR time! Leave NOTHING behind!' },
  { path: 'public/audio/start/attack.mp3', text: "ATTACK IT! Every single rep! Let's GO!" },
  { path: 'public/audio/start/show_me.mp3', text: "Show me what you're made of Kwamey! GO!" },
  { path: 'public/audio/start/no_excuses.mp3', text: 'No excuses! No shortcuts! GIVE ME EVERYTHING!' },
  { path: 'public/audio/start/beast_mode.mp3', text: "Beast mode ACTIVATED! Let's get it Kwamey!" },
  { path: 'public/audio/start/own_it.mp3', text: 'You OWN this set! Now PROVE IT!' },
  { path: 'public/audio/start/fire.mp3', text: 'Light it UP! This is where champions are MADE!' },
  { path: 'public/audio/start/dig_deep.mp3', text: "DIG DEEP Kwamey! You've got MORE in the tank!" },
  { path: 'public/audio/start/now.mp3', text: 'RIGHT NOW! This is the moment! GO GO GO!' },
  { path: 'public/audio/start/warrior.mp3', text: 'Warrior mentality! Nothing can stop you! MOVE!' },
  { path: 'public/audio/start/unleash.mp3', text: 'UNLEASH IT! All that power! All that energy! NOW!' },

  // Rest
  { path: 'public/audio/rest/great_work.mp3', text: "GREAT work Kwamey! That's how it's done! Breathe." },
  { path: 'public/audio/rest/crushed_it.mp3', text: 'You absolutely CRUSHED that set! Take your rest, you earned it.' },
  { path: 'public/audio/rest/incredible.mp3', text: 'Incredible effort! Recovery time. Stay focused.' },
  { path: 'public/audio/rest/proud.mp3', text: "That's the Kwamey I know! Strong set. Recover and reload." },
  { path: 'public/audio/rest/halfway.mp3', text: "Halfway there! You're doing amazing. Catch your breath." },
  { path: 'public/audio/rest/keep_going.mp3', text: "Don't stop now! Quick rest, then we go AGAIN!" },
  { path: 'public/audio/rest/respect.mp3', text: 'RESPECT! That intensity was unreal. Shake it off, next set incoming.' },
  { path: 'public/audio/rest/champion.mp3', text: "Champions don't quit! You're proving it right now. Rest up." },

  // Complete
  { path: 'public/audio/complete/workout_done.mp3', text: "WORKOUT COMPLETE! Kwamey, you showed UP today! That's a CHAMPION's effort!" },
  { path: 'public/audio/complete/victory.mp3', text: 'VICTORY! Every rep, every set, you gave it ALL! Be proud of yourself!' },
  { path: 'public/audio/complete/legend.mp3', text: 'Absolute LEGEND! You left everything on the floor today! Recovery time!' },

  // Warnings
  { path: 'public/audio/warnings/ten_seconds.mp3', text: 'Ten seconds! Finish STRONG!' },
  { path: 'public/audio/warnings/five_seconds.mp3', text: 'Five seconds! PUSH!' },
  { path: 'public/audio/warnings/last_set.mp3', text: "LAST SET! Give me EVERYTHING you've got!" },
  { path: 'public/audio/warnings/almost_there.mp3', text: "Almost there! DON'T quit on me now!" },
];

async function generateClip(clip: { path: string; text: string }, retries = 3): Promise<boolean> {
  const outputPath = path.resolve(clip.path);

  // Skip if file already exists
  if (fs.existsSync(outputPath)) {
    console.log(`  ✓ Skipping (exists): ${clip.path}`);
    return true;
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': ELEVENLABS_API_KEY!,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify({
            text: clip.text,
            model_id: MODEL_ID,
            voice_settings: VOICE_SETTINGS,
            output_format: 'mp3_44100_128',
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const buffer = Buffer.from(await response.arrayBuffer());

      // Ensure directory exists
      const dir = path.dirname(outputPath);
      fs.mkdirSync(dir, { recursive: true });

      fs.writeFileSync(outputPath, buffer);
      console.log(`  ✓ Generated: ${clip.path} (${buffer.length} bytes)`);
      return true;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error(`  ✗ Attempt ${attempt}/${retries} failed for ${clip.path}: ${msg}`);
      if (attempt < retries) {
        const delay = 1000 * Math.pow(2, attempt - 1);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
  return false;
}

async function main() {
  console.log('╔══════════════════════════════════════════════╗');
  console.log('║   PaceForge — ElevenLabs Audio Generator    ║');
  console.log('╚══════════════════════════════════════════════╝');
  console.log(`\nVoice ID: ${VOICE_ID}`);
  console.log(`Model: ${MODEL_ID}`);
  console.log(`Total clips: ${CLIPS.length}\n`);

  let success = 0;
  let failed = 0;
  let skipped = 0;

  for (let i = 0; i < CLIPS.length; i++) {
    const clip = CLIPS[i];
    console.log(`[${i + 1}/${CLIPS.length}] "${clip.text.substring(0, 50)}..."`);

    if (fs.existsSync(path.resolve(clip.path))) {
      skipped++;
      console.log(`  ✓ Skipping (exists)`);
    } else {
      const ok = await generateClip(clip);
      if (ok) success++;
      else failed++;

      // Rate limit delay
      if (i < CLIPS.length - 1) {
        await new Promise((r) => setTimeout(r, 500));
      }
    }
  }

  console.log('\n════════════════════════════════════');
  console.log(`✓ Generated: ${success}`);
  console.log(`⊘ Skipped: ${skipped}`);
  console.log(`✗ Failed: ${failed}`);
  console.log('════════════════════════════════════\n');

  if (failed > 0) {
    process.exit(1);
  }
}

main();
