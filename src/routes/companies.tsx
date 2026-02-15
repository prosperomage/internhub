import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/companies')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className='max-w-7xl mx-auto '>Hello "/companies"!</div>
}
