import preview from '@/.storybook/preview'
import { Card, CardContent } from '@/components/ui/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'

const meta = preview.meta({
  args: {
    variant: 'default',
  },
  argTypes: {},
  component: TabsList,
  parameters: {},
  render: (args) => (
    <Tabs className="max-w-md">
      <TabsList {...args}>
        <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab-2">Tab 2</TabsTrigger>
      </TabsList>
      <TabsContent value="tab-1">
        <Card>
          <CardContent>Lorem ipsum</CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="tab-2">
        <Card>
          <CardContent>Lorem ipsum</CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  ),
  title: 'Components/Tabs',
})

const primary = meta.story({
  args: {
    variant: 'default',
  },
  title: 'Primary',
})

const line = meta.story({
  args: {
    variant: 'line',
  },
  title: 'Line',
})

export { line, primary }
