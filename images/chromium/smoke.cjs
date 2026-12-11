const assert = require('node:assert/strict')
const { accessSync, constants } = require('node:fs')
const { dirname, join } = require('node:path')
const { chromium } = require('playwright')

async function main() {
  const expected = process.env.EXPECT_PLAYWRIGHT || '1.62.1'
  const actual = require('playwright/package.json').version
  assert.equal(actual, expected, 'Playwright version mismatch')

  const core = dirname(require.resolve('playwright-core/package.json'))
  const { browsers } = require(join(core, 'browsers.json'))
  const shell = browsers.find(browser => browser.name === 'chromium-headless-shell')
  const executable = join(
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    `chromium_headless_shell-${shell.revision}`,
    'chrome-headless-shell-linux64',
    'chrome-headless-shell',
  )
  accessSync(executable, constants.X_OK)

  const browser = await chromium.launch({ headless: true })
  try {
    const page = await browser.newPage()
    await page.setContent('<main><h1>Chromium smoke</h1></main>')
    const heading = page.getByRole('heading')
    assert.equal(await heading.textContent(), process.env.EXPECT_HEADING || 'Chromium smoke')
    assert.equal(await heading.isVisible(), true)
    console.log(JSON.stringify({
      node: process.version,
      platform: process.platform,
      arch: process.arch,
      playwright: actual,
      revision: shell.revision,
      browser: browser.version(),
    }))
  } finally {
    await browser.close()
  }
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
