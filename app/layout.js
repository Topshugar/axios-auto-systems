import './globals.css';

export const metadata = {
  title: 'Axios Auto Systems — Motor Cars, Verified Before They Are Listed',
  description: 'A marketplace for motor cars founded upon verified provenance. Every motor car is examined before it is listed.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body>
        <header style={{ borderBottom: '1px solid #eee', position: 'sticky', top: 0, background: '#fff', zIndex: 10 }}>
          <div style={{ maxWidth: 1440, margin: '0 auto', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src="/logo.svg" alt="Axios Auto Systems" style={{ height: 48, width: 'auto' }} />
              <span style={{ fontFamily: 'Georgia, serif', fontSize: 18 }}>Axios Auto Systems</span>
            </a>
            <nav style={{ marginLeft: 'auto', display: 'flex', gap: 20, flexWrap: 'wrap', fontSize: 15 }}>
              <a href="/">Home</a>
              <a href="/buyer">Available Motor Cars</a>
              <a href="/seller">Offer a Motor Car</a>
              <a href="/partner">Partnership Programme</a>
              <a href="/admin">Office</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer style={{ borderTop: '1px solid #eee', padding: '32px 20px', textAlign: 'center' }}>
          <p style={{ margin: '0 auto', fontSize: 14 }}>Axios Auto Systems · Axios — Worthy of Trust · Every motor car verified before listing.</p>
        </footer>
      </body>
    </html>
  );
}