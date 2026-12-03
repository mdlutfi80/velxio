/**
 * simlab.polimas.net: DEC30182 Embedded System Applications lab examples.
 * Two Unos on one canvas talk over SPI (Uno B runs as the SPI slave, which
 * this fork adds to the AVR simulator). The code is the labsheet's own.
 */
import type { ExampleProject } from './examples';

import pw5aMaster from '../../../deploy/simlab/examples/pw5/5A_master.ino?raw';
import pw5aSlave from '../../../deploy/simlab/examples/pw5/5A_slave.ino?raw';
import pw5cMaster from '../../../deploy/simlab/examples/pw5/5C_master.ino?raw';
import pw5cSlave from '../../../deploy/simlab/examples/pw5/5C_slave.ino?raw';

type Wire = ExampleProject['wires'][number];
type Comp = ExampleProject['components'][number];
type Pt = { x: number; y: number };

const A = 'arduino-uno';
const B = 'arduino-uno-2';

// Board corners on the canvas. Uno pin offsets from its corner come from the
// element's pinInfo: the top header sits 9 px down, the power header 191.5.
const BOARD_Y = 100;
const BOARD_X: Record<string, number> = { [A]: 60, [B]: 560 };
const HEADER_X: Record<string, number> = {
  'GND.1': 115.5, '13': 125, '12': 134.5, '11': 144, '10': 153.5, '7': 189, '2': 236.5,
  'GND.2': 169.5, 'GND.3': 179,
};
const TOP = BOARD_Y + 9;
const BOTTOM = BOARD_Y + 191.5;
const px = (board: string, pin: string): number => BOARD_X[board] + HEADER_X[pin];

function wire(id: string, from: [string, string], to: [string, string], color: string, waypoints: Pt[]): Wire {
  return {
    id,
    start: { componentId: from[0], pinName: from[1] },
    end: { componentId: to[0], pinName: to[1] },
    color,
    waypoints,
  };
}

/**
 * SPI between the boards as a ribbon over the top: each line rises from Uno A,
 * runs on its own lane and drops onto the same pin of Uno B. The leftmost pin
 * takes the highest lane, so the lines never cross over Uno A.
 */
const SPI_LINES: Array<[string, string, number]> = [
  ['GND.1', '#000000', 30],
  ['13', '#ff9800', 42],
  ['12', '#9c27b0', 54],
  ['11', '#2196f3', 66],
  ['10', '#4caf50', 78],
];
const spiBus: Wire[] = SPI_LINES.map(([pin, color, lane]) =>
  wire(`spi-${pin}`, [A, pin], [B, pin], color, [
    { x: px(A, pin), y: lane },
    { x: px(B, pin), y: lane },
  ]),
);

/**
 * The parts of one board, all to its right: LED on pin 7 through 220 ohm
 * (top), push button on pin 2 to GND (below). Every line is square and none
 * runs across a part. GND goes to the power header on two rails under the
 * board.
 */
function ledParts(board: string, id: string): { comps: Comp[]; wires: Wire[] } {
  const X = BOARD_X[board];
  const r = `${id}-r`;
  // Resistor pin 1 at (X+310, 150), pin 2 58.8 px right; LED anode/cathode
  // legs at (X+405, 200) / (X+395, 200).
  const rx = X + 310;
  const ledX = X + 380;
  const ax = ledX + 25;
  const cx = ledX + 15;
  return {
    comps: [
      { type: 'wokwi-resistor', id: r, x: rx, y: 150 - 5.65, properties: { value: '220' } },
      { type: 'wokwi-led', id, x: ledX, y: 158, properties: { color: 'red' } },
    ],
    wires: [
      wire(`${id}-w1`, [board, '7'], [r, '1'], '#e74c3c', [
        { x: px(board, '7'), y: 86 },
        { x: X + 300, y: 86 },
        { x: X + 300, y: 150 },
      ]),
      wire(`${id}-w2`, [r, '2'], [id, 'A'], '#e74c3c', [
        { x: X + 430, y: 150 },
        { x: X + 430, y: 220 },
        { x: ax, y: 220 },
      ]),
      wire(`${id}-w3`, [id, 'C'], [board, 'GND.2'], '#000000', [
        { x: cx, y: 340 },
        { x: px(board, 'GND.2'), y: 340 },
      ]),
    ],
  };
}

