
export function exportMidi(sequence: any[]) {
  const HEADER = [0x4D, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 1, 0xE0];
  const TRACK_HEADER = [0x4D, 0x54, 0x72, 0x6B];
  
  let events: number[] = [];
  let lastTime = 0;

  sequence.forEach(note => {
    const delta = Math.floor(note.startTime * 480) - lastTime;
    events.push(0, 0x90, note.midi, 0x64); // Note On
    events.push(120, 0x80, note.midi, 0);   // Note Off
    lastTime = Math.floor(note.startTime * 480) + 120;
  });

  events.push(0, 0xFF, 0x2F, 0); // End of Track
  
  const trackLen = events.length;
  const trackChunk = [
    ...TRACK_HEADER,
    (trackLen >> 24) & 0xff, (trackLen >> 16) & 0xff, (trackLen >> 8) & 0xff, trackLen & 0xff,
    ...events
  ];

  return new Blob([new Uint8Array([...HEADER, ...trackChunk])], { type: 'audio/midi' });
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
}
