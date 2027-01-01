import preview from '@/.storybook/preview'
import { Stack } from '@/components/layout/Stack'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
import { Typography } from '@/components/ui/Typography'

const meta = preview.meta({
  args: {
    size: 'default',
    variant: 'default',
  },
  component: Card,
  parameters: {},
  render: (args) => (
    <Card {...args} className="max-w-md">
      <CardHeader>
        <CardTitle>Lorem ipsum</CardTitle>
        <CardDescription>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</CardDescription>
        <CardAction>
          <Button>Lorem ipsum</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Typography variant="p">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut aliquam tincidunt, nunc nisl
          aliquam nunc, eget aliquam nisl nunc euismod nunc.
        </Typography>
        <Typography variant="p">
          Aliquam quis aliquam sapien. Curabitur ultrices, felis interdum varius placerat, tortor elit aliquam ligula,
          vel vulputate lectus nisi sed lorem. Proin posuere maximus maximus. Nunc sem ante, euismod sed nunc vel,
          luctus malesuada neque. Phasellus at neque dignissim, convallis urna ut, vestibulum turpis. Aliquam vestibulum
          lorem vitae ultrices dictum. Nam faucibus lacus in dapibus viverra. Sed varius elementum nibh eu lacinia.
          Maecenas laoreet sagittis dui a vulputate. Phasellus quis fermentum augue. Nam maximus eget lacus eu mattis.
          Sed in maximus ante.
        </Typography>
      </CardContent>
      <CardFooter>
        <Stack orientation="horizontal" spacing="sm">
          <Badge>Lorem ipsum</Badge>
          <Badge>Lorem ipsum</Badge>
        </Stack>
      </CardFooter>
    </Card>
  ),
  title: 'Components/Card',
})

const primary = meta.story({
  args: {
    variant: 'default',
  },
})

const gradient = meta.story({
  args: {
    variant: 'gradient',
  },
})

const invisible = meta.story({
  args: {
    variant: 'invisible',
  },
})

export { gradient, invisible, primary }
