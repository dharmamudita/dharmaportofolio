import Portfolio from '../Portfolio';
import Contact from '../Contact';

export const metadata = {
  title: 'Kontak | Dharma Mudita',
  alternates: { canonical: '/kontak' },
};

export default function Page() {
  return (
    <Portfolio path="/kontak">
      <Contact />
    </Portfolio>
  );
}
