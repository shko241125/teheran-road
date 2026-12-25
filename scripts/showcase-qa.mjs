import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
export async function showcaseQA({ open, checks }) {
  for (const [label, w, h, touch] of [
    ['wide', 1450, 940, false],
    ['mobile', 390, 844, true],
    ['small', 320, 640, true],
  ]) {
    const p = await open(w, h, touch)
    await p.goto(
      touch ? 'http://127.0.0.1:4173/showcase/index.html' : pathToFileURL(resolve('index.html')).href
    )
    await p.evaluate(() => document.fonts.ready)
    await p.waitForFunction(() => document.querySelector('#mainImage')?.naturalWidth > 0)
    const snap = async (name) =>
      p.screenshot({ path: '.tools/showcase-' + name + '-' + label + '.jpg', type: 'jpeg', quality: 94 })
    await snap('home')
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await p.locator('nav a').first().click()
    assert.ok((await p.locator('#list button').count()) > 0)
    await p.waitForTimeout(350)
    await snap('chapter')
    await p.locator('#strip button').nth(1).click()
    if (await p.locator('.frame .compare input').isVisible()) {
      const divider = p.locator('.frame .compare input')
      await divider.press('ArrowRight')
      assert.equal(await divider.inputValue(), '51')
    }
    await p.locator('#zoom').click()
    await p.waitForFunction(() => document.querySelector('dialog img').naturalWidth > 0)
    await snap('zoom')
    await p.locator('dialog .prev').click()
    await p.locator('.close').click()
    const all = await p.evaluate(async () => {
      const fail = []
      for (const section of builds) {
        for (const [file, description, old] of section.shots)
          for (const item of [file, old].filter(Boolean)) {
            let img = new Image()
            img.src = 'gallery/' + (item.includes('/') ? '' : 'v' + section.id + '/') + item + '.jpg'
            try {
              await img.decode()
            } catch {
              fail.push(item)
            }
          }
      }
      return fail
    })
    assert.deepEqual(all, [])
    await p.getByRole('button', { name: '시선', exact: true }).click()
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?studio=gaze$/)
    await p.locator('#strip button').nth(1).click()
    assert.ok(await p.locator('.frame .compare input').isVisible())
    await p.getByRole('button', { name: '출발 신호', exact: true }).click()
    assert.equal(await p.locator('#sceneLink').getAttribute('href'), 'gallery/v37/ready.html')
    await p.getByRole('button', { name: '기록차', exact: true }).click()
    assert.match(
      await p.locator('#sceneLink').getAttribute('href'),
      /\?mission=pace&ride=gt&paint=0&weather=sunset$/
    )
    assert.ok(await p.locator('#paceGuide').isVisible())
    assert.equal(await p.locator('#paceGuide').getAttribute('href'), 'gallery/v36/line.html')
    await p.getByRole('button', { name: '드라이브 초대장', exact: true }).click()
    assert.equal(await p.locator('#sceneLink').getAttribute('href'), 'gallery/v35/pass.html')
    assert.ok(!(await p.locator('#paceGuide').isVisible()))
    assert.ok(!(await p.locator('#gardenGuide').isVisible()))
    await p.getByRole('button', { name: '물시계', exact: true }).click()
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?visit=grove$/)
    assert.ok(await p.locator('#gardenGuide').isVisible())
    assert.equal(await p.locator('#gardenGuide').getAttribute('href'), 'gallery/v34/garden.html')
    await p.locator('#strip button').nth(1).click()
    await p.waitForFunction(() =>
      ['mainImage', 'old'].every((id) => document.getElementById(id).naturalWidth === 1580)
    )
    assert.ok(await p.locator('.frame .compare input').isVisible())
    await snap('garden')
    await p.getByRole('button', { name: '핸들', exact: true }).click()
    assert.ok(!(await p.locator('#gardenGuide').isVisible()))
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?studio=helm$/)
    await p.locator('#strip button').nth(2).click()
    await p.waitForFunction(() =>
      ['mainImage', 'old'].every((id) => document.getElementById(id).naturalWidth === 1120)
    )
    assert.ok(await p.locator('.frame .compare input').isVisible())
    await snap('helm')
    await p.getByRole('button', { name: '무전', exact: true }).click()
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?studio=radio$/)
    await p.locator('#strip button').nth(2).click()
    await p.waitForFunction(() => document.querySelector('#mainImage')?.naturalWidth === 390)
    assert.ok(await p.locator('.frame .compare input').isVisible())
    await snap('radio')
    await p.getByRole('button', { name: '첫 조작', exact: true }).click()
    assert.equal(await p.locator('#sceneLink').getAttribute('href'), 'gallery/v31/departure.html')
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#panels .track.ready')
    await p.evaluate(() => document.fonts.ready)
    await snap('departure')
    for (const [pick, key] of [
      ['quick', 'quick'],
      ['lite', 'lite'],
      ['board', 'board'],
      ['quick', 'fastBoard'],
      ['slow', 'board'],
      ['photo', 'photo'],
      ['quick', 'fastPhoto'],
      ['slow', 'photo'],
      ['ride', 'ride'],
    ]) {
      await p.locator('[data-pick=' + pick + ']').click()
      assert.equal(await p.locator('.track.ready').count(), 2)
      assert.ok(
        await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        'departure layout ' + w + ' ' + key
      )
      if (key === 'lite') assert.match(await p.locator('#play').getAttribute('href'), /lite=1/)
      if (key.toLowerCase().includes('photo')) {
        assert.match(await p.locator('#play').getAttribute('href'), /mission=summer/)
        assert.ok(await p.locator('[data-pick=lite]').isHidden())
      }
      for (const choice of [0, 1, 2, 3]) {
        await p.locator('#trial button').nth(choice).click()
        const total = await p.evaluate(
          ([key, choice]) => {
            const v = departures[key][1]
            return (v.trials[choice ? choice - 1 : v.middle].active / 1000).toFixed(3) + '초'
          },
          [key, choice]
        )
        assert.equal(await p.locator('#departure').textContent(), total)
      }
    }
    await p.locator('[data-pick=photo]').click()
    await p.locator('#toggle').click()
    await p.waitForFunction(() => {
      const r = document.getElementById('cursor')
      return Number(r.value) > 180 && Number(r.value) < Number(r.max)
    })
    await p.locator('#toggle').click()
    assert.equal(await p.locator('.track.ready').count(), 0)
    await p.locator('#cursor').press('End')
    await p.locator('summary').click()
    assert.equal(await p.locator('#samples td.median').count(), 2)
    assert.equal(await p.locator('.track.ready').count(), 2)
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await snap('departure-photo')
    await p.locator('header a').first().click()
    await p.waitForSelector('#mainImage')
    assert.match(await p.locator('#version').innerText(), /31/)
    checks.push(
      'Seven road, exit and aquarium profiles, three runs each, timeline and median at ' + w + ' px'
    )
    await p.getByRole('button', { name: '도로 카메라', exact: true }).click()
    assert.equal(await p.locator('#sceneLink').getAttribute('href'), 'gallery/v26/road.html')
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#cover[hidden]', { state: 'attached', timeout: 20000 })
    await p.locator('#models button').nth(2).click()
    assert.match(await p.locator('#label').innerText(), /왜건/)
    await p.locator('.brand').click()
    await p.waitForSelector('#mainImage')
    assert.match(await p.locator('#version').innerText(), /26/)
    checks.push('Orbit camera at a surveyed side road and return at ' + w + ' px')
    await p.getByRole('button', { name: '정지선', exact: true }).click()
    assert.equal(await p.locator('#sceneLink').getAttribute('href'), 'gallery/v25/signal.html')
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#chapters button')
    await p.locator('#slow').click()
    assert.match(await p.locator('#title').textContent(), /굽이/)
    await p.locator('.brand').click()
    await p.waitForSelector('#mainImage')
    assert.match(await p.locator('#version').innerText(), /25/)
    checks.push('Signal and bend playback from journal, then return to build 25 at ' + w + ' px')
    await p.getByRole('button', { name: '여름 엽서', exact: true }).click()
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?mission=summer$/)
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#loading', { state: 'hidden', timeout: 25000 })
    await p.waitForSelector('#focusHint')
    assert.match(await p.locator('#goal').textContent(), /접어 둔 여름/)
    await snap('album')
    await p.goBack()
    await p.waitForSelector('#mainImage')
    checks.push('Start taking summer pictures from the journal and return at ' + w + ' px')
    await p.getByRole('button', { name: '유리홀', exact: true }).click()
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?visit=steel$/)
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#loading', { state: 'hidden', timeout: 25000 })
    await p.waitForFunction(() => document.querySelector('#goal')?.textContent === '포스코센터')
    assert.equal(await p.locator('#use').innerText(), '차량 안내')
    await snap('steel')
    await p.goBack()
    await p.waitForSelector('#mainImage')
    checks.push('Launch from the gallery at 440 and return at ' + w + ' px')
    await p.getByRole('button', { name: '글라스타워', exact: true }).click()
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?visit=glass$/)
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#loading', { state: 'hidden', timeout: 25000 })
    await p.waitForFunction(() => document.querySelector('#goal')?.textContent === '글라스타워')
    assert.equal(await p.locator('#use').innerText(), '차량 안내')
    await snap('forecourt')
    await p.goBack()
    await p.waitForSelector('#mainImage')
    checks.push('Launch from the gallery at Glass Tower and return at ' + w + ' px')
    await p.getByRole('button', { name: '건물 높이', exact: true }).click()
    assert.match(await p.locator('#sceneLink').getAttribute('href'), /\?atlas=heights$/)
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#mapRoofs[aria-pressed="true"]', { timeout: 25000 })
    await p.locator('[data-stop="2"]').click()
    assert.match(await p.locator('#maphint').innerText(), /글라스타워.*138 m.*32층.*건축물대장/)
    await snap('atlas')
    await p.goBack()
    await p.waitForSelector('#mainImage')
    checks.push('Compare journal to height atlas and back at ' + w + ' px')
    await p.getByRole('button', { name: '삼성역 출발', exact: true }).click()
    assert.equal(await p.locator('#sceneLink').getAttribute('href'), 'gallery/v22/start.html')
    await p.locator('#sceneLink').click()
    await p.waitForSelector('#tracks .ready')
    await p.evaluate(() => document.fonts.ready)
    await snap('start')
    for (const [k, label] of ['mobile', 'slow', 'slow-lite', 'desktop', 'offline'].entries()) {
      await p.locator('[data-env="' + label + '"]').click()
      assert.equal(await p.locator('#tracks .ready').count(), 2)
      assert.equal(await p.locator('#stages tr').count(), label === 'offline' ? 5 : 6)
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
      if (k === 2) assert.match(await p.locator('#play').getAttribute('href'), /lite=1/)
    }
    await p.locator('[data-env=slow]').click()
    await p.locator('#trials button').nth(1).click()
    assert.equal(
      await p.locator('#diff').innerText(),
      await p.evaluate(() => (results.slow[1].trials[0].total / 1000).toFixed(3) + '초')
    )
    await p.locator('#replay').click()
    await p.waitForFunction(() => Number(document.querySelector('input[type=range]').value) > 60)
    await p.locator('#replay').click()
    assert.equal(await p.locator('#tracks .ready').count(), 0)
    await p.locator('input[type=range]').press('End')
    assert.equal(await p.locator('#tracks .ready').count(), 2)
    await p.locator('summary').click()
    await snap('durations')
    await p.locator('header a').first().click()
    await p.waitForSelector('#mainImage')
    checks.push('Five profiles, three readings, replay controls and chart navigation at ' + w + ' px')
    if (await p.evaluate(() => !!document.documentElement.dataset.studio)) {
      await p.getByRole('button', { name: '3D 전시실', exact: true }).click()
      assert.equal(await p.locator('#sceneLink').getAttribute('href'), '../studio/')
      assert.equal(await p.locator('#sceneLink').innerText(), '3D 전시실 열기')
    }
    if (w === 320) {
      await p.getByRole('button', { name: '별의 답장', exact: true }).click()
      await p.locator('#sceneLink').click()
      await p.waitForFunction(
        () =>
          document.querySelector('#loading')?.hidden === true &&
          document.body.classList.contains('paperRun')
      )
      assert.equal(await p.locator('#use').innerText(), '출발')
      await p.screenshot({ path: '.tools/paper-small-direct.jpg', quality: 90 })
    } else {
      await p.locator('.play').click()
      await p.waitForFunction(() => document.querySelector('#loading')?.hidden === true, null, {
        timeout: 23000,
      })
      assert.equal(await p.title(), '테헤란로 심야선')
    }
    await p.close()
  }
  checks.push('Local and hosted build journals, gallery, full screen, play link and all images')
}

