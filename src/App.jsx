import { useState, useRef, useEffect } from "react";

const CANVAS_SIZE = 220;
const SCALE = CANVAS_SIZE / 400;

//  Retro tokens
const R = {
  bg: "#0a0a0a",
  surface: "#111",
  green: "#00ff41",
  greenDim: "#00aa2a",
  greenFaint: "rgba(0,255,65,0.08)",
  amber: "#ffb86c",
  pink: "#ff79c6",
  cyan: "#8be9fd",
  red: "#ff5555",
  border: "#1a3a1a",
  text: "#00ff41",
  textDim: "#556b55",
  font: "'VT323', monospace",
  fontMono: "'Courier New', monospace",
};

//  Shared styles 
const canvasStyle = {
  display: "block",
  border: `2px solid ${R.green}`,
  background: "#000",
  marginBottom: 10,
  width: "100%",
  imageRendering: "pixelated",
};

const h3style = { fontSize: 22, fontWeight: 400, marginBottom: 10, color: R.green, fontFamily: R.font, letterSpacing: 1 };
const descStyle = { fontSize: 18, color: R.greenDim, lineHeight: 1.6, marginBottom: 12, fontFamily: R.font };

//   Syntax helpers   
function kw(s) { return `<span style="color:#ff79c6">${s}</span>`; }
function fn(s) { return `<span style="color:#50fa7b">${s}</span>`; }
function num(s) { return `<span style="color:#ffb86c">${s}</span>`; }
function cm(s) { return `<span style="color:#3a5a3a;font-style:italic">${s}</span>`; }

// Code block  
function Code({ lines }) {
  return (
    <pre style={{
      background: "#000",
      border: `1px solid ${R.border}`,
      borderLeft: `3px solid ${R.green}`,
      padding: "10px 14px",
      fontFamily: R.fontMono,
      fontSize: 12,
      lineHeight: 1.75,
      overflowX: "auto",
      margin: 0,
      color: R.greenDim,
    }}>
      {lines.map((line, i) => (
        <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
      ))}
    </pre>
  );
}

//  InfoCard 
function InfoCard({ label, children }) {
  return (
    <div style={{
      background: R.greenFaint,
      border: `1px solid ${R.border}`,
      borderLeft: `3px solid ${R.green}`,
      padding: "8px 12px",
      marginBottom: 12,
      fontFamily: R.font,
    }}>
      <div style={{ fontSize: 13, color: R.greenDim, letterSpacing: "0.1em", marginBottom: 4, fontFamily: R.fontMono }}>{`// ${label}`}</div>
      <div style={{ fontSize: 18, lineHeight: 1.6, color: R.green }}>{children}</div>
    </div>
  );
}

// Slider 
function Slider({ label, min, max, step = 1, value, onChange, display }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
      <span style={{ fontSize: 16, color: R.greenDim, minWidth: 96, fontFamily: R.font }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(+e.target.value)}
        style={{ flex: 1, accentColor: R.green }} />
      <span style={{ fontSize: 18, minWidth: 48, textAlign: "right", color: R.amber, fontFamily: R.font }}>
        {display ?? value}
      </span>
    </div>
  );
}

//Badge 
function Badge({ children }) {
  return (
    <span style={{
      display: "inline-block",
      fontSize: 11,
      padding: "2px 10px",
      border: `1px solid ${R.green}`,
      color: R.green,
      marginBottom: 10,
      fontFamily: R.fontMono,
      letterSpacing: "0.1em",
      background: R.greenFaint,
    }}>[{children}]</span>
  );
}

// Canvas helpers 
function drawGrid(ctx, W = CANVAS_SIZE) {
  ctx.strokeStyle = "#0d1f0d";
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(i * (W / 4), 0); ctx.lineTo(i * (W / 4), W); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * (W / 4)); ctx.lineTo(W, i * (W / 4)); ctx.stroke();
  }
}

function clearCanvas(ctx, W = CANVAS_SIZE) {
  ctx.clearRect(0, 0, W, W);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, W);
}

