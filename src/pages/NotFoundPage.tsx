import Button from '../components/ui/Button'
import Container from '../components/ui/Container'

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center py-16">
      <Container>
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] md:text-6xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          The page you are looking for may have moved or no longer exists.
        </p>
        <Button to="/" className="mt-7">
          Back to home
        </Button>
      </Container>
    </main>
  )
}

export default NotFoundPage
