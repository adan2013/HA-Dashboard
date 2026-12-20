import Tile, { TileValue } from '../basic/Tile'
import { useServiceValue } from '../../api/hooks'
import TileValueBody from './TileValueBody'

type ServiceValueTileProps = {
  title: string
  subtitle?: string
  serviceName: string
  helperName: string
  onClick?: () => void
  formatValue?: (value: number) => TileValue
}

const ServiceValueTile = ({
  title,
  subtitle,
  serviceName,
  helperName,
  onClick,
  formatValue
}: ServiceValueTileProps) => {
  const { value, error, isLoading, isUnavailable } = useServiceValue<
    number | string
  >(serviceName, helperName)
  const tileValue = typeof value === 'number' ? formatValue?.(value) : undefined
  let statusSubtitle = subtitle
  if (error && !onClick)
    statusSubtitle = value === null ? 'Unavailable' : 'Last update failed'

  return (
    <Tile
      title={title}
      onClick={onClick}
      subtitle={statusSubtitle}
      isLoading={isLoading && !onClick}
      isUnavailable={isUnavailable && !onClick}
      value={tileValue}
      customBody={!tileValue && <TileValueBody>{value ?? '—'}</TileValueBody>}
    />
  )
}

export default ServiceValueTile