// ── Tab 0: Coordenadas ────────────────────────────────────────────────────────
function TabCoordenadas() {
  const ref = useRef(null);
  const [px, setPx] = useState(120);
  const [py, setPy] = useState(80);

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const W = CANVAS_SIZE;
    clearCanvas(ctx, W);
    drawGrid(ctx, W);
    const sx = px * SCALE, sy = py * SCALE;

    ctx.strokeStyle = "#ff5555"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(10, 10); ctx.lineTo(W - 10, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 10); ctx.lineTo(10, W - 10); ctx.stroke();

    ctx.fillStyle = "#ff5555"; ctx.font = "10px 'Courier New'";
    ctx.fillText("X+", W - 26, 22);
    ctx.fillText("Y+", 14, W - 8);
    ctx.fillText("(0,0)", 12, 22);

    ctx.strokeStyle = "#50fa7b"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(sx, 10); ctx.lineTo(sx, sy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, sy); ctx.lineTo(sx, sy); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#00ff41";
    ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#50fa7b"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(sx, sy, 9, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = "#ffb86c"; ctx.font = "11px 'Courier New'";
    ctx.fillText(`(${px},${py})`, sx + 10, sy - 4);
  }, [px, py]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>CONCEPTO BASE</Badge>
        <h3 style={h3style}>{'>'} Sistema de coords</h3>
        <p style={descStyle}>Origen (0,0) en la esquina superior izquierda. El eje Y crece hacia abajo.</p>
        <InfoCard label="DIFERENCIA CLAVE">
          MATH: Y+ sube<br />
          <span style={{ color: R.green }}>PROCESSING: Y+ baja</span>
        </InfoCard>
        <Slider label="PUNTO X" min={0} max={200} value={px} onChange={setPx} />
        <Slider label="PUNTO Y" min={0} max={200} value={py} onChange={setPy} />
      </div>
      <div>
        <canvas ref={ref} width={CANVAS_SIZE} height={CANVAS_SIZE} style={canvasStyle} />
        <Code lines={[
          `${fn("size")}(${num(400)}, ${num(400)});`,
          `${fn("point")}(${num(px)}, ${num(py)});`,
        ]} />
      </div>
    </div>
  );
}

// Cruz 
function TabCruz() {
  const ref = useRef(null);
  const [half, setHalf] = useState(100);
  const size = half * 2;

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const W = CANVAS_SIZE, pad = 10, area = W - pad * 2;
    clearCanvas(ctx, W);
    drawGrid(ctx, W);

    ctx.strokeStyle = "#1a3a1a"; ctx.lineWidth = 0.5;
    ctx.strokeRect(pad, pad, area, area);

    const mid = pad + area / 2;

    ctx.strokeStyle = "#50fa7b"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(pad, mid); ctx.lineTo(pad + area, mid); ctx.stroke();

    ctx.strokeStyle = "#8be9fd"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(mid, pad); ctx.lineTo(mid, pad + area); ctx.stroke();

    ctx.fillStyle = R.amber; ctx.font = "10px 'Courier New'";
    ctx.fillText(`Y=${size / 2}`, pad + area - 42, mid - 4);
    ctx.fillText(`X=${size / 2}`, mid + 4, pad + 14);

    ctx.fillStyle = R.greenDim; ctx.font = "9px 'Courier New'";
    ctx.fillText("(0,0)", pad + 2, pad + 12);
    ctx.fillText(`(${size},${size})`, pad + area - 46, pad + area - 3);
  }, [half, size]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>EJERCICIO 1</Badge>
        <h3 style={h3style}>{'>'} La cruz central</h3>
        <p style={descStyle}>Dividir un lienzo en cuatro cuadrantes usando dos líneas. El centro = tamaño / 2.</p>
        <InfoCard label="CONCEPTO">
          Línea horizontal → Y constante<br />
          Línea vertical → X constante
        </InfoCard>
        <Slider label="TAMAÑO" min={100} max={220} step={10} value={half} onChange={setHalf} display={`${size}px`} />
      </div>
      <div>
        <canvas ref={ref} width={CANVAS_SIZE} height={CANVAS_SIZE} style={canvasStyle} />
        <Code lines={[
          `${fn("size")}(${num(size)}, ${num(size)});`,
          `${cm("// línea horizontal")}`,
          `${fn("line")}(${num(0)},${num(size / 2)},${num(size)},${num(size / 2)});`,
          `${cm("// línea vertical")}`,
          `${fn("line")}(${num(size / 2)},${num(0)},${num(size / 2)},${num(size)});`,
        ]} />
      </div>
    </div>
  );
}

