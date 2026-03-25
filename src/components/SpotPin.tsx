'use client'

import { Marker } from 'react-leaflet'
import L from 'leaflet'
import { Spot } from '@/lib/types'

function createSpotIcon(): L.DivIcon {
  return L.divIcon({
    className: '',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -12],
    html: `
      <div style="
        width:14px;height:14px;
        background:#F5C700;
        border:2px solid #111111;
        border-radius:50%;
        box-shadow:0 2px 6px rgba(0,0,0,0.3);
      "></div>
    `,
  })
}

interface SpotPinProps {
  spot: Spot
  onClick: (spot: Spot) => void
}

export default function SpotPin({ spot, onClick }: SpotPinProps) {
  const icon = createSpotIcon()

  return (
    <Marker
      position={[spot.lat, spot.lng]}
      icon={icon}
      eventHandlers={{ click: () => onClick(spot) }}
    />

  )
}
