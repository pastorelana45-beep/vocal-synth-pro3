
export function detectPitch(buffer: Float32Array, sampleRate: number): { pitch: number; clarity: number } {
  let sum = 0;
  for (let i = 0; i < buffer.length; i++) sum += buffer[i] * buffer[i];
  const rms = Math.sqrt(sum / buffer.length);
  if (rms < 0.01) return { pitch: -1, clarity: 0 };

  const halfSize = Math.floor(buffer.length / 2);
  const yinBuffer = new Float32Array(halfSize);
  for (let tau = 0; tau < halfSize; tau++) {
    for (let i = 0; i < halfSize; i++) {
      const delta = buffer[i] - buffer[i + tau];
      yinBuffer[tau] += delta * delta;
    }
  }

  let tauFound = -1;
  for (let tau = 2; tau < halfSize; tau++) {
    if (yinBuffer[tau] < 0.15) {
      tauFound = tau;
      break;
    }
  }

  if (tauFound === -1) return { pitch: -1, clarity: 0 };
  return { pitch: sampleRate / tauFound, clarity: 1 };
}

export function midiToNoteName(midi: number): string {
  const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  return `${noteNames[midi % 12]}${Math.floor(midi / 12) - 1}`;
}
