import {
  fireEvent,
  render,
  screen,
  waitForElementToBeRemoved,
  within
} from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Modal from 'react-modal'
import { ModalContextProvider } from '../../contexts/ModalContext'
import More from '../More'
import { useBackend } from '../../contexts/BackendContext'
import { ServiceManagerStatus } from '../../api/backend/backendTypes'

jest.mock('../../contexts/BackendContext', () => ({ useBackend: jest.fn() }))

const useBackendMock = useBackend as jest.Mock
const helper = (value: number | string) => ({
  color: 'green' as const,
  message: String(value),
  value,
  updatedAt: '2026-11-23T03:00:00Z',
  error: null
})

const renderMore = (
  getBackendChangelog = jest.fn(),
  status = 'synced',
  balance = 0.05
) => {
  const data: ServiceManagerStatus = {
    currentTime: '',
    startTime: '',
    daysRunning: 0,
    syncedEntitiesCount: 0,
    services: {
      backend: {
        status: { color: 'green', message: 'Ready' },
        helpers: {
          'value/version': helper('9.2.4'),
          'value/entitiesCount': helper(0)
        }
      },
      sms: {
        status: { color: 'green', message: 'Ready' },
        helpers: { 'value/balance': helper(balance) }
      }
    }
  }
  useBackendMock.mockReturnValue({
    getBackendChangelog,
    version: 'obsolete-welcome-version',
    statusData: data,
    requestServiceStatus: jest.fn(),
    subscribeToStatusData: callback => {
      callback(data)
      return jest.fn()
    },
    subscribeToConnectionStatus: callback => {
      callback(status)
      return jest.fn()
    },
    subscribeToHomeAssistantStatus: callback => {
      callback('disconnected')
      return jest.fn()
    }
  })
  const { container } = render(
    <MemoryRouter>
      <ModalContextProvider>
        <More />
      </ModalContextProvider>
    </MemoryRouter>
  )
  Modal.setAppElement(container)
}

it('shows backend helper values in More, including zero counts', () => {
  renderMore()
  expect(screen.getByText('9.2.4')).toBeVisible()
  expect(screen.queryByText('obsolete-welcome-version')).not.toBeInTheDocument()
  const countTile = screen
    .getByText('Synced entities')
    .closest('[data-testid="tile-bg"]')
  expect(within(countTile as HTMLElement).getByText('0')).toBeVisible()
  expect(screen.queryByText(/Updated/)).not.toBeInTheDocument()
})

it.each([
  [0, '0', '.00'],
  [0.05, '0', '.05'],
  [21.3, '21', '.30']
] as const)(
  'shows the SMS balance %s with PLN above the two decimal places',
  (amount, main, decimal) => {
    renderMore(jest.fn(), 'synced', amount)
    const tile = within(
      screen
        .getByText('SMS service balance')
        .closest('[data-testid="tile-bg"]') as HTMLElement
    )
    expect(tile.getByText(main)).toBeVisible()
    const fraction = tile.getByTestId('decimal-value')
    expect(fraction).toHaveTextContent(decimal)
    expect(fraction.previousElementSibling).toBe(tile.getByText('PLN'))
  }
)

const backendNotes =
  '# Backend changelog\n\n## Release 1.0.0\n\n- Added alerts\n\nDate: 31.12.2027'

it('opens the frontend first and loads the backend once when switching', async () => {
  const load = jest.fn().mockResolvedValue(backendNotes)
  renderMore(load)
  expect(screen.getAllByText('Open changelog')).toHaveLength(2)
  fireEvent.click(screen.getByRole('button', { name: 'Dashboard version' }))
  expect(
    await screen.findByRole('heading', { name: 'Frontend changelog' })
  ).toBeVisible()
  expect(load).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Show backend' }))
  expect(
    await screen.findByRole('heading', { name: 'Backend changelog' })
  ).toBeVisible()
  expect(screen.getByRole('listitem')).toHaveTextContent('Added alerts')
  expect(screen.queryByText('Frontend changelog')).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Show frontend' }))
  expect(screen.getByText('Frontend changelog')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Show backend' }))
  expect(load).toHaveBeenCalledTimes(1)
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  await waitForElementToBeRemoved(() => screen.queryByRole('dialog'))
})

it('keeps both version tiles usable when the backend is offline', async () => {
  renderMore(jest.fn().mockRejectedValue(new Error('Offline')), 'disconnected')
  fireEvent.click(screen.getByRole('button', { name: 'Backend version' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load')
  fireEvent.click(screen.getByRole('button', { name: 'Show frontend' }))
  expect(screen.getByText('Frontend changelog')).toBeVisible()
})

it('opens the backend directly, recovers from a failure and ignores raw HTML', async () => {
  const load = jest
    .fn()
    .mockRejectedValueOnce(new Error('Offline'))
    .mockResolvedValueOnce(`${backendNotes}\n\n<img src="invalid">`)
  renderMore(load)
  fireEvent.click(screen.getByRole('button', { name: 'Backend version' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load')
  fireEvent.click(screen.getByRole('button', { name: 'Show frontend' }))
  expect(screen.getByText('Frontend changelog')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Show backend' }))
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
  expect(await screen.findByText('Backend changelog')).toBeVisible()
  expect(
    within(screen.getByRole('dialog')).queryByRole('img')
  ).not.toBeInTheDocument()
  expect(load).toHaveBeenCalledTimes(2)
})
