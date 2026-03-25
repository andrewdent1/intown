'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Spot } from '@/lib/types'
import { getSeedSpots } from '@/lib/spots'
import SpotPin from './SpotPin'
import SpotPanel from './SpotPanel'

// NYC center
const NYC_CENTER: [number, number] = [40.7268, -73.9820]
const NYC_ZOOM = 13

function FixLeafletIcons() {
  const map = useMap()
  useEffect(() => { void map }, [map])
  return null
}

export default function MapView() {
  const [spots, setSpots] = useState<Spot[]>([])
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null)

  useEffect(() => {
    setSpots(getSeedSpots())
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <MapContainer
        center={NYC_CENTER}
        zoom={NYC_ZOOM}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
        attributionControl={false}
      >
        <FixLeafletIcons />
        <TileLayer
          attribution=""
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {spots.map(spot => (
          <SpotPin key={spot.id} spot={spot} onClick={setSelectedSpot} />
        ))}
      </MapContainer>

      {selectedSpot && (
        <SpotPanel
          spot={selectedSpot}
          onClose={() => setSelectedSpot(null)}
        />
      )}
    </div>
  )
}
