import preview from '@/.storybook/preview'
import { Button } from '@/components/ui/Button'
import { ButtonGroup } from '@/components/ui/ButtonGroup'

const meta = preview.meta({
  args: {
    orientation: 'horizontal',
  },
  component: ButtonGroup,
  parameters: {},
  render: (args) => (
    <ButtonGroup {...args}>
      <Button>Lorem ipsum</Button>
      <Button>Lorem ipsum</Button>
    </ButtonGroup>
  ),
  title: 'Components/ButtonGroup',
})

const horizontal = meta.story({
  args: {
    orientation: 'horizontal',
  },
  title: 'Horizontal',
})

const vertical = meta.story({
  args: {
    orientation: 'vertical',
  },
  title: 'Vertical',
})

export { horizontal, vertical }
