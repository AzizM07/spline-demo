import Spline from '@splinetool/react-spline';

export default function App() {
  return (
    <div style={{ width: '100%' }}>

      {/* SPLINE EN HAUT */}
      <section
        style={{
          width: '100%',
          height: '40vh',
          position: 'relative',
          pointerEvents: 'none',
          background: '#0f0f0f',
        }}
      >
        <Spline scene="https://prod.spline.design/qStOt3aAKwQrhNjn/scene.splinecode" />
      </section>

      {/* CONTENU SCROLLABLE */}
      <section
        style={{
          padding: '80px 20px',
          textAlign: 'center',
          background: '#0f0f0f',
        }}
      >
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
          Med Aziz Mehri
        </h1>

        <p style={{ fontSize: '20px', maxWidth: 700, margin: '0 auto 40px' }}>
          Creative Developer · React · 3D · Spline
        </p>

        <p style={{ maxWidth: 800, margin: '0 auto', opacity: 0.7 }}>
          This page is fully scrollable. The background stays black everywhere,
          matching the Spline scene for a clean and immersive portfolio look.
        </p>
      </section>

    </div>
  );
}
