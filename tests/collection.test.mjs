import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { resolve } from 'node:path'

const prefix = existsSync('edition/package.json') ? '.edition-build/' : ''
const key = 'dsh.aihong.preferences.v1'
const old = 'dsh.skin-manager.preferences.v2'
const fixture = (t, conflict = false) => {
  const dom = new JSDOM('<body><aside data-pane="sidebar"></aside><main data-pane="conversation"></main><div id="panel"></div></body>',
    {url:'http://localhost/', pretendToBeVisual:true,runScripts:'outside-only'})
  const w = dom.window, doc = w.document, body = doc.body
  doc.documentElement.lang = 'zh'
  const panel = doc.querySelector('#panel')
  w.localStorage.setItem(old,JSON.stringify({linpianpian:{messageBrightness:71, plainProcess:true, unknownField:'not copied'},sulianyan:{messageBrightness:92},other:{id:1}}))
  if (conflict) body.setAttribute('data-dsh-mansui','')
  let def, model, component
  const cleanup = []
  w.__ModuleLoader__ = {load(v){assert.ok(!def); def=v}}
  w.eval(readFileSync(resolve(prefix+'lib/client.js'),'utf8'))
  assert.equal(def.id,'dsh-aihong-skin')
  const client = def.factory(name => {
    assert.equal(name,'react')
    return {useRef:()=>({current:panel}),useEffect:fn=>cleanup.push(fn()),createElement(){}}
  })
  const dispose = () => cleanup.splice(0).reverse().forEach(fn=>fn())
  t.after(()=>{dispose(); w.close()})
  client.apply({effect(fn){cleanup.push(fn())}, slots:{
    inject(name, fn){assert.equal(name,'settings.section');fn()},
    register(config, render){assert.equal(config.label(),'DSH 哀鸿');model=config.inject().manager;component=render},
  }})
  component()
  return {w,body,panel,model,dispose}
}

test('single installation switches all scenes, migrates only matching settings and restores defaults', async t => {
  const {model,body,w,panel,dispose}=fixture(t)
  const original=w.localStorage.getItem(old)
  const names = {linpianpian:'林翩翩', sulianyan:'苏怜烟', mansui:'满穗'}
  const english = {linpianpian:'Lin Pianpian', sulianyan:'Su Lianyan', mansui:'Man Sui'}
  const cards = [...panel.querySelectorAll('.ah-card')]
  assert.deepEqual(cards.map(card=>card.textContent.replace('当前','')),Object.values(names))
  for(const image of panel.querySelectorAll('img')) assert.ok(image.src.length > 10000, 'non-empty card artwork')
  assert.equal(model.values.messageBrightness,71)
  assert.equal(model.definition.settings.length,12)
  assert.ok(!w.localStorage.getItem(key).includes('other'))
  assert.ok(!w.localStorage.getItem(key).includes('unknownField'))
  model.update({messageBrightness:84})
  for(const id of ['sulianyan','mansui','linpianpian']){
    panel.querySelector('[data-skin="'+id+'"]').click()
    assert.equal(model.selected,id)
    assert.equal(w.document.title,names[id])
    assert.equal(panel.querySelector('.ah-fields h3').textContent,names[id])
    assert.equal(model.definition.titleEn,english[id])
    assert.equal(model.values.messageBrightness,({sulianyan:92,mansui:80,linpianpian:84})[id])
    assert.ok(body.hasAttribute('data-dsh-'+id))
    assert.equal(body.querySelectorAll('[data-lpp-background-stage]').length,1)
    assert.ok(body.querySelector('[data-'+id+'-stage]'))
    assert.ok(w.document.querySelector('[data-skin-chrome="skin-style"]').textContent.includes('body[data-dsh-'+id+']'))
  }
  model.update({sfwMode:{enabled:true,ranges:[],outside:'hidden'}})
  assert.equal(w.document.documentElement.dataset.lppArt,'hidden')
  model.select('default')
  assert.deepEqual([...body.querySelectorAll('[data-skin-owner]')],[panel], 'only the settings panel remains available')
  assert.equal(body.hasAttribute('data-dsh-aihong'),false)
  assert.equal(w.localStorage.getItem(old),original)
  assert.equal(JSON.parse(w.localStorage.getItem(key)).selected,'default')
  dispose()
  assert.equal(body.querySelectorAll('[data-skin-owner]').length,0)
  assert.equal(w.__dshAihongCollection,undefined)
})

test('legacy skin stays intact until disabled',async t=>{
  const {body,model,w}=fixture(t,true)
  assert.equal(model.conflict,true)
  assert.ok(body.hasAttribute('data-dsh-mansui'))
  assert.equal(body.querySelectorAll('[data-lpp-background-stage]').length,0)
  body.removeAttribute('data-dsh-mansui')
  await new Promise(done=>w.setTimeout(done,0))
  assert.equal(model.selected,'linpianpian')
})

test('failed switch restores previous skin without overwriting selection', t=>{
  const {body,model,w}=fixture(t)
  const set = body.setAttribute.bind(body)
  body.setAttribute = (name,v)=>{if(name==='data-dsh-mansui') throw Error('failed');set(name,v)}
  model.select('mansui')
  assert.equal(model.error,true)
  assert.equal(model.selected,'linpianpian')
  assert.ok(body.hasAttribute('data-dsh-linpianpian'))
  assert.equal(JSON.parse(w.localStorage.getItem(key)).selected,'linpianpian')
})

test('market and host compatibility match the tested Harness releases', () => {
  const manifest = JSON.parse(readFileSync(resolve(prefix + 'package.json'), 'utf8'))
  assert.equal(manifest.engines.dsh, '0.2.2-rc.5 || 0.3.0-rc.2 || 0.3.0-rc.3 || 0.3.0-rc.4 || 0.3.0-rc.5 || 0.4.0-rc.1')
  assert.equal(manifest.engines.dsh, manifest.peerDependencies['@deepseek-ai/dsh'])
  assert.equal(manifest.peerDependenciesMeta['@deepseek-ai/dsh'].optional, true)
})

test('runtime package includes the two locale entries, licensed previews and no extra loader rows', () => {
  const read = file => readFileSync(resolve(prefix+file))
  const manifest = JSON.parse(read('package.json'))
  assert.equal(manifest.name, 'dsh-aihong-skin')
  assert.equal(manifest.repository.url, 'git+https://github.com/AiNaer/dsh-aihong-skin.git')
  assert.equal(manifest.peerDependenciesMeta['@deepseek-ai/cordis'].optional, true)
  assert.deepEqual(manifest.dsh.client.inject, ['@deepseek-ai/dsh-client-ui-settings'])
  assert.equal(JSON.parse(read('skin.json')).wiring.id,'ui-skin-aihong')
  assert.ok(read(manifest.icon).length > 1024)
  for (const file of ['LICENSE', 'NOTICE', 'LICENSE-ASSETS.md']) assert.ok(read(file).length > 100)
  for (const [lang, title] of [['en','DSH aihong'],['zh','DSH 哀鸿']]) {
    assert.equal(JSON.parse(read('locale/'+lang+'.json')).meta.title, title)
  }
  for (const id of ['linpianpian','sulianyan','mansui']) {
    for (const mode of ['light','dark']) {
      assert.ok(read('preview/'+id+'/'+mode+'.webp').length > 8000)
    }
  }
})
