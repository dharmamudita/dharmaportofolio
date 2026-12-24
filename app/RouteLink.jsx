import Link from 'next/link';

const pages = ['/', '/proyek', '/keahlian', '/pengalaman', '/kontak'];

export default function RouteLink({ from, href, ...props }) {
  const backward = pages.indexOf(href) < pages.indexOf(from);
  return <Link {...props} href={href} transitionTypes={[backward ? 'backward' : 'forward']} />;
}
