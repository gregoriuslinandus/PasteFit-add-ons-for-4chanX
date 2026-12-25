import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const source = readFileSync('src/image.js','utf8').replaceAll('\r\n','\n');
const {outputFiles} = await build({
  entryPoints:['src/video.js'], bundle:true, minify:true, legalComments:'inline', write:false
});
const notice = '// Includes Mediabunny 1.66.8 (MPL-2.0). Original source: https://www.npmjs.com/package/mediabunny/v/1.66.8 and https://github.com/Vanilagy/mediabunny . License: https://mozilla.org/MPL/2.0/';
if (!source.endsWith('})();\n')) throw Error('Missing wrapper');
const script = source.slice(0,-6) + notice + '\n' + outputFiles[0].text + '})();\n';
const target = 'PasteFit.user.js';
if (process.argv.includes('--check')) {
  if (readFileSync(target,'utf8').replaceAll('\r\n','\n') !== script) throw Error('Run npm run build');
} else writeFileSync(target,script);
