// Top-down car, front at the top, drawn in a 340 x 690 box. Each part is one or more rounded rectangles: [x, y, width, height, radius].
const front = [
  { id: 'dash', label: 'Dashboard', shapes: [[84, 192, 172, 34, 12]] },
  { id: 'doors', label: 'Door panels', shapes: [[54, 236, 22, 238, 9], [264, 236, 22, 238, 9]] },
  { id: 'mat-fl', label: 'Driver floor mat', shapes: [[84, 232, 64, 42, 8]] },
  { id: 'mat-fr', label: 'Passenger floor mat', shapes: [[192, 232, 64, 42, 8]] },
  { id: 'console', label: 'Center console', shapes: [[153, 232, 34, 122, 10]] },
  { id: 'seat-fl', label: 'Driver seat', seat: true, shapes: [[84, 280, 64, 74, 14]] },
  { id: 'seat-fr', label: 'Passenger seat', seat: true, shapes: [[192, 280, 64, 74, 14]] },
  { id: 'floor-rear', label: 'Rear floor', shapes: [[84, 360, 172, 40, 8]] },
  { id: 'seat-rl', label: 'Rear left seat', seat: true, shapes: [[84, 406, 56, 70, 13]] },
  { id: 'seat-rm', label: 'Rear middle seat', seat: true, shapes: [[143, 406, 54, 70, 13]] },
  { id: 'seat-rr', label: 'Rear right seat', seat: true, shapes: [[200, 406, 56, 70, 13]] },
]

export const layouts = {
  sedan: { rearWindow: 'M80 486 H260 L248 520 Q170 530 92 520 Z', parts: [...front, { id: 'trunk', label: 'Trunk', shapes: [[84, 538, 172, 92, 16]] }] },
  suv: { rearWindow: 'M72 620 H268 L258 642 Q170 650 82 642 Z', parts: [...front, { id: 'trunk', label: 'Cargo area', shapes: [[84, 486, 172, 124, 14]] }] },
  large: {
    rearWindow: 'M72 620 H268 L258 642 Q170 650 82 642 Z',
    parts: [...front,
      { id: 'seat-3l', label: 'Third row left', seat: true, shapes: [[84, 484, 84, 62, 13]] },
      { id: 'seat-3r', label: 'Third row right', seat: true, shapes: [[172, 484, 84, 62, 13]] },
      { id: 'trunk', label: 'Cargo area', shapes: [[84, 554, 172, 56, 12]] },
    ],
  },
}
