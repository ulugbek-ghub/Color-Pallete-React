import { useState } from 'react';
import { useRef } from 'react';

function App() {
  const [r, setR] = useState(99);
  const [g, setG] = useState(102);
  const [b, setB] = useState(241);

  const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');

  const toHsl = () => {
    const rn = r/255, gn = g/255, bn = b/255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    if (max === min) return `hsl(0, 0%, ${Math.round(l*100)}%)`;
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = max === rn ? (gn - bn) / d + (gn < bn ? 6 : 0)
           : max === gn ? (bn - rn) / d + 2
           : (rn - gn) / d + 4;
    return `hsl(${Math.round(h*60)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`;
  };

  const luminance = (0.299*r + 0.587*g + 0.114*b) / 255;
  const textColor = luminance > 0.5 ? '#000000' : '#ffffff';

  const Slider = ({ label, value, setValue, color }) => {
  const ref = useRef(null);

  const handlePointerDown = (e) => {
    e.target.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (e.buttons !== 1) return;
    const rect = ref.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setValue(Math.round(ratio * 255));
  };

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '13px', fontWeight: 500, color: '#ccc' }}>{label}</span>
        <span style={{ fontSize: '13px', color: '#888' }}>{value}</span>
      </div>
      <div ref={ref}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        style={{ position: 'relative', height: '6px', borderRadius: '4px', background: '#333', cursor: 'pointer' }}
      >
        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${(value/255)*100}%`, background: color, borderRadius: '4px' }} />
        <div style={{
          position: 'absolute', top: '50%', left: `${(value/255)*100}%`,
          transform: 'translate(-50%, -50%)',
          width: '18px', height: '18px', borderRadius: '50%',
          background: 'white', cursor: 'grab'
        }} />
      </div>
    </div>
  );
};

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f', color: 'white', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '24px', fontWeight: 500 }}>Color Palette</h1>

      <div style={{ maxWidth: '480px', margin: '0 auto' }}>

        {/* Preview */}
        <div style={{
          height: '280px', borderRadius: '16px', background: hex,
          marginBottom: '32px', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer', transition: 'background 0.1s'
        }} onClick={() => navigator.clipboard.writeText(hex)}>
          <span style={{ fontSize: '32px', fontWeight: 600, color: textColor, letterSpacing: '3px' }}>{hex.toUpperCase()}</span>
        </div>

        {/* Sliders */}
        <div style={{ background: '#1a1a1a', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
          <Slider label="Red"   value={r} setValue={setR} color={`rgb(${r},0,0)`} />
          <Slider label="Green" value={g} setValue={setG} color={`rgb(0,${g},0)`} />
          <Slider label="Blue"  value={b} setValue={setB} color={`rgb(0,0,${b})`} />
        </div>

        {/* Color values */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
          {[
            { label: 'HEX', value: hex.toUpperCase() },
            { label: 'RGB', value: `${r}, ${g}, ${b}` },
            { label: 'HSL', value: toHsl() },
          ].map(({ label, value }) => (
            <div key={label}
              onClick={() => navigator.clipboard.writeText(value)}
              style={{ background: '#1a1a1a', borderRadius: '8px', padding: '14px', cursor: 'pointer', textAlign: 'center' }}
            >
              <div style={{ fontSize: '11px', color: '#666', marginBottom: '6px' }}>{label}</div>
              <div style={{ fontSize: '12px', color: '#ddd', wordBreak: 'break-all' }}>{value}</div>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontSize: '12px', color: '#444', marginTop: '20px' }}>Click any value to copy</p>
      </div>
    </div>
  );
}

export default App;