import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Thunder blue, sunset orange-red, yellow and navy, over a night storm.
const { theme, problems } = makeColors({
  label: 'OKC Thunder storm',
  only: 'dark',
  roles: { accent: '#1f94dc', danger: '#ef3b24', success: '#3fae7a', warning: '#fdbb30', pro: '#ff7a45' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#071526',
        'surface-1': '#0b1c31',
        'surface-2': '#0f233b',
        'surface-3': '#132a45',
        'text-primary': '#eef5fc',
        'text-secondary': '#c3d4e6',
        'text-muted': '#98afc7',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'storm', glass: { blur: 14, tint: '#071526', opacity: 0.72 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { color: '#7cc8f8', fontWeight: 'bold' },
    UserMessage: {
      color: '#ffffff',
      backgroundColor: '#00609a',
      fill: { gradient: { angle: 100, stops: ['#00508a', '#006cad'] } },
      radius: [18, 18, 4, 18],
      borderColor: '#ef3b24',
      borderWidth: 1.5,
      paddingX: 16,
      paddingY: 10,
    },
    AssistantMessage: {
      color: '#eef5fc',
      backgroundColor: '#071526cc',
      radius: 12,
      paddingX: 16,
      paddingY: 10,
    },
    ToolUse: { color: '#c3d4e6', backgroundColor: '#0b1c31cc', radius: 8, paddingX: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set(LOOK)
    } catch (error) {
      // A build that takes no `style` still gets the colors and the storm.
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'storm') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A night thunderstorm over the Oklahoma City skyline, with a glowing basketball in the clouds" isInteractive />
  })
}
