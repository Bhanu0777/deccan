import { LocationSection } from '../components/LocationSection';
import { PageHeader } from '../components/PageHeader';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import { PagePath } from '../routes';

interface LocationPageProps {
  onNavigate: (path: PagePath) => void;
}

export function LocationPage({ onNavigate }: LocationPageProps) {
  return (
    <>
      <PageHeader
        kicker="Directions & Contact Information"
        title={`Location in ${PROPERTY_CONFIG.location.neighborhood}`}
        description="View our Sanathnagar / Erragadda address, Bombay Highway landmark reference, GPS coordinates, and direct phone/WhatsApp desk."
        onNavigate={onNavigate}
      />

      <LocationSection onNavigate={onNavigate} />
    </>
  );
}