// Flor 
function TabFlor() {
  const ref = useRef(null);
  const [r1, setR1] = useState(150);
  const [r2, setR2] = useState(100);
  const [r3, setR3] = useState(50);

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const W = CANVAS_SIZE, cx = W / 2, cy = W / 2;
    clearCanvas(ctx, W);
    drawGrid(ctx, W);

    const circles = [
      { r: r1, fill: "rgba(0,255,65,0.07)", stroke: "#00ff41" },
      { r: r2, fill: "rgba(139,233,253,0.1)", stroke: "#8be9fd" },
      { r: r3, fill: "rgba(255,121,198,0.15)", stroke: "#ff79c6" },
    ];

    circles.forEach(({ r, fill, stroke }) => {
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, r * SCALE, r * SCALE, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    });

    ctx.fillStyle = R.greenDim; ctx.font = "9px 'Courier New'";
    ctx.fillText(`A: Ø${r1 * 2}`, 5, 14);
    ctx.fillText(`B: Ø${r2 * 2}`, 5, 26);
    ctx.fillText(`C: Ø${r3 * 2}`, 5, 38);
  }, [r1, r2, r3]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>EJERCICIO 2</Badge>
        <h3 style={h3style}>{'>'} La flor digital</h3>
        <p style={descStyle}>Tres círculos concéntricos. Dibujar de mayor a menor → orden del pintor.</p>
        <InfoCard label="REGLA DEL PINTOR">
          Lo que se dibuja primero queda abajo.<br />
          <span style={{ color: R.cyan }}>Mayor → Mediano → Pequeño</span>
        </InfoCard>
        <Slider label="CÍRCULO A" min={100} max={200} value={r1} onChange={v => setR1(Math.max(v, r2 + 10))} display={`Ø${r1 * 2}`} />
        <Slider label="CÍRCULO B" min={40} max={160} value={r2} onChange={v => setR2(Math.min(Math.max(v, r3 + 10), r1 - 10))} display={`Ø${r2 * 2}`} />
        <Slider label="CÍRCULO C" min={10} max={100} value={r3} onChange={v => setR3(Math.min(v, r2 - 10))} display={`Ø${r3 * 2}`} />
      </div>
      <div>
        <canvas ref={ref} width={CANVAS_SIZE} height={CANVAS_SIZE} style={canvasStyle} />
        <Code lines={[
          `${cm("// mayor primero (fondo)")}`,
          `${fn("ellipse")}(${num(200)},${num(200)},${num(r1 * 2)},${num(r1 * 2)});`,
          `${cm("// mediano")}`,
          `${fn("ellipse")}(${num(200)},${num(200)},${num(r2 * 2)},${num(r2 * 2)});`,
          `${cm("// pequeño (arriba)")}`,
          `${fn("ellipse")}(${num(200)},${num(200)},${num(r3 * 2)},${num(r3 * 2)});`,
        ]} />
      </div>
    </div>
  );
}

