import { defineConfig, type UserConfig } from 'tsdown'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve, relative } from 'node:path'
import { studioPalette as violet } from './packages/sulianyan/scripts/palette.mjs'
import { studioPalette as blue } from './packages/mansui/scripts/palette.mjs'

const palettes = { sulianyan: violet, mansui: blue }
const root = resolve('src/client')
const read = (path: string) => readFileSync(path, 'utf8')
const data = (path: string) => 'data:image/' + path.split('.').pop() + ';base64,' + readFileSync(path).toString('base64')
const pluginId = JSON.parse(read('package.json')).name

// Build-time modules only: one Cordis factory, no nested loaders or eval.
const variants: NonNullable<UserConfig['plugins']> = [{
  name: 'aihong-variants',
  resolveId(source, importer) {
    if (source === 'aihong:previews') return '\0previews'
    if (source.startsWith('aihong:')) return resolve(root, source.slice(7), 'index.ts')
    if (!importer || !source.startsWith('./')) return
    const [id] = relative(root, importer).split(/[\\/]/)
    if (Object.hasOwn(palettes, id)) return resolve(root, id, source + '.ts')
  },
  load(path) {
    if (path === '\0previews') {
      const previews = Object.fromEntries(['linpianpian','sulianyan','mansui'].map(id =>
        [id, ['light','dark'].map(mode => data('preview/' + id + '/' + mode + '.webp'))]))
      return 'export default ' + JSON.stringify(previews)
    }
    const [id, file] = relative(root, path).split(/[\\/]/)
    if (!Object.hasOwn(palettes, id)) return
    const base = resolve('packages', id)
    if (file === 'identity.ts') return read(resolve(base, 'src', file))
    if (file === 'art.generated.ts') {
      const folder = resolve(base, 'assets/baked')
      const art = Object.fromEntries(readdirSync(folder).filter(f => /\.(png|webp)$/.test(f)).sort()
        .map(f => [f.split('.')[0], data(resolve(folder, f))]))
      return 'export const LINPIANPIAN_ART = ' + JSON.stringify(art)
    }
    const code = read(resolve(root, file))
    if (file !== 'skin.ts' && file !== 'sidebar-skin.ts') return code
    const style = palettes[id as keyof typeof palettes](code)
      .replaceAll('data-dsh-linpianpian', 'data-dsh-' + id)
      .replaceAll('data-linpianpian-stage', 'data-' + id + '-stage')
      .replaceAll("content: '林翩翩'", id === 'mansui' ? "content: '满穗'" : "content: '苏怜烟'")
    return file === 'skin.ts' ? style.replace('${SIDEBAR_CSS}', () =>
      '${SIDEBAR_CSS}\n' + read(resolve(base, 'src/stage.css'))) : style
  },
}]

export default defineConfig([
  { entry: { index: 'src/index.ts' }, outDir: 'lib', platform: 'node', format: 'esm',
    target: 'es2022', dts: false, clean: false, fixedExtension: false },
  { entry: { client: 'src/collection/index.ts' }, outDir: 'lib', platform: 'browser', format: 'cjs',
    target: 'es2022', dts: false, clean: false, sourcemap: true, plugins: variants,
    deps: { neverBundle: ['react'] },
    outputOptions: {
      entryFileNames: 'client.js',
      sourcemapExcludeSources: true,
      banner: 'window.__ModuleLoader__.load({ id: ' + JSON.stringify(pluginId) + ', factory: (require) => {',
      footer: 'return module.exports; } });',
      intro: 'var module = { exports: {} }; var exports = module.exports;',
      codeSplitting: false,
    },
  },
])
