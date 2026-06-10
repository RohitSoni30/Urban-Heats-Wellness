const ffmpeg = require('ffmpeg-static');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const videoPath = '/Users/rohitsoni/Downloads/Sauna-Website/The_motion_in_the_video_is_not (1).mp4';
const outputDir = '/Users/rohitsoni/Downloads/Sauna-Website/site/public/sequence';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

try {
  console.log(`Using ffmpeg at: ${ffmpeg}`);
  // Extract frames at 15fps, max 100 frames to keep it manageable
  execSync(`${ffmpeg} -y -i "${videoPath}" -vf "fps=15,scale=1920:-2" -q:v 2 "${outputDir}/frame_%04d.jpg"`, { stdio: 'inherit' });
  console.log('Extraction complete!');
} catch (error) {
  console.error('Error extracting frames:', error.message);
}