export async function onlineQA({ open, checks, browser }) {
  const p = await open(1360, 836)
  const url = 'https://shko241125.github.io/teheran-road/'
  const response = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 })
  assert.equal(response.status(), 200)
  await p.waitForFunction(() => document.getElementById('mainImage')?.naturalWidth > 0, null, {
    timeout: 16000,
  })
  const stage = await p.locator('#version').innerText()
  console.log('Live', stage)
  if (process.argv.includes('--check-download')) {
    const pending = p.waitForEvent('download', { timeout: 25000 })
    await p.locator('a.down').click()
    const download = await pending
    const file = resolve('.tools/offline-download.html')
    assert.equal(download.suggestedFilename(), 'Nightline.html')
    await download.saveAs(file)
    assert.ok(readFileSync(file).equals(readFileSync('Nightline.html')))
    const offline = await browser.newPage()
    await offline.context().setOffline(true)
    await offline.goto(pathToFileURL(file).href)
    await offline.waitForFunction(() => document.getElementById('loading')?.hidden)
    await offline.keyboard.press('v')
    await offline.waitForFunction(() => document.body.classList.contains('inCabin'))
    await offline.close()
    checks.push(
      'Downloaded standalone matches release bytes and opens without network, including cabin view'
    )
    console.log('Downloaded copy matches and runs offline')
  }
  await p.locator('nav a').first().click()
  await p.screenshot({
    path: '.tools/online-' + stage.replace(/[^0-9]/g, '') + '.jpg',
    type: 'jpeg',
    quality: 90,
  })
  await p.locator('.play').click()
  await p.waitForFunction(() => document.querySelector('#loading')?.hidden, null, { timeout: 60000 })
  assert.equal(await p.title(), '테헤란로 심야선')
  await p.keyboard.press('v')
  await p.waitForFunction(() => document.body.classList.contains('inCabin'))
  await p.keyboard.press('g')
  await p.waitForFunction(() => !document.querySelector('#showroom').hidden)
  await p.locator('#inspectMode').click()
  await p.locator('#gearRack button').nth(1).click()
  await p.locator('#frameRack button').nth(3).click()
  await p.waitForTimeout(530)
  await p.screenshot({ path: '.tools/online-face.jpg', type: 'jpeg' })
  console.log('Public game and inspection view OK')
  if (process.argv.includes('--check-rain')) {
    await p.goto(url + '#build-10')
    await p.locator('#sceneLink').click({ timeout: 9000 })
    await p.waitForFunction(() => document.querySelector('#loading')?.hidden, null, { timeout: 30000 })
    assert.equal(new URL(p.url()).searchParams.get('weather'), 'shower')
    await p.keyboard.down('w')
    await p.waitForTimeout(2100)
    await p.screenshot({ path: '.tools/online-shower.jpg', type: 'jpeg', quality: 93 })
    await p.keyboard.up('w')
    await p.locator('#menu').click()
    assert.match(await p.locator('#precip').innerText(), /소나기/)
    assert.match(await p.locator('#lighting').innerText(), /저녁/)
    checks.push('Public rain comparison link to evening shower drive')
    console.log('Public shower drive OK')
  }
  if (process.argv.includes('--check-paper')) {
    await p.goto(url + '#build-08')
    await p.locator('#sceneLink').click({ timeout: 9000 })
    await p.waitForFunction(
      () => document.body.classList.contains('paperRun') && document.querySelector('#loading')?.hidden
    )
    await p.keyboard.press('e')
    await p.keyboard.press('a')
    await p.waitForFunction(() => document.querySelector('#paperChain i.good'), null, { timeout: 7000 })
    await p.screenshot({ path: '.tools/online-paper.jpg', quality: 93 })
    checks.push('Direct link into public paper mission, first pickup')
    console.log('Public paper pickup OK')
  }
  await p.close()
  checks.push('Public gallery opens ' + stage + ' with a loaded scene, cockpit and character preview')
}
