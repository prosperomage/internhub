import { createFileRoute } from '@tanstack/react-router'
import BlogView from '../components/BlogView'

export const Route = createFileRoute('/blogs')({
  component: RouteComponent,
})

function RouteComponent() {
  return <BlogView/>
}