function buttonParts(board: string, id: string): { comps: Comp[]; wires: Wire[] } {
  const X = BOARD_X[board];
  // Button corner at (X+310, 250): 1.l at (X+310, 263), 2.r at (X+377, 282).
  const bx = X + 310;
  return {
    comps: [{ type: 'wokwi-pushbutton', id, x: bx, y: 250, properties: { color: 'green' } }],
    wires: [
      wire(`${id}-sig`, [board, '2'], [id, '1.l'], '#22aaff', [
        { x: px(board, '2'), y: 94 },
        { x: X + 290, y: 94 },
        { x: X + 290, y: 263 },
      ]),
      wire(`${id}-gnd`, [id, '2.r'], [board, 'GND.3'], '#000000', [
        { x: bx + 73, y: 282 },
        { x: bx + 73, y: 322 },
        { x: px(board, 'GND.3'), y: 322 },
      ]),
    ],
  };
}

const a5 = { btn: buttonParts(A, 'btn-a'), led: ledParts(B, 'led-b') };
const c5 = {
  btnA: buttonParts(A, 'btn-a'),
  ledA: ledParts(A, 'led-a'),
  btnB: buttonParts(B, 'btn-b'),
  ledB: ledParts(B, 'led-b'),
};

export const polimasExamples: ExampleProject[] = [
  {
    id: 'polimas-pw5-task5a',
    title: 'DEC30182 PW5 Task 5A: SPI Master button toggles Slave LED',
    description:
      'Two Arduino Unos over SPI (13 SCK, 12 MISO, 11 MOSI, 10 SS, GND). Press the button on Uno A (Master): it sends \'T\' and the LED on Uno B (Slave) toggles. Labsheet code.',
    category: 'communication',
    difficulty: 'intermediate',
    boardFilter: 'arduino-uno',
    boards: [
      { boardKind: 'arduino-uno', x: BOARD_X[A], y: BOARD_Y, code: pw5aMaster },
      { boardKind: 'arduino-uno', x: BOARD_X[B], y: BOARD_Y, code: pw5aSlave },
    ],
    code: '',
    components: [...a5.btn.comps, ...a5.led.comps],
    wires: [...spiBus, ...a5.btn.wires, ...a5.led.wires],
    tags: ['polimas', 'dec30182', 'pw5', 'spi', 'slave', 'master', 'two boards', 'uno'],
  },
  {
    id: 'polimas-pw5-task5c',
    title: 'DEC30182 PW5 Task 5C: SPI two-way, each button toggles the other LED',
    description:
      'Two Arduino Unos over SPI. Uno A (Master) sends \'T\' when its button is pressed and Uno B (Slave) answers with \'T\' when its own button is pressed, so each board toggles the other\'s LED. Labsheet code.',
    category: 'communication',
    difficulty: 'intermediate',
    boardFilter: 'arduino-uno',
    boards: [
      { boardKind: 'arduino-uno', x: BOARD_X[A], y: BOARD_Y, code: pw5cMaster },
      { boardKind: 'arduino-uno', x: BOARD_X[B], y: BOARD_Y, code: pw5cSlave },
    ],
    code: '',
    components: [...c5.btnA.comps, ...c5.ledA.comps, ...c5.btnB.comps, ...c5.ledB.comps],
    wires: [...spiBus, ...c5.btnA.wires, ...c5.ledA.wires, ...c5.btnB.wires, ...c5.ledB.wires],
    tags: ['polimas', 'dec30182', 'pw5', 'spi', 'slave', 'master', 'two boards', 'uno'],
  },
];
