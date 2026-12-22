import fs from 'node:fs';
import path from 'node:path';
import jsonminify from 'jsonminify';

const rootDir = path.resolve(import.meta.dirname, '..');
const outputDir = path.join(rootDir, 'dist');
const BUNDLE_NAME = 'slidecontent-vue';

const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf-8'));

// Vue versions supported by the published bundle (vue is external)
const VUE_PEER_RANGE = '^3.4.0';

// The bundle must only import vue: anything else would be a missing dependency.
const bundle = fs.readFileSync(path.join(outputDir, `${BUNDLE_NAME}.js`), 'utf-8');
const imports = [...bundle.matchAll(/(?<![@\w$.])(?:from|import)\s*["']([^"'./:][^"':]*)["']/g)].map((m) => m[1]);
const unexpected = imports.filter((name) => name !== 'vue');
if (unexpected.length) throw new Error(`Bundle imports unexpected packages: ${unexpected.join(', ')}`);

const distPackageJson = {
  name: pkg.name,
  version: pkg.version,
  description: pkg.description,
  author: pkg.author,
  repository: pkg.repository,
  bugs: pkg.bugs,
  homepage: pkg.homepage,
  keywords: pkg.keywords,
  type: 'module',
  peerDependencies: {
    vue: VUE_PEER_RANGE,
  },
  files: [`${BUNDLE_NAME}.js`, `${BUNDLE_NAME}.umd.cjs`, `${BUNDLE_NAME}.d.ts`],
  main: `./${BUNDLE_NAME}.umd.cjs`,
  module: `./${BUNDLE_NAME}.js`,
  types: `./${BUNDLE_NAME}.d.ts`,
  exports: {
    '.': {
      types: `./${BUNDLE_NAME}.d.ts`,
      import: `./${BUNDLE_NAME}.js`,
      require: `./${BUNDLE_NAME}.umd.cjs`,
    },
    './package.json': './package.json',
  },
};

fs.writeFileSync(path.join(outputDir, 'package.json'), jsonminify(JSON.stringify(distPackageJson, null, 2)));
console.log('Minified dist package.json generated successfully.');

fs.copyFileSync(path.join(rootDir, 'README.md'), path.join(outputDir, 'README.md'));
fs.copyFileSync(path.join(rootDir, 'src', `${BUNDLE_NAME}.d.ts`), path.join(outputDir, `${BUNDLE_NAME}.d.ts`));
console.log('README.md and type declarations copied to dist.');

// Files from public/ that do not belong to the package
for (const file of fs.readdirSync(outputDir)) {
  const keep = distPackageJson.files.includes(file) || ['package.json', 'README.md'].includes(file);
  if (!keep) {
    fs.rmSync(path.join(outputDir, file), { recursive: true, force: true });
    console.log(`${file} removed from dist.`);
  }
}
