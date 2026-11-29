import { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink } from 'lucide-react';

const BHUJ_OFFICE_COORDS = {
  lat: 23.2420,
  lng: 69.6669,
};

function OfficeMarkerWithInfo() {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={BHUJ_OFFICE_COORDS}
        title="Cara Tours & Travels — Bhuj, Kutch, Gujarat"
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#122334"
          borderColor="#C59B43"
          glyphColor="#FAF7F2"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#122334]">
            <p className="font-editorial text-sm font-semibold text-[#122334]">
              Cara Tours &amp; Travels
            </p>
            <p className="mt-0.5 text-xs text-[#475569]">
              Station Road, Bhuj, Kutch, Gujarat 370001, India
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#B85D3B]">
              Established 2016 · Kutch &amp; Global Travel Desk
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Bhuj,+Kutch,+Gujarat,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#122334] underline hover:text-[#B85D3B]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function BhujOfficeMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    return (
      <div className="flex h-[280px] w-full flex-col items-center justify-center rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] p-6 text-center sm:h-[340px] sm:rounded-lg">
        <MapPin className="h-8 w-8 text-[#B85D3B]" aria-hidden="true" />
        <p className="mt-3 font-editorial text-lg font-semibold text-[#122334]">
          Bhuj, Kutch, Gujarat, India
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#475569]">
          Station Road, Bhuj 370001 — Heart of Kutch &amp; gateway to the White Rann.
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Bhuj,+Kutch,+Gujarat,+India"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#122334]/25 bg-white px-4 py-2 text-xs font-semibold text-[#122334] hover:border-[#C59B43] sm:rounded"
        >
          <span>View Bhuj on Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="h-[280px] w-full overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] sm:h-[340px] sm:rounded-lg">
      <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="IN">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={BHUJ_OFFICE_COORDS}
          defaultZoom={13}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="h-full w-full"
        >
          <OfficeMarkerWithInfo />
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
