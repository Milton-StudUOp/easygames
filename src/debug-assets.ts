console.log('Debug Asset Paths');
console.log('Environment:', import.meta.env.MODE);
console.log('DEV:', import.meta.env.DEV);
console.log('Base URL:', import.meta.env.BASE_URL);

import { getImagePath, getBoxPath, getBoardPath } from './utils/assetPaths';

console.log('Asset Paths Debug:');
console.log('Logo:', getImagePath('logo.png'));
console.log('Kids Box:', getBoxPath.kids());
console.log('Adult Box:', getBoxPath.adult());
console.log('Kids Board:', getBoardPath.kids());
console.log('Adult Board:', getBoardPath.adult());
console.log('Simple Board:', getBoardPath.simple());

// Test image loading
const img = new Image();
img.onload = () => console.log('Logo loaded successfully');
img.onerror = () => console.log('Logo failed to load');
img.src = getImagePath('logo.png');
