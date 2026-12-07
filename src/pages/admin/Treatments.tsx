import { useMemo, useState, type FormEvent } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import Modal from '../../components/ui/Modal'
import TreatmentIcon from '../../components/treatments/TreatmentIcon'
import { useToast } from '../../context/ToastContext'
import { useTreatments } from '../../context/TreatmentsContext'
import type {
  Treatment,
  TreatmentCategory,
  TreatmentIconName,
} from '../../types/treatment'

const categories: TreatmentCategory[] = [
  'Acne',
  'Hair',
  'Laser',
  'Anti-Aging',
  'Skin Care',
]
const icons: TreatmentIconName[] = [
  'Droplets',
  'Sparkles',
  'Scissors',
  'Zap',
  'Clock',
  'Sun',
]

interface TreatmentFormValues {
  title: string
  category: TreatmentCategory
  description: string
  fullDescription: string
  duration: string
  startingPricePkr: string
  iconName: TreatmentIconName
  visibleOnWebsite: boolean
}

type FormErrors = Partial<Record<keyof TreatmentFormValues, string>>

const blankForm: TreatmentFormValues = {
  title: '',
  category: 'Skin Care',
  description: '',
  fullDescription: '',
  duration: '',
  startingPricePkr: '',
  iconName: 'Sparkles',
  visibleOnWebsite: true,
}

function toFormValues(treatment: Treatment): TreatmentFormValues {
  return {
    title: treatment.title,
    category: treatment.category,
    description: treatment.description,
    fullDescription: treatment.fullDescription,
    duration: treatment.duration,
    startingPricePkr: String(treatment.startingPricePkr),
    iconName: treatment.iconName,
    visibleOnWebsite: treatment.visibleOnWebsite,
  }
}

