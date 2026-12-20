import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'
import { useNavigate } from 'react-router-dom'
import ClearIcon from '@mui/icons-material/Clear'
import CheckIcon from '@mui/icons-material/Check'
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined'
import SmsOutlinedIcon from '@mui/icons-material/SmsOutlined'
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined'
import { useState } from 'react'
import TileSection from '../components/layout/TileSection'
import TileGroup from '../components/layout/TileGroup'
import Tile from '../components/basic/Tile'
import { getPackageVersion } from '../utils/viteUtils'
import SpeakerTestTile from '../components/devTiles/SpeakerTestTile'
import { useBackend } from '../contexts/BackendContext'
import TriggerNotificationTile from '../components/devTiles/TriggerNotificationTile'
import { useModalContext } from '../contexts/ModalContext'
import LightTile from '../components/entityTiles/lights/LightTile'
import { useBackendStatus } from '../api/hooks'
import ServiceValueTile from '../components/backendTiles/ServiceValueTile'
import TileValueBody from '../components/backendTiles/TileValueBody'

const formatBalance = (value: number) => {
  const [main, decimal] = value.toFixed(2).split('.')
  return { main, decimal, unit: 'PLN' }
}

const More = () => {
  const navigate = useNavigate()
  const backend = useBackend()
  const modal = useModalContext()
  const backendStatus = useBackendStatus()
  const [sendingTestSms, setSendingTestSms] = useState(false)

  const sendTestSms = () => {
    backend.sendTestSms()
    setSendingTestSms(true)
    setTimeout(() => setSendingTestSms(false), 3000)
  }

  const confirmLogout = () => {
    modal.openModal('confirmation', {
      message: 'Remove the saved access token and log out of the dashboard?',
      isDanger: true,
      onConfirm: () => backend.logout()
    })
  }

  return (
    <TileSection waitForConnection={false}>
      <TileGroup name="Info">
        <Tile
          title="Dashboard version"
          subtitle="Open changelog"
          onClick={() => modal.openModal('changelog', { source: 'frontend' })}
          customBody={<TileValueBody>{getPackageVersion()}</TileValueBody>}
        />
        <ServiceValueTile
          title="Backend version"
          subtitle="Open changelog"
          onClick={() => modal.openModal('changelog', { source: 'backend' })}
          serviceName="backend"
          helperName="version"
        />
        <ServiceValueTile
          title="Synced entities"
          serviceName="backend"
          helperName="entitiesCount"
        />
        <ServiceValueTile
          title="SMS service balance"
          serviceName="sms"
          helperName="balance"
          formatValue={formatBalance}
        />
        <Tile
          title="Log out"
          icon={<LogoutOutlinedIcon />}
          onClick={confirmLogout}
        />
        <Tile
          title="Fully Kiosk API"
          icon={Object.hasOwn(window, 'fully') ? <CheckIcon /> : <ClearIcon />}
        />
      </TileGroup>
      <TileGroup name="Testing">
        <SpeakerTestTile />
        <TriggerNotificationTile />
        <Tile
          title="Notification gallery"
          icon={<NotificationsNoneOutlinedIcon />}
          onClick={() => navigate('/diagnostics/notifications')}
        />
        <LightTile
          title="Notification LED"
          entityId="light.dash_node_tablet_notification_lights"
        />
        <Tile
          title="Send test SMS"
          subtitle={sendingTestSms ? 'Sending...' : undefined}
          icon={sendingTestSms ? <CachedOutlinedIcon /> : <SmsOutlinedIcon />}
          iconClassnames={
            sendingTestSms ? 'animate-spin opacity-30' : undefined
          }
          onClick={sendingTestSms ? undefined : sendTestSms}
          isUnavailable={backendStatus !== 'synced'}
        />
      </TileGroup>
    </TileSection>
  )
}

export default More
