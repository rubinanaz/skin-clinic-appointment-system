import Container from './Container'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface PageHeaderProps {
  title: string
  subtitle: string
}

function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section
      aria-labelledby="page-heading"
      className="bg-gradient-to-br from-primary-light via-white to-white py-12 md:py-16"
    >
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm font-medium text-muted">
            <li>
              <Link to="/" className="rounded hover:text-primary-deep">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={15} />
            </li>
            <li aria-current="page" className="text-primary-deep">
              {title}
            </li>
          </ol>
        </nav>
        <h1
          id="page-heading"
          className="mt-5 text-4xl font-extrabold leading-[1.1] md:text-6xl"
        >
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          {subtitle}
        </p>
      </Container>
    </section>
  )
}

export default PageHeader
