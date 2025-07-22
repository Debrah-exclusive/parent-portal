// Simple build script for Vercel deployment

import { execSync } from 'child_process';
import fs from 'fs';

// Ensure the build directory exists and is clean
if (fs.existsSync('./dist')) {
  console.log('Cleaning previous build...');
  fs.rmSync('./dist', { recursive: true, force: true });
}

// Run the build command
console.log('Building the application...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('Build completed successfully!');
  
  // Create a _redirects file for SPA routing if it doesn't exist
  if (!fs.existsSync('./dist/_redirects')) {
    console.log('Creating _redirects file for SPA routing...');
    fs.writeFileSync('./dist/_redirects', '/* /index.html 200');
  }
  
  console.log('Deployment preparation complete!');
} catch (error) {
  console.error('Build failed:', error);
  process.exit(1);
}