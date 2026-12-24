import Portfolio from '../Portfolio';
import Skills from '../Skills';

export const metadata = {
  title: 'Keahlian | Dharma Mudita',
  alternates: { canonical: '/keahlian' },
};

export default function Page() {
  return (
    <Portfolio path="/keahlian">
      <Skills />
    </Portfolio>
  );
}
