import preview from '@/.storybook/preview'
import { Typography } from '@/components/ui/Typography'

const meta = preview.meta({
  args: {
    children: 'Lorem ipsum',
  },
  component: Typography,
  parameters: {},
  title: 'Components/Typography',
})

const h1 = meta.story({
  args: {
    variant: 'h1',
  },
  title: 'H1',
})

const h2 = meta.story({
  args: {
    variant: 'h2',
  },
  title: 'H2',
})

const h3 = meta.story({
  args: {
    variant: 'h3',
  },
  title: 'H3',
})

const h4 = meta.story({
  args: {
    variant: 'h4',
  },
  title: 'H4',
})

const h5 = meta.story({
  args: {
    variant: 'h5',
  },
  title: 'H5',
})

const h6 = meta.story({
  args: {
    variant: 'h6',
  },
  title: 'H6',
})

const p = meta.story({
  args: {
    variant: 'p',
  },
  title: 'P',
})

const em = meta.story({
  args: {
    variant: 'em',
  },
  title: 'Em',
})

const blockquote = meta.story({
  args: {
    variant: 'blockquote',
  },
  title: 'Blockquote',
})

const code = meta.story({
  args: {
    variant: 'code',
  },
  title: 'Code',
})

export { blockquote, code, em, h1, h2, h3, h4, h5, h6, p }
