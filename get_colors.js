const Vibrant = require('node-vibrant');

Vibrant.from('d:\\LifeSwap\\logo.png').getPalette()
  .then((palette) => {
    console.log('Vibrant:', palette.Vibrant.hex);
    console.log('Muted:', palette.Muted ? palette.Muted.hex : 'N/A');
    console.log('DarkVibrant:', palette.DarkVibrant ? palette.DarkVibrant.hex : 'N/A');
    console.log('DarkMuted:', palette.DarkMuted ? palette.DarkMuted.hex : 'N/A');
    console.log('LightVibrant:', palette.LightVibrant ? palette.LightVibrant.hex : 'N/A');
    console.log('LightMuted:', palette.LightMuted ? palette.LightMuted.hex : 'N/A');
  })
  .catch((err) => {
    console.error('Error extracting colors:', err);
  });
