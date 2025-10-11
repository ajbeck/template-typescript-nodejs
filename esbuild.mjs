import * as esbuild from 'esbuild';

const banner = `import { fileURLToPath } from 'url';
import { createRequire as topLevelCreateRequire } from 'module';
import { dirname as ddirname } from 'path';
const require = topLevelCreateRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = ddirname(__filename);`;

await esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: true,
  platform: 'node',
  target: ['node24'],
  tsconfig: 'tsconfig.build.json',
  outfile: 'dist/index.mjs',
  minify: true,
  format: 'esm',
  resolveExtensions: ['.ts', '.js'],
  banner: { js: banner },
  logLevel: 'info',
});
