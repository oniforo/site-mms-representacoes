/**
 * Regenerates app/opengraph-image.png — the link preview card.
 *
 * Run it whenever the represented brands or the card's copy change:
 *
 *     pnpm og
 *
 * The card's content comes from app/data/, so it stays in step with the site:
 * the headline from texts.json (`og.title`), the eyebrow from `hero.eyebrow`,
 * and the factory list from brands.json. The wording of the image's alt text
 * lives in app/opengraph-image.alt.txt and is written by hand — update it if
 * the card's content changes meaningfully.
 *
 * There are no dependencies. The card is laid out as HTML, rendered by a
 * headless Chromium already on the machine, and captured through the DevTools
 * Protocol over Node's built-in WebSocket. It renders at 2x and captures at
 * half scale, which yields a crisp 1200x630 without an image library.
 *
 * Set CHROME_PATH if your browser isn't in one of the usual locations.
 */

import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUTPUT = path.join(ROOT, 'app', 'opengraph-image.png')

// Open Graph's recommended size. Facebook and WhatsApp only use the wide card
// layout at 600px or more, so going smaller costs the large preview entirely.
const WIDTH = 1200
const HEIGHT = 630

const BROWSERS = [
    process.env.CHROME_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
].filter(Boolean)

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const readJson = relative =>
    JSON.parse(fs.readFileSync(path.join(ROOT, relative), 'utf8'))

const findBrowser = () => {
    const found = BROWSERS.find(candidate => fs.existsSync(candidate))
    if (!found) {
        throw new Error(
            'No Chromium-based browser found. Install Chrome or Edge, or set CHROME_PATH ' +
            'to the browser executable.'
        )
    }
    return found
}

const buildHtml = () => {
    const texts = readJson('app/data/texts.json')
    const brands = readJson('app/data/brands.json')
    const logo = fs.readFileSync(path.join(ROOT, 'app/images/icons/logo-white.png')).toString('base64')

    const eyebrow = texts.hero.eyebrow
    const title = texts.og.title
    const factories = brands.map(brand => brand.nome).join(' · ')

    return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    background: #0F1330;
    color: #fff;
    padding: 72px 80px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-family: Archivo, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .logo { height: 54px; width: auto; display: block; }
  .eyebrow {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 20px;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: #FD7014;
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 44px;
  }
  .eyebrow i { width: 14px; height: 14px; background: #FD7014; display: block; }
  h1 {
    font-variation-settings: 'wdth' 112;
    font-weight: 800;
    text-transform: uppercase;
    font-size: 88px;
    line-height: 1;
    letter-spacing: -.02em;
    margin-top: 26px;
    max-width: 15ch;
  }
  .foot { display: flex; align-items: center; gap: 28px; }
  .rule { flex: 1; height: 3px; background: #FD7014; }
  .factories {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 25px;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, .82);
    white-space: nowrap;
  }
</style></head>
<body>
  <div>
    <img class="logo" src="data:image/png;base64,${logo}" alt="">
    <p class="eyebrow"><i></i>${eyebrow}</p>
    <h1>${title}</h1>
  </div>
  <div class="foot">
    <span class="factories">${factories}</span>
    <span class="rule"></span>
  </div>
</body></html>`
}

const connect = async debuggerUrl => {
    const ws = new WebSocket(debuggerUrl)
    await new Promise((resolve, reject) => {
        ws.addEventListener('open', resolve)
        ws.addEventListener('error', () => reject(new Error('Could not open a DevTools connection')))
    })

    let nextId = 0
    const pending = new Map()

    ws.addEventListener('message', event => {
        const message = JSON.parse(event.data)
        if (message.id && pending.has(message.id)) {
            pending.get(message.id)(message.result)
            pending.delete(message.id)
        }
    })

    const send = (method, params = {}) => new Promise(resolve => {
        const id = ++nextId
        pending.set(id, resolve)
        ws.send(JSON.stringify({ id, method, params }))
    })

    return { send, close: () => ws.close() }
}

// --remote-debugging-port=0 lets the browser pick a free port and write it here,
// which avoids collisions with anything else already listening.
const readDebugPort = async profileDir => {
    const portFile = path.join(profileDir, 'DevToolsActivePort')
    for (let attempt = 0; attempt < 80; attempt++) {
        if (fs.existsSync(portFile)) {
            const [port] = fs.readFileSync(portFile, 'utf8').split('\n')
            if (port) return Number(port)
        }
        await sleep(250)
    }
    throw new Error('The browser never reported a debugging port')
}

const main = async () => {
    if (typeof WebSocket === 'undefined') {
        throw new Error(`Node 22 or newer is required for its built-in WebSocket (running ${process.version})`)
    }

    const browser = findBrowser()
    const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'og-card-'))
    const htmlFile = path.join(workDir, 'card.html')
    const profileDir = path.join(workDir, 'profile')

    fs.writeFileSync(htmlFile, buildHtml(), 'utf8')

    const proc = spawn(browser, [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--remote-debugging-port=0',
        `--user-data-dir=${profileDir}`,
        'about:blank',
    ], { stdio: 'ignore' })

    let client
    try {
        const port = await readDebugPort(profileDir)
        const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json()
        const page = targets.find(target => target.type === 'page')
        if (!page) throw new Error('The browser exposed no page to drive')

        client = await connect(page.webSocketDebuggerUrl)
        await client.send('Page.enable')
        await client.send('Runtime.enable')
        await client.send('Emulation.setDeviceMetricsOverride', {
            width: WIDTH,
            height: HEIGHT,
            deviceScaleFactor: 2,
            mobile: false,
        })
        await client.send('Page.navigate', { url: pathToFileURL(htmlFile).href })

        // Wait for the webfonts rather than guessing with a fixed delay — a
        // capture taken early silently falls back to a system face.
        const fonts = await Promise.race([
            client.send('Runtime.evaluate', {
                expression: 'document.fonts.ready.then(() => document.fonts.status)',
                awaitPromise: true,
            }),
            sleep(15000).then(() => null),
        ])

        if (fonts?.result?.value !== 'loaded') {
            throw new Error('Webfonts did not finish loading; the card would render in a fallback face')
        }

        await sleep(300)

        // Rendering at 2x and capturing at half scale gives a downsampled,
        // crisp 1200x630 without needing an image library.
        const shot = await client.send('Page.captureScreenshot', {
            format: 'png',
            clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 0.5 },
        })

        const png = Buffer.from(shot.data, 'base64')
        fs.writeFileSync(OUTPUT, png)

        console.log(
            `Wrote ${path.relative(ROOT, OUTPUT)} — ${WIDTH}x${HEIGHT}, ${(png.length / 1024).toFixed(1)} kB`
        )
    } finally {
        client?.close()
        proc.kill()

        // Windows keeps a lock on the browser profile for a moment after the
        // process is signalled, so wait for it to exit before deleting — and
        // never let a failed cleanup fail a run that produced the card.
        await Promise.race([
            new Promise(resolve => proc.once('exit', resolve)),
            sleep(3000),
        ])

        try {
            fs.rmSync(workDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
        } catch {
            console.warn(`Left a temporary directory behind: ${workDir}`)
        }
    }
}

main().catch(error => {
    console.error(`Could not generate the card: ${error.message}`)
    process.exit(1)
})
