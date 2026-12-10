import {
  getDataSourceContent,
  TileProps,
} from '@schleegleixner/react-statamic-api'
import IconTile from '@/components/Tiles/Base/IconTile'
import PassengerContent from './PassengerContent'
import { PassengerDataType } from './dt'
import RequestIndicator from '@/components/Elements/RequestIndicator'

export default function Tile({ type, tile_payload }: TileProps) {
  // the rows of the datasource, not the datasource itself
  const passenger_data = getDataSourceContent(tile_payload) as
    | PassengerDataType[]
    | null

  return (
    <IconTile embedId={type} tile_payload={tile_payload}>
      {passenger_data ? (
        <PassengerContent data={passenger_data} tile_payload={tile_payload} />
      ) : (
        <RequestIndicator />
      )}
    </IconTile>
  )
}
