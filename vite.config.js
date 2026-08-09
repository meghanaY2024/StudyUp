import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Auto-copy logo asset if needed
const logoSource = 'C:/Users/HP/.gemini/antigravity-ide/brain/e802a934-0041-4d21-9bfa-c5546f99a6d1/media__1786114934102.jpg';
const publicDir = path.resolve(__dirname, 'public');
const logoDest = path.resolve(publicDir, 'studyup-logo.png');

try {
  if (fs.existsSync(logoSource)) {
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    fs.copyFileSync(logoSource, logoDest);
  }
} catch (err) {
  // Silent fallback
}

// Auto-sanitize video filenames in public/content/videos to prevent special character URL breakages
const videosDir = path.resolve(publicDir, 'content/videos');
try {
  if (fs.existsSync(videosDir)) {
    const files = fs.readdirSync(videosDir);
    files.forEach((file) => {
      // Finance
      if (file.includes('3 financial literacy tips')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'finance-02.mp4'));
      } else if (file.includes('The only financial advice')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'finance-03.mp4'));
      } else if (file.includes('finance video') && !file.startsWith('finance-01')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'finance-01.mp4'));
      }

      // Web Development
      else if (file.includes('Web Development Explained in 60 Seconds')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'web-01.mp4'));
      } else if (file.includes('Become a Front-End Developer')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'web-02.mp4'));
      } else if (file.includes('Roadmap to Web Development')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'web-03.mp4'));
      }

      // Hardware
      else if (file.includes('How Does an Electric Car Work')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'hardware-01.mp4'));
      } else if (file.includes('Meet the High Power Microwave')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'hardware-02.mp4'));
      } else if (file.includes('Resistor, Capacitor and Inductor')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'hardware-03.mp4'));
      }

      // Language
      else if (file.includes('A confusing day at the restaurant')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'language-01.mp4'));
      } else if (file.includes('German Is Always Different')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'language-02.mp4'));
      } else if (file.includes('Speak fast and clear')) {
        fs.renameSync(path.join(videosDir, file), path.join(videosDir, 'language-03.mp4'));
      }
    });
  }
} catch (e) {
  // Silent fallback
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    watch: {
      ignored: ['**/*.md', '**/node_modules/**', '**/.git/**']
    }
  }
});