function validate(values: TreatmentFormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.title.trim()) errors.title = 'Enter a treatment title.'
  if (!values.category) errors.category = 'Choose a category.'
  if (!values.description.trim()) errors.description = 'Enter a short description.'
  if (!values.fullDescription.trim()) errors.fullDescription = 'Enter a long description.'
  if (!values.duration.trim()) errors.duration = 'Enter a duration.'
  const price = Number(values.startingPricePkr)
  if (
    !values.startingPricePkr.trim() ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    errors.startingPricePkr = 'Enter a valid non-negative PKR price.'
  }
  return errors
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function Treatments() {
  const { treatments, saveTreatment, deleteTreatment } = useTreatments()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [editing, setEditing] = useState<Treatment | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState<TreatmentFormValues>(blankForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [deleteTarget, setDeleteTarget] = useState<Treatment | null>(null)

  const filteredTreatments = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return treatments.filter((treatment) => {
      const matchesCategory =
        categoryFilter === 'all' || treatment.category === categoryFilter
      const matchesSearch =
        !normalized ||
        `${treatment.title} ${treatment.description} ${treatment.category}`
          .toLowerCase()
          .includes(normalized)
      return matchesCategory && matchesSearch
    })
  }, [treatments, query, categoryFilter])

  const openNew = () => {
    setEditing(null)
    setForm(blankForm)
    setErrors({})
    setFormOpen(true)
  }

  const openEdit = (treatment: Treatment) => {
    setEditing(treatment)
    setForm(toFormValues(treatment))
    setErrors({})
    setFormOpen(true)
  }

  const closeForm = () => {
    setEditing(null)
    setErrors({})
    setFormOpen(false)
  }

  const updateForm = <K extends keyof TreatmentFormValues>(
    key: K,
    value: TreatmentFormValues[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const treatment: Treatment = {
      id: editing?.id ?? `${slugify(form.title)}-${Date.now().toString(36)}`,
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      fullDescription: form.fullDescription.trim(),
      duration: form.duration.trim(),
      startingPricePkr: Number(form.startingPricePkr),
      iconName: form.iconName,
      visibleOnWebsite: form.visibleOnWebsite,
      benefits: editing?.benefits ?? [],
      sessionInfo:
        editing?.sessionInfo ?? 'Ask our clinic team for details about your sessions.',
    }
    saveTreatment(treatment)
    showToast(editing ? 'Treatment updated.' : 'Treatment added.')
    closeForm()
  }

  const toggleVisibility = (treatment: Treatment) => {
    saveTreatment({
      ...treatment,
      visibleOnWebsite: !treatment.visibleOnWebsite,
    })
    showToast(
      treatment.visibleOnWebsite
        ? 'Treatment hidden from the website.'
        : 'Treatment is visible on the website.',
    )
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-ink">Treatments</h2>
          <p className="mt-1 text-sm leading-6 text-muted">
            Manage the treatments shown on the clinic website and appointment form.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-deep px-4 text-sm font-semibold text-white hover:bg-navy"
          onClick={openNew}
        >
          <Plus aria-hidden="true" size={17} />
          Add Treatment
        </button>
      </header>

      <section aria-label="Treatment search and filters" className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="relative">
          <span className="sr-only">Search treatments</span>
          <Search aria-hidden="true" size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            placeholder="Search treatments..."
            className="h-11 w-full rounded-xl border border-line bg-white pl-10 pr-4 text-sm text-ink outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          <span className="sr-only">Filter by category</span>
          <select
            value={categoryFilter}
            className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink sm:min-w-48"
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>
      </section>

      <section aria-label="Treatment list" className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-line bg-surface/70 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th scope="col" className="px-5 py-3">Treatment</th>
                <th scope="col" className="px-5 py-3">Category</th>
                <th scope="col" className="px-5 py-3">Duration</th>
                <th scope="col" className="px-5 py-3">Price</th>
                <th scope="col" className="px-5 py-3">Visible on website</th>
                <th scope="col" className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredTreatments.map((treatment) => (
                <tr key={treatment.id}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
                        <TreatmentIcon name={treatment.iconName} size={19} />
                      </span>
                      <div>
                        <p className="font-semibold text-ink">{treatment.title}</p>
                        <p className="max-w-sm truncate text-xs text-muted">{treatment.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-ink">{treatment.category}</td>
                  <td className="px-5 py-4 text-muted">{treatment.duration}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-ink">
                    PKR {new Intl.NumberFormat('en-PK').format(treatment.startingPricePkr)}
                  </td>
                  <td className="px-5 py-4">
                    <VisibilityToggle treatment={treatment} onToggle={toggleVisibility} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <TreatmentActions treatment={treatment} onEdit={openEdit} onDelete={setDeleteTarget} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="divide-y divide-line md:hidden">
          {filteredTreatments.map((treatment) => (
            <li key={treatment.id} className="space-y-3 p-4">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-deep">
                  <TreatmentIcon name={treatment.iconName} size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-ink">{treatment.title}</h3>
                  <p className="mt-0.5 text-xs text-muted">{treatment.category} · {treatment.duration}</p>
                  <p className="mt-1 text-sm text-ink">PKR {new Intl.NumberFormat('en-PK').format(treatment.startingPricePkr)}</p>
                </div>
              </div>
              <p className="text-sm leading-5 text-muted">{treatment.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                <VisibilityToggle treatment={treatment} onToggle={toggleVisibility} />
                <TreatmentActions treatment={treatment} onEdit={openEdit} onDelete={setDeleteTarget} />
              </div>
            </li>
          ))}
          {filteredTreatments.length === 0 && (
            <li className="p-8 text-center text-sm text-muted">No treatments match these filters.</li>
          )}
        </ul>
        {filteredTreatments.length === 0 && (
          <p className="hidden p-8 text-center text-sm text-muted md:block">No treatments match these filters.</p>
        )}
      </section>

      {formOpen && (
        <Modal title={editing ? 'Edit treatment' : 'Add treatment'} onClose={closeForm}>
          <form className="space-y-4" onSubmit={handleSave}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title" id="treatment-title" value={form.title} error={errors.title} onChange={(value) => updateForm('title', value)} />
              <label htmlFor="treatment-category" className="text-sm font-medium text-ink">
                Category
                <select id="treatment-category" value={form.category} className="mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm" onChange={(event) => updateForm('category', event.target.value as TreatmentCategory)}>
                  {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                </select>
                {errors.category && <span className="mt-1 block text-xs text-danger">{errors.category}</span>}
              </label>
              <Field label="Short description" id="treatment-short-description" value={form.description} error={errors.description} onChange={(value) => updateForm('description', value)} />
              <Field label="Duration" id="treatment-duration" value={form.duration} error={errors.duration} onChange={(value) => updateForm('duration', value)} />
              <Field label="Price (PKR)" id="treatment-price" type="number" value={form.startingPricePkr} error={errors.startingPricePkr} onChange={(value) => updateForm('startingPricePkr', value)} />
              <label htmlFor="treatment-icon" className="text-sm font-medium text-ink">
                Icon
                <select id="treatment-icon" value={form.iconName} className="mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm" onChange={(event) => updateForm('iconName', event.target.value as TreatmentIconName)}>
                  {icons.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                </select>
              </label>
              <label htmlFor="treatment-long-description" className="text-sm font-medium text-ink sm:col-span-2">
                Long description
                <textarea id="treatment-long-description" rows={4} value={form.fullDescription} className="mt-1.5 w-full rounded-xl border border-line px-3 py-2 text-sm" onChange={(event) => updateForm('fullDescription', event.target.value)} />
                {errors.fullDescription && <span className="mt-1 block text-xs text-danger">{errors.fullDescription}</span>}
              </label>
            </div>
            <label htmlFor="treatment-visible" className="flex min-h-11 items-center gap-3 text-sm font-medium text-ink">
              <input id="treatment-visible" type="checkbox" checked={form.visibleOnWebsite} className="size-4 accent-primary-deep" onChange={(event) => updateForm('visibleOnWebsite', event.target.checked)} />
              Visible on website
            </label>
            <div className="flex justify-end gap-3 border-t border-line pt-4">
              <button type="button" className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink" onClick={closeForm}>Cancel</button>
              <button type="submit" className="min-h-11 rounded-xl bg-primary-deep px-5 text-sm font-semibold text-white">Save treatment</button>
            </div>
          </form>
        </Modal>
      )}
      {deleteTarget && (
        <Modal title="Delete treatment?" onClose={() => setDeleteTarget(null)}>
          <p className="text-sm leading-6 text-muted">
            Delete <strong className="text-ink">{deleteTarget.title}</strong>? This removes it from the website and new booking options.
          </p>
          <div className="mt-5 flex justify-end gap-3">
            <button type="button" className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold" onClick={() => setDeleteTarget(null)}>Keep treatment</button>
            <button type="button" className="min-h-11 rounded-xl bg-danger px-4 text-sm font-semibold text-white" onClick={() => {
              deleteTreatment(deleteTarget.id)
              setDeleteTarget(null)
              showToast('Treatment deleted.')
            }}>Delete</button>
          </div>
        </Modal>
      )}
    </div>
  )

}

interface FieldProps {
  label: string
  id: string
  value: string
  error?: string
  type?: string
  onChange: (value: string) => void
}

function Field({ label, id, value, error, type = 'text', onChange }: FieldProps) {
  return (
    <label htmlFor={id} className="text-sm font-medium text-ink">
      {label}
      <input id={id} type={type} value={value} className="mt-1.5 h-11 w-full rounded-xl border border-line px-3 text-sm" onChange={(event) => onChange(event.target.value)} />
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  )
}

interface VisibilityToggleProps {
  treatment: Treatment
  onToggle: (treatment: Treatment) => void
}

function VisibilityToggle({ treatment, onToggle }: VisibilityToggleProps) {
  return (
    <label className="inline-flex min-h-10 items-center gap-2 text-sm text-ink">
      <input type="checkbox" checked={treatment.visibleOnWebsite} className="size-4 accent-primary-deep" onChange={() => onToggle(treatment)} />
      {treatment.visibleOnWebsite ? 'Visible' : 'Hidden'}
    </label>
  )
}

interface TreatmentActionsProps {
  treatment: Treatment
  onEdit: (treatment: Treatment) => void
  onDelete: (treatment: Treatment) => void
}

function TreatmentActions({ treatment, onEdit, onDelete }: TreatmentActionsProps) {
  return (
    <div className="flex items-center gap-1">
      <button type="button" className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-primary-deep hover:bg-primary-light" onClick={() => onEdit(treatment)}>
        <Pencil aria-hidden="true" size={15} /> Edit
      </button>
      <button type="button" aria-label={`Delete ${treatment.title}`} className="inline-flex size-10 items-center justify-center rounded-lg text-danger hover:bg-red-50" onClick={() => onDelete(treatment)}>
        <Trash2 aria-hidden="true" size={16} />
      </button>
    </div>
  )
}

export default Treatments
