import preview from '@/.storybook/preview'
import { Button } from '@/components/ui/Button'

const meta = preview.meta({
  component: Button,
  parameters: {},
  title: 'Components/Button',
  args: {
    children: 'Lorem ipsum',
    variant: 'default',
    size: 'default',
  },
})

const primary = meta.story({
  title: 'Primary',
  args: {
    variant: 'default',
  },
})

const secondary = meta.story({
  title: 'Secondary',
  args: {
    variant: 'secondary',
  },
})

const outline = meta.story({
  title: 'Outline',
  args: {
    variant: 'outline',
  },
})

export { primary, secondary, outline }
