import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

import { checkColors } from '../hooks/make-colors.js'

test('the whole look is set at the start, in colors Desktop paints', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  const toasts: unknown[] = []

  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.toast', (_, e) => {
    toasts.push(e)
    return { value: undefined }
  })
  on('theme.set', (_, e) => {
    sets.push(e)
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(toasts.length).toBe(0)
  expect(sets.length).toBe(1)
  expect(sets[0]?.style !== undefined).toBe(true)
  const problems = checkColors(sets[0]!.colors!)
  expect(problems.filter(line => line.startsWith("Desktop won't paint")).join('\n')).toBe('')
})

test('the storm is drawn on desktop', async $ => {
  const ui = await $.ui.mount({
    plugin: 'thunder-storm',
    component: 'Backdrop',
    requestId: 'backdrop',
    surface: 'desktop',
    props: { scene: 'storm', plugin: 'thunder-storm', glass: false },
  })

  expect(await ui.find({ type: 'Svg' })).toBeDefined()
  await ui.unmount()
})
