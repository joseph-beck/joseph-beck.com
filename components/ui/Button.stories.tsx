import preview from '@/.storybook/preview'
import { Button } from '@/components/ui/Button'

const meta = preview.meta({
  args: {
    children: 'Lorem ipsum',
    size: 'default',
    variant: 'default',
  },
  component: Button,
  parameters: {},
  title: 'Components/Button',
})

const primary = meta.story({
  args: {
    variant: 'default',
  },
  title: 'Primary',
})

const secondary = meta.story({
  args: {
    variant: 'secondary',
  },
  title: 'Secondary',
})

const outline = meta.story({
  args: {
    variant: 'outline',
  },
  title: 'Outline',
})

const ghost = meta.story({
  args: {
    variant: 'ghost',
  },
  title: 'Ghost',
})

const link = meta.story({
  args: {
    variant: 'link',
  },
  title: 'Link',
})

const destructive = meta.story({
  args: {
    variant: 'destructive',
  },
  title: 'Destructive',
})

export { destructive, ghost, link, outline, primary, secondary }
