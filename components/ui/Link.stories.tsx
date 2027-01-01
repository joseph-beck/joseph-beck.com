import preview from '@/.storybook/preview'
import { Link } from '@/components/ui/Link'

const meta = preview.meta({
  args: {
    children: 'Lorem ipsum',
    href: '/lorem-ipsum',
    styleActive: false,
    underline: false,
  },
  argTypes: {
    href: {
      control: 'text',
    },
    styleActive: {
      control: 'boolean',
    },
    underline: {
      control: 'boolean',
    },
  },
  component: Link,
  parameters: {
    nextjs: {
      navigation: {
        pathname: '/lorem-ipsum',
      },
    },
  },
  title: 'Components/Link',
})

const internal = meta.story({
  args: {},
  title: 'Internal',
})

const underlined = meta.story({
  args: {
    underline: true,
  },
  title: 'Underlined',
})

const active = meta.story({
  args: {
    styleActive: true,
  },
  title: 'Active',
})

export { active, internal, underlined }
