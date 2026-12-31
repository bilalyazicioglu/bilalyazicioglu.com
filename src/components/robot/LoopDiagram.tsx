/**
 * The closed loop, clockwise from the camera. Drawn narrow on purpose, so the
 * labels are still readable when a phone scales it down.
 */

function Box({ x, y, w, h, title, detail }: { x: number; y: number; w: number; h: number; title: string; detail: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="fill-surface stroke-ink/40" />
      <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" className="fill-ink font-bold">
        {title}
      </text>
      <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" className="fill-muted" fontSize="10.5">
        {detail}
      </text>
    </g>
  );
}

const STAGES = [
  ["frame", "debayer, gamma"],
  ["detect", "ball x, y in mm"],
  ["PID", "error to plate tilt"],
  ["kinematics", "tilt to 3 servo arms"],
] as const;

export function LoopDiagram() {
  return (
    <svg
      viewBox="0 0 372 356"
      role="img"
      aria-labelledby="loop-title loop-desc"
      className="h-auto w-full max-w-[540px] font-ui"
      fontSize="12"
    >
      <title id="loop-title">Closed feedback loop of the ball balancing robot</title>
      <desc id="loop-desc">
        The OV5647 camera sends RAW10 frames over MIPI CSI-2 to the ARM64 board, which processes the frame, detects
        the ball, runs PID control and computes inverse kinematics. The board commands the PCA9685 over I2C, the
        PCA9685 drives three MG996R servos with 50 Hz PWM, the servos tilt the plate, the ball moves, and the camera
        sees its new position.
      </desc>
      <defs>
        <marker id="loop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 8 4 0 8z" className="fill-accent" />
        </marker>
      </defs>

      <rect x="206" y="1" width="165" height="354" className="fill-none stroke-ink/40" strokeDasharray="4 3" />
      <text x="288" y="21" textAnchor="middle" className="fill-ink font-bold">Control board</text>
      <text x="288" y="36" textAnchor="middle" className="fill-muted" fontSize="10.5">Linux, ARM64, Python</text>
      {STAGES.map(([title, detail], i) => (
        <Box key={title} x={214} y={46 + i * 78} w={149} h={48} title={title} detail={detail} />
      ))}

      <Box x={1} y={46} w={134} h={48} title="OV5647 camera" detail="below the plate" />
      <Box x={1} y={124} w={134} h={48} title="plate and ball" detail="clear acrylic" />
      <Box x={1} y={202} w={134} h={48} title="3 × MG996R" detail="servos, 120° apart" />
      <Box x={1} y={280} w={134} h={48} title="PCA9685" detail="PWM controller" />

      <g className="stroke-accent" strokeWidth="1.5" fill="none">
        <path d="M135 70H213" markerEnd="url(#loop-arrow)" />
        <path d="M288 94V123" markerEnd="url(#loop-arrow)" />
        <path d="M288 172V201" markerEnd="url(#loop-arrow)" />
        <path d="M288 250V279" markerEnd="url(#loop-arrow)" />
        <path d="M214 304H136" markerEnd="url(#loop-arrow)" />
        <path d="M68 280V251" markerEnd="url(#loop-arrow)" />
        <path d="M68 202V173" markerEnd="url(#loop-arrow)" />
        <path d="M68 124V95" markerEnd="url(#loop-arrow)" />
      </g>
      <g className="fill-muted" fontSize="10.5">
        <text x="170" y="62" textAnchor="middle">CSI-2</text>
        <text x="170" y="296" textAnchor="middle">I²C</text>
        <text x="76" y="269">50 Hz PWM</text>
        <text x="76" y="191">tilt</text>
        <text x="76" y="113">position</text>
      </g>
    </svg>
  );
}