// Esquinas 
function TabEsquinas() {
  const ref = useRef(null);
  const [sq, setSq] = useState(40);

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const W = CANVAS_SIZE, pad = 10, area = W - pad * 2;
    clearCanvas(ctx, W);
    drawGrid(ctx, W);
    ctx.strokeStyle = "#1a3a1a"; ctx.lineWidth = 0.5; ctx.strokeRect(pad, pad, area, area);

    const sqPx = sq * (area / 400);
    const off = area - sqPx;
    const realOff = 400 - sq;

    const corners = [
      { x: 0, y: 0, fill: "rgba(0,255,65,0.12)", stroke: "#00ff41", label: `(0,0)` },
      { x: off, y: 0, fill: "rgba(139,233,253,0.12)", stroke: "#8be9fd", label: `(${realOff},0)` },
      { x: 0, y: off, fill: "rgba(255,121,198,0.12)", stroke: "#ff79c6", label: `(0,${realOff})` },
      { x: off, y: off, fill: "rgba(255,184,108,0.12)", stroke: "#ffb86c", label: `(${realOff},${realOff})` },
    ];

    corners.forEach(({ x, y, fill, stroke, label }) => {
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 1.5;
      ctx.fillRect(pad + x, pad + y, sqPx, sqPx);
      ctx.strokeRect(pad + x, pad + y, sqPx, sqPx);
      ctx.fillStyle = stroke; ctx.font = "8px 'Courier New'";
      const lx = pad + x + (x === 0 ? sqPx + 2 : -label.length * 5 - 2);
      const ly = pad + y + (y === 0 ? sqPx + 10 : -3);
      ctx.fillText(label, Math.max(2, Math.min(lx, W - 60)), Math.max(10, Math.min(ly, W - 2)));
    });
  }, [sq]);

  const realOff = 400 - sq;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>EJERCICIO 3</Badge>
        <h3 style={h3style}>{'>'} Cuatro esquinas</h3>
        <p style={descStyle}><code style={{ color: R.pink }}>rect()</code> se posiciona desde su esquina sup. izq. Para el borde opuesto: 400 − tamaño.</p>
        <InfoCard label="CÁLCULO CLAVE">
          Esquina inf. derecha:<br />
          <span style={{ color: R.amber }}>400 − {sq} = {realOff}</span>
        </InfoCard>
        <Slider label="TAMAÑO" min={10} max={80} value={sq} onChange={setSq} display={`${sq}px`} />
      </div>
      <div>
        <canvas ref={ref} width={CANVAS_SIZE} height={CANVAS_SIZE} style={canvasStyle} />
        <Code lines={[
          `${cm("// sup. izquierda")}`,
          `${fn("rect")}(${num(0)}, ${num(0)}, ${num(sq)}, ${num(sq)});`,
          `${cm("// sup. derecha")}`,
          `${fn("rect")}(${num(realOff)}, ${num(0)}, ${num(sq)}, ${num(sq)});`,
          `${cm("// inf. izquierda")}`,
          `${fn("rect")}(${num(0)}, ${num(realOff)}, ${num(sq)}, ${num(sq)});`,
          `${cm("// inf. derecha")}`,
          `${fn("rect")}(${num(realOff)}, ${num(realOff)}, ${num(sq)}, ${num(sq)});`,
        ]} />
      </div>
    </div>
  );
}

