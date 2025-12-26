import Spline from '@splinetool/react-spline';

export default function App() {
  return (
    <div style={{ width: '100%', minHeight: '100vh' }}>

      {/* SPLINE FULLSCREEN */}
      <section style={{ width: '100%', height: '100vh' }}>
        <Spline scene="https://prod.spline.design/qStOt3aAKwQrhNjn/scene.splinecode" />
      </section>

      {/* TEXTE EN BAS */}
      <section style={{
        padding: '100px',
        background: '#111',
        color: 'white'
      }}>
        <h2>Texte en dessous du Spline</h2>
        <p>
          Maintenant le Spline est en plein écran,
          et le texte apparaît quand tu scroll.
        </p>
      </section>

    </div>
  );
}
