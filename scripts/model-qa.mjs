import { validateBytes } from 'gltf-validator'
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'

export async function modelQA({ open, checks }) {
  const gt = process.argv.includes('--haetae')
  const vehicle = gt || process.argv.includes('--coupe')
  const location = gt ? 'haetae' : vehicle ? 'seolho' : 'ascent'
  const workspace = fileURLToPath(new URL('..', import.meta.url))
  const out = await build({
    entryPoints: [resolve(workspace, 'scripts/export-glb.js')],
    bundle: true,
    write: false,
    format: 'iife',
    target: 'es2020',
    minify: true,
  })
  const p = await open(1080, 840)
  await p.goto('http://127.0.0.1:4173/?qa&studio=' + location)
  await p.waitForFunction(
    (car) =>
      car ? window.nightline?.garage?.display?.name === car : window.nightline?.garage?.inspecting?.climb,
    gt ? 'Haetae' : vehicle ? 'Seolho' : null,
    { timeout: 12000 }
  )
  if (!vehicle)
    await p.waitForFunction(() =>
      ['face-full', 'gear-full'].every((key) => performance.getEntriesByName(key).length)
    )
  await p.waitForTimeout(410)
  p.on('console', (msg) => {
    if (msg.type() === 'warning' && !msg.text().includes('Multiple instances'))
      console.log(msg.text().slice(0, 160))
  })
  await p.addScriptTag({ content: out.outputFiles[0].text })
  const download = p.waitForEvent('download')
  const data = await p.evaluate((car) => window.packageMesh(car), vehicle)
  console.log(data)
  const file = await download
  const name = gt ? 'Haetae-GT.glb' : vehicle ? 'Seolho-S.glb' : 'Haesol-Ascent.glb'
  assert.equal(file.suggestedFilename(), name)
  assert.deepEqual(data.original, data.restored)
  assert.ok(data.original.triangles > 20000)
  if (vehicle) {
    assert.equal(data.channels.length, 1)
    assert.ok(data.channels[0].tracks >= 11)
  } else {
    assert.deepEqual(
      data.channels.map((c) => c.name),
      ['Walk', 'Sprint', 'Radio']
    )
    const last = data.channels.at(-1)
    assert.ok(last.touchMM < 0.15, 'GLB index to radio gap ' + last.touchMM + ' mm')
    assert.ok(last.peaks[2] > 0.5 && last.peaks[3] > 0.53 && last.peaks[4] > 0.45)
    assert.equal(data.original.morphs, 14)
    assert.ok(data.channels.every((c) => Math.max(...c.throat) > 0.01))
    assert.equal(data.original.skins, 7)
    assert.ok(data.channels.every((c) => c.moving > 16 && c.tracks > 15))
  }
  const target = resolve(workspace, 'models', name)
  const binary = fs.readFileSync(await file.path())
  assert.equal(binary.length, data.bytes)
  assert.equal(binary.toString('ascii', 0, 4), 'glTF')
  assert.equal(binary.readUint32LE(4), 2)
  assert.equal(binary.readUint32LE(8), data.bytes)
  const report = await validateBytes(binary, { maxIssues: 5000 })
  const { numErrors, numWarnings, numInfos } = report.issues
  const problems = report.issues.messages.filter((m) => m.severity < 2)
  console.log('Khronos GLB validation', numErrors, numWarnings, numInfos, problems.slice(0, 2))
  assert.equal(numErrors + numWarnings, 0)
  const json = JSON.parse(binary.toString('utf8', 20, 20 + binary.readUInt32LE(12)))
  if (vehicle) {
    const named = (prefix) => json.nodes.findIndex((n) => n.name?.startsWith(prefix + '_'))
    const shaft = named('steering'),
      hub = named('Fitted_wheel'),
      rim = named('Wrap')
    assert.ok(shaft >= 0 && hub >= 0 && rim >= 0 && named('Relay_crest') >= 0)
    assert.ok(json.nodes[shaft].children.includes(hub) && json.nodes[hub].children.includes(rim))
    assert.equal(named('Grip_pads'), -1, 'Empty display cars must not include driver gloves')
    assert.ok(
      json.animations[0].channels.some((c) => c.target.node === shaft && c.target.path === 'rotation')
    )
  } else {
    const rig = json.skins.find((s) => s.joints.length === 6)
    assert.ok(rig, 'bound hair must retain all six joints')
    const hands = json.skins.filter((s) => s.joints.length === 16),
      knees = json.skins.filter((s) => s.joints.length === 3)
    assert.equal(hands.length, 2, 'both gloves must retain three hinges per digit')
    assert.equal(knees.length, 2, 'both trouser legs must retain the mid-angle joint')
    for (const clip of json.animations) {
      const animated = new Set(
        clip.channels.filter((c) => c.target.path === 'rotation').map((c) => c.target.node)
      )
      // The tie itself follows the head, with five secondary hinges.
      assert.equal(rig.joints.filter((j) => animated.has(j)).length, 5)
      for (const hand of hands) assert.equal(hand.joints.filter((j) => animated.has(j)).length, 15)
      const weights = clip.channels.filter((c) => c.target.path === 'weights')
      assert.equal(weights.length, clip.name === 'Radio' ? 3 : 1)
      const throat = weights.find((c) => json.nodes[c.target.node].name.includes('throat'))
      assert.ok(throat)
      assert.deepEqual(json.meshes[json.nodes[throat.target.node].mesh].extras.targetNames, [
        'TurnLeft',
        'TurnRight',
        'LookUp',
        'LookDown',
      ])
      if (clip.name !== 'Radio')
        for (const knee of knees) assert.ok(knee.joints.every((j) => animated.has(j)))
    }
  }
  assert.ok((json.images || []).every((image) => !image.uri && image.bufferView != null))
  assert.ok(json.buffers.every((b) => !b.uri))
  const views = gt
    ? { 'gt19-asset': [5.06, 2.23, -8.719, 0.638], 'gt19-asset-back': [-5.79, 2.976, 8.19, 0.7, 0, 0.508] }
    : vehicle
      ? { 'coupe-asset': [4.6, 2.3, -8.27, 0.61], 'coupe-asset-back': [-5.7, 2.7, 7.95, 0.66, 0, 0.49] }
      : {
          'climb-asset': [1.41, 1.22, -3.57, 0.879],
          'climb-asset-face': [0.216, 1.559, -0.733, 1.536],
          'gear21-asset-hair': [-0.533, 1.6, 0.59, 1.422, 1, 0.17],
          'climb-asset-step': [3.65, 1.54, -1.62, 0.875, 0, 0.27],
          'radio32-asset': [0.37, 1.57, -0.904, 1.522, 2, 0.277],
          'climb-asset-sprint': [-3.7, 1.1, -1.59, 0.875, 1, 0.35],
        }
  if (vehicle) views[gt ? 'helm33-gt-asset' : 'helm33-s-asset'] = [0, 0, 0, 0, 0, gt ? 0.222 : 0, true]
  for (const [key, view] of Object.entries(views)) {
    const jpg = await p.evaluate((v) => window.inspectMesh(v), view)
    fs.writeFileSync('docs/screens/' + key + '.jpg', Buffer.from(jpg.split(',')[1], 'base64'))
  }
  fs.mkdirSync(resolve(workspace, 'models'), { recursive: true })
  fs.writeFileSync(target, binary)
  fs.writeFileSync(
    'docs/simulation/' + location + '-asset.json',
    JSON.stringify(
      {
        ...data,
        validation: { version: report.validatorVersion, numErrors, numWarnings, numInfos },
        embeddedImages: json.images?.length || 0,
      },
      null,
      2
    ) + '\n'
  )
  checks.push(name + ' GLB 2.0, complete embedded round-trip ' + data.restored.triangles + ' triangles')
  await p.close()
}