//  Interactividad 
function TabInteractividad() {
  const ref = useRef(null);
  const stateRef = useRef({ mx: 110, my: 110, pmx: 110, pmy: 110, pressed: false, trail: [] });
  const rafRef = useRef(null);
  const [pos, setPos] = useState({ x: "—", y: "—" });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const W = CANVAS_SIZE;

    function loop() {
      const s = stateRef.current;
      clearCanvas(ctx, W);
      drawGrid(ctx, W);

      if (s.trail.length > 1) {
        ctx.strokeStyle = "rgba(0,255,65,0.25)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(s.trail[0].x, s.trail[0].y);
        s.trail.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.stroke();
      }

      ctx.strokeStyle = "#50fa7b"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(s.pmx, s.pmy); ctx.lineTo(s.mx, s.my); ctx.stroke();

      ctx.strokeStyle = s.pressed ? R.red : R.green;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(s.mx - 8, s.my - 8, 16, 16);
      ctx.fillStyle = s.pressed ? "rgba(255,85,85,0.2)" : "rgba(0,255,65,0.15)";
      ctx.fillRect(s.mx - 8, s.my - 8, 16, 16);

      ctx.fillStyle = s.pressed ? R.red : R.green;
      ctx.font = "bold 9px 'Courier New'"; ctx.textAlign = "center";
      ctx.fillText("+", s.mx, s.my + 3); ctx.textAlign = "left";

      rafRef.current = requestAnimationFrame(loop);
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      const s = stateRef.current;
      s.pmx = s.mx; s.pmy = s.my;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      s.mx = Math.round(clientX - r.left);
      s.my = Math.round(clientY - r.top);
      s.trail.push({ x: s.mx, y: s.my });
      if (s.trail.length > 50) s.trail.shift();
      setPos({ x: Math.round(s.mx / SCALE), y: Math.round(s.my / SCALE) });
    }

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("touchmove", onMove, { passive: true });
    canvas.addEventListener("mousedown", () => stateRef.current.pressed = true);
    canvas.addEventListener("mouseup", () => stateRef.current.pressed = false);
    canvas.addEventListener("mouseleave", () => { stateRef.current.pressed = false; stateRef.current.trail = []; });

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>INTERACTIVIDAD</Badge>
        <h3 style={h3style}>{'>'} Mouse en tiempo real</h3>
        <p style={descStyle}>Processing escucha al mouse con <code style={{ color: R.cyan }}>mouseX</code> y <code style={{ color: R.cyan }}>mouseY</code>.</p>
        <InfoCard label="VARIABLES DEL SISTEMA">
          <span style={{ color: R.cyan }}>mouseX / mouseY</span> → posición actual<br />
          <span style={{ color: R.amber }}>pmouseX / pmouseY</span> → anterior<br />
          <span style={{ color: R.pink }}>mousePressed</span> → ¿hay click?
        </InfoCard>
        <InfoCard label="POSICIÓN ACTUAL">
          X: <span style={{ color: R.amber }}>{pos.x}</span> &nbsp; Y: <span style={{ color: R.amber }}>{pos.y}</span>
        </InfoCard>
      </div>
      <div>
        <canvas ref={ref} width={CANVAS_SIZE} height={CANVAS_SIZE}
          style={{ ...canvasStyle, cursor: "crosshair" }} />
        <Code lines={[
          `${kw("void")} ${fn("draw")}() {`,
          `  ${fn("background")}(${num(0)});`,
          `  ${fn("fill")}(${num(0)}, ${num(255)}, ${num(65)});`,
          `  ${fn("rect")}(mouseX-8, mouseY-8, ${num(16)}, ${num(16)});`,
          `  ${cm("// traza con el mouse")}`,
          `  ${fn("line")}(pmouseX, pmouseY, mouseX, mouseY);`,
          `}`,
        ]} />
      </div>
    </div>
  );
}

