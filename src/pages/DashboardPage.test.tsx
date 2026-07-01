import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DashboardPage } from './DashboardPage'
import { seedMissions } from '@/lib/seed'
import { renderWithProviders } from '@/test/renderWithProviders'

const mocks = vi.hoisted(() => ({
  useMissions: vi.fn(),
  mutate: vi.fn(),
}))

vi.mock('@/features/missions/useMissions', () => ({
  useMissions: mocks.useMissions,
  useUpsertMission: () => ({ mutate: mocks.mutate }),
}))

type MissionQueryState = {
  data?: typeof seedMissions
  isError: boolean
  isLoading: boolean
  refetch: ReturnType<typeof vi.fn>
}

function setMissionsState(overrides: Partial<MissionQueryState> = {}) {
  const refetch = vi.fn()
  mocks.useMissions.mockReturnValue({
    data: seedMissions,
    isError: false,
    isLoading: false,
    refetch,
    ...overrides,
  })
  return refetch
}

describe('DashboardPage', () => {
  beforeEach(() => {
    mocks.useMissions.mockReset()
    mocks.mutate.mockReset()
    setMissionsState()
  })

  it('renders a descriptive loading state', () => {
    setMissionsState({ data: undefined, isLoading: true })

    renderWithProviders(<DashboardPage />)

    expect(screen.getByRole('status', { name: 'Mission list loading' })).toBeInTheDocument()
    expect(screen.getByText('Loading missions')).toBeInTheDocument()
    expect(screen.getByText('Fetching the latest launch plan.')).toBeInTheDocument()
  })

  it('renders an empty state when there are no missions', () => {
    setMissionsState({ data: [] })

    renderWithProviders(<DashboardPage />)

    expect(screen.getByText('No missions yet')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Create a mission to capture the goal, model choice, workflow, and verification checklist before a session starts.',
      ),
    ).toBeInTheDocument()
  })

  it('renders a no-match state when filters hide all missions', async () => {
    renderWithProviders(<DashboardPage />)

    await userEvent.click(screen.getByRole('button', { name: 'Running' }))

    expect(screen.getByText('No missions match')).toBeInTheDocument()
    expect(
      screen.getByText('Widen the status or task-type filters to bring hidden missions back into view.'),
    ).toBeInTheDocument()
  })

  it('renders an error state with retry action', async () => {
    const refetch = setMissionsState({ data: undefined, isError: true })

    renderWithProviders(<DashboardPage />)

    expect(screen.getByRole('alert')).toHaveTextContent('Missions could not load')
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(refetch).toHaveBeenCalledTimes(1)
  })
})