// Charts 
function TabCharts() {
  const ref = useRef(null);
  const [chartType, setChartType] = useState("bar");
  const [va, setVa] = useState(70);
  const [vb, setVb] = useState(45);
  const [vc, setVc] = useState(80);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const W = 220, H = 200;
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#0d1f0d"; ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath(); ctx.moveTo(0, i * (H / 4)); ctx.lineTo(W, i * (H / 4)); ctx.stroke();
    }

    const vals = [va, vb, vc];
    const cols = ["#50fa7b", "#8be9fd", "#ff79c6"];
    const labels = ["A", "B", "C"];

    if (chartType === "bar") {
      const maxV = Math.max(...vals);
      vals.forEach((v, i) => {
        const bw = 40, bh = Math.round((v / maxV) * (H - 30));
        const x = 20 + i * 62, y = H - 14 - bh;
        ctx.fillStyle = cols[i] + "33";
        ctx.strokeStyle = cols[i]; ctx.lineWidth = 1.5;
        ctx.fillRect(x, y, bw, bh);
        ctx.strokeRect(x, y, bw, bh);
        ctx.fillStyle = cols[i]; ctx.font = "11px 'Courier New'";
        ctx.fillText(labels[i], x + 15, H - 3);
        ctx.fillText(v, x + 10, y - 4);
      });
    } else {
      const total = vals.reduce((a, b) => a + b, 0);
      let angle = -Math.PI / 2;
      const cx = 110, cy = 100, r = 70;
      vals.forEach((v, i) => {
        const slice = (v / total) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, angle, angle + slice);
        ctx.closePath();
        ctx.fillStyle = cols[i] + "22";
        ctx.strokeStyle = cols[i]; ctx.lineWidth = 2;
        ctx.fill(); ctx.stroke();
        const mid = angle + slice / 2;
        ctx.fillStyle = cols[i]; ctx.font = "bold 12px 'Courier New'";
        ctx.fillText(labels[i], cx + Math.cos(mid) * 45 - 4, cy + Math.sin(mid) * 45 + 4);
        angle += slice;
      });
    }
  }, [chartType, va, vb, vc]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>ACTIVIDAD 1</Badge>
        <h3 style={h3style}>{'>'} Gráficos</h3>
        <p style={descStyle}>Investigar y dibujar gráficos de barra, torta, etc. en Processing.</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {["bar", "pie"].map(t => (
            <button key={t} onClick={() => setChartType(t)} style={{
              fontFamily: R.fontMono, fontSize: 11, padding: "6px 14px",
              background: chartType === t ? R.greenFaint : "transparent",
              border: `1px solid ${chartType === t ? R.green : R.border}`,
              color: chartType === t ? R.green : R.greenDim, cursor: "pointer", letterSpacing: "0.08em",
            }}>{t === "bar" ? "BARRA" : "TORTA"}</button>
          ))}
        </div>
        <Slider label="VALOR A" min={10} max={100} value={va} onChange={setVa} />
        <Slider label="VALOR B" min={10} max={100} value={vb} onChange={setVb} />
        <Slider label="VALOR C" min={10} max={100} value={vc} onChange={setVc} />
      </div>
      <div>
        <canvas ref={ref} width={220} height={200} style={canvasStyle} />
        <Code lines={chartType === "bar" ? [
          `${kw("int")}[] vals = {${num(va)},${num(vb)},${num(vc)}};`,
          `${kw("for")}(${kw("int")} i=0; i<vals.length; i++){`,
          `  ${kw("int")} h = ${kw("int")}(vals[i]/100.0*300);`,
          `  ${fn("rect")}(60+i*120, 350-h, 80, h);`,
          `}`,
        ] : [
          `${kw("float")} total=${num(va + vb + vc)};`,
          `${kw("float")} a=-${fn("HALF_PI")};`,
          `${kw("for")}(${kw("int")} i=0; i<3; i++){`,
          `  ${kw("float")} s=vals[i]/total*${fn("TWO_PI")};`,
          `  ${fn("arc")}(200,200,280,280,a,a+s,${fn("PIE")});`,
          `  a+=s;`,
          `}`,
        ]} />
      </div>
    </div>
  );
}

// Semáforo
const SEM_COLORS = ["#50fa7b", "#f1fa8c", "#ff5555"];
const SEM_NAMES = ["VERDE", "AMARILLO", "ROJO"];
const SEM_DURATIONS = [3, 1, 3];

function TabSemaforo() {
  const ref = useRef(null);
  const [state, setState] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [pedPending, setPedPending] = useState(false);
  const semRef = useRef({ state: 0, countdown: 3, pedPending: false });

  useEffect(() => {
    const interval = setInterval(() => {
      const s = semRef.current;
      s.countdown--;
      setCountdown(s.countdown);
      if (s.countdown <= 0) {
        if (s.pedPending && s.state !== 2) {
          s.state = 2; s.countdown = 3; s.pedPending = false;
          setPedPending(false);
        } else {
          s.state = (s.state + 1) % 3;
          s.countdown = SEM_DURATIONS[s.state];
        }
        setState(s.state);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const W = 100, H = 220;
    ctx.fillStyle = "#111"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#1a1a1a"; ctx.strokeStyle = "#333"; ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(8, 8, W - 16, H - 16, 4);
    else ctx.rect(8, 8, W - 16, H - 16);
    ctx.fill(); ctx.stroke();

    [55, 110, 165].forEach((y, i) => {
      const active = i === state;
      if (active) {
        ctx.shadowColor = SEM_COLORS[i];
        ctx.shadowBlur = 12;
      }
      ctx.beginPath(); ctx.arc(W / 2, y, 16, 0, Math.PI * 2);
      ctx.fillStyle = active ? SEM_COLORS[i] : SEM_COLORS[i] + "22";
      ctx.fill();
      ctx.strokeStyle = active ? SEM_COLORS[i] : "#333"; ctx.lineWidth = 1;
      ctx.stroke();
      ctx.shadowBlur = 0;
    });
  }, [state]);

  function pedestrian() {
    const s = semRef.current;
    if (s.state === 2) return;
    s.pedPending = true;
    setPedPending(true);
    if (s.state !== 1) { s.state = 1; s.countdown = 1; setState(1); setCountdown(1); }
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>ACTIVIDAD 2</Badge>
        <h3 style={h3style}>{'>'} Semáforo</h3>
        <p style={descStyle}>Ciclo automático: Verde 3s → Amarillo 1s → Rojo 3s. Botón peatonal acelera a Rojo.</p>
        <InfoCard label="ESTADO">
          <span style={{ color: SEM_COLORS[state], fontSize: 28 }}>{SEM_NAMES[state]}</span><br />
          Próximo cambio: <span style={{ color: R.amber }}>{countdown}s</span>
        </InfoCard>
        {pedPending && (
          <InfoCard label="PEATÓN">
            <span style={{ color: R.red }}>ESPERANDO ROJO...</span>
          </InfoCard>
        )}
        <button onClick={pedestrian} style={{
          fontFamily: R.fontMono, fontSize: 11, padding: "10px 18px", marginTop: 8,
          background: "transparent", border: `2px solid ${R.red}`, color: R.red,
          cursor: "pointer", letterSpacing: "0.1em", display: "block",
        }}>⬛ BOTÓN PEATONAL</button>
      </div>
      <div>
        <canvas ref={ref} width={100} height={220} style={{ ...canvasStyle, maxWidth: 100 }} />
        <Code lines={[
          `${cm("// ciclo automático")}`,
          `${kw("void")} ${fn("draw")}() {`,
          `  ${fn("background")}(${num(30)});`,
          `  drawLight(luz1, luz2, luz3);`,
          `  ${kw("if")}(mousePressed)`,
          `    accelerateToRed();`,
          `}`,
        ]} />
      </div>
    </div>
  );
}

// Task App
const INITIAL_TASKS = [
  { name: "setup() y draw()", done: true },
  { name: "Cruz central", done: true },
  { name: "Flor digital", done: true },
  { name: "Cuatro esquinas", done: false },
  { name: "Semáforo", done: false },
];

function TabTaskApp() {
  const ref = useRef(null);
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const done = tasks.filter(t => t.done).length;
  const pct = Math.round((done / tasks.length) * 100);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const W = 220, H = 220;
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);

    // Donut chart
    const cx = 110, cy = 95, r = 60;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "#1a3a1a"; ctx.lineWidth = 14; ctx.stroke();
    const arc = (pct / 100) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + arc);
    ctx.strokeStyle = "#50fa7b"; ctx.lineWidth = 14; ctx.lineCap = "round"; ctx.stroke();

    ctx.fillStyle = "#00ff41"; ctx.font = "bold 30px 'Courier New'"; ctx.textAlign = "center";
    ctx.fillText(pct + "%", cx, cy + 8);
    ctx.font = "11px 'Courier New'"; ctx.fillStyle = "#3a5a3a";
    ctx.fillText("COMPLETADO", cx, cy + 26);
    ctx.textAlign = "left";

    // Bar
    const bx = 14, by = 175, bw = 192, bh = 14;
    ctx.fillStyle = "#0d1f0d"; ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = "#50fa7b"; ctx.fillRect(bx, by, Math.round(bw * pct / 100), bh);
    ctx.strokeStyle = "#1a3a1a"; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, bh);

    ctx.fillStyle = "#3a5a3a"; ctx.font = "10px 'Courier New'"; ctx.textAlign = "center";
    ctx.fillText(`${done} / ${tasks.length} tareas`, cx, 205);
    ctx.textAlign = "left";
  }, [tasks, done, pct]);

  function toggle(i) {
    setTasks(prev => prev.map((t, idx) => idx === i ? { ...t, done: !t.done } : t));
  }

  function addTask() {
    const names = ["mouseX/Y", "fill()", "stroke()", "animación", "variables"];
    setTasks(prev => [...prev, { name: names[Math.floor(Math.random() * names.length)], done: false }]);
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, alignItems: "start" }}>
      <div>
        <Badge>ACTIVIDAD 3</Badge>
        <h3 style={h3style}>{'>'} App de tareas</h3>
        <p style={descStyle}>Integrar Processing para mostrar el progreso visual de tareas completadas.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          {[["HECHAS", done, R.green], ["PENDIENTES", tasks.length - done, R.red]].map(([l, v, c]) => (
            <div key={l} style={{ border: `1px solid ${R.border}`, padding: "8px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: R.greenDim, fontFamily: R.fontMono, marginBottom: 4 }}>{l}</div>
              <div style={{ fontSize: 28, color: c, fontFamily: R.font }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ fontFamily: R.font, fontSize: 18, lineHeight: 2.2 }}>
          {tasks.map((t, i) => (
            <div key={i} onClick={() => toggle(i)} style={{ cursor: "pointer", display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{ color: t.done ? R.green : R.greenDim }}>{t.done ? "[X]" : "[ ]"}</span>
              <span style={{ color: t.done ? R.greenDim : R.green, textDecoration: t.done ? "line-through" : "none" }}>{t.name}</span>
            </div>
          ))}
        </div>
        <button onClick={addTask} style={{
          marginTop: 10, fontFamily: R.fontMono, fontSize: 11, padding: "8px 14px",
          background: "transparent", border: `1px solid ${R.green}`, color: R.green,
          cursor: "pointer", letterSpacing: "0.08em",
        }}>+ NUEVA TAREA</button>
      </div>
      <div>
        <canvas ref={ref} width={220} height={220} style={canvasStyle} />
        <Code lines={[
          `${cm("// gráfico circular")}`,
          `${kw("float")} pct = ${num(done)}/${num(tasks.length)}.0;`,
          `${fn("arc")}(${num(200)},${num(200)},${num(200)},${num(200)},`,
          `    -HALF_PI,`,
          `    -HALF_PI+pct*TWO_PI);`,
        ]} />
      </div>
    </div>
  );
}

// raíz
const TABS = [
  "COORDENADAS", "EJ.1 CRUZ", "EJ.2 FLOR",
  "EJ.3 ESQUINAS", "INTERACTIVIDAD",
  "ACT.1 CHARTS", "ACT.2 SEMÁFORO", "ACT.3 TASKS",
];
const PANELS = [
  TabCoordenadas, TabCruz, TabFlor, TabEsquinas,
  TabInteractividad, TabCharts, TabSemaforo, TabTaskApp,
];

export default function App() {
  const [active, setActive] = useState(0);
  const Panel = PANELS[active];

  return (
    <div style={{
      background: R.bg,
      minHeight: "100vh",
      fontFamily: R.font,
      color: R.green,
      padding: "0 0 40px",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: `1px solid ${R.border}`,
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: "#000",
      }}>
        <span style={{ fontSize: 11, fontFamily: R.fontMono, color: R.greenDim, letterSpacing: "0.2em" }}>
          PROG_VII • 2026 • PROCESSING
        </span>
        <span style={{ color: R.border }}>|</span>
        <span style={{ fontSize: 11, fontFamily: R.fontMono, color: R.greenDim }}>
          SISTEMA OPERATIVO: <span style={{ color: R.green }}>RUNNING</span>
        </span>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: 0,
        borderBottom: `2px solid ${R.border}`,
        background: "#000",
        padding: "0 24px",
      }}>
        {TABS.map((t, i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            fontFamily: R.fontMono,
            fontSize: 10,
            padding: "10px 14px",
            background: active === i ? R.greenFaint : "transparent",
            border: "none",
            borderBottom: active === i ? `2px solid ${R.green}` : "2px solid transparent",
            color: active === i ? R.green : R.greenDim,
            cursor: "pointer",
            letterSpacing: "0.08em",
            marginBottom: -2,
            transition: "all 0.1s",
          }}>{t}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "24px", maxWidth: 720, margin: "0 auto" }}>
        <Panel />
      </div>
    </div>
  );
}