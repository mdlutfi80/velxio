/**
 * simlab.polimas.net: DEC30182 Embedded System Applications lab examples.
 * Two Unos on one canvas talk over SPI (Uno B runs as the SPI slave, which this fork adds
 * to the AVR simulator).
 *
 * The circuits are exported from the same UI build the how-to videos record
 * (smartgradeai_private/pw-video/vx/export_examples.py), so a student who opens an example
 * sees exactly the wiring of the video: 330 ohm resistors, every wire on its own route,
 * none across a part. 5A/5C carry the labsheet programs. 5B/5D are tasks where students
 * write their own code, so their examples are the circuit with the 5A/5C programs to
 * start from, never an answer.
 */
import type { ExampleProject } from './examples';

import pw5aMaster from '../../../deploy/simlab/examples/pw5/5A_master.ino?raw';
import pw5aSlave from '../../../deploy/simlab/examples/pw5/5A_slave.ino?raw';
import pw5cMaster from '../../../deploy/simlab/examples/pw5/5C_master.ino?raw';
import pw5cSlave from '../../../deploy/simlab/examples/pw5/5C_slave.ino?raw';
import c5a from '../../../deploy/simlab/examples/pw5/5A_circuit.json?raw';
import c5b from '../../../deploy/simlab/examples/pw5/5B_circuit.json?raw';
import c5c from '../../../deploy/simlab/examples/pw5/5C_circuit.json?raw';
import c5d from '../../../deploy/simlab/examples/pw5/5D_circuit.json?raw';

interface Circuit {
  boards: { boardKind: string; x: number; y: number }[];
  components: ExampleProject['components'];
  wires: ExampleProject['wires'];
}

const TAGS = ['polimas', 'dec30182', 'pw5', 'spi', 'slave', 'master', 'two boards', 'uno'];

function example(
  id: string,
  title: string,
  description: string,
  circuitJson: string,
  master: string,
  slave: string,
): ExampleProject {
  const c = JSON.parse(circuitJson) as Circuit;
  return {
    id,
    title,
    description,
    category: 'communication',
    difficulty: 'intermediate',
    boardFilter: 'arduino-uno',
    boards: c.boards.map((b, i) => ({ boardKind: b.boardKind, x: b.x, y: b.y, code: i === 0 ? master : slave })),
    code: '',
    components: c.components,
    wires: c.wires,
    tags: TAGS,
  };
}

const start = (task: string, from: string) =>
  `// DEC30182 PW5 Task ${task}: write your own program here.\n// Start from the Task ${from} program below, then change it.\n\n`;

export const polimasExamples: ExampleProject[] = [
  example('polimas-pw5-task5a', 'DEC30182 PW5 Task 5A: SPI Master button toggles Slave LED',
    "Two Arduino Unos over SPI (13 SCK, 12 MISO, 11 MOSI, 10 SS, GND). Press the button on Uno A (Master): it sends 'T' and the LED on Uno B (Slave) toggles. Labsheet code.",
    c5a, pw5aMaster, pw5aSlave),
  example('polimas-pw5-task5b', 'DEC30182 PW5 Task 5B: two buttons, two LEDs (starter)',
    'The Task 5B circuit: buttons on pins 2 and 3 of Uno A, LEDs on pins 7 and 8 of Uno B. Both boards start with the Task 5A programs: change them so each button toggles its own LED.',
    c5b, start('5B', '5A') + pw5aMaster, start('5B', '5A') + pw5aSlave),
  example('polimas-pw5-task5c', 'DEC30182 PW5 Task 5C: SPI two-way, each button toggles the other LED',
    "Two Arduino Unos over SPI. Uno A (Master) sends 'T' when its button is pressed and Uno B (Slave) answers with 'T' when its own button is pressed, so each board toggles the other's LED. Labsheet code.",
    c5c, pw5cMaster, pw5cSlave),
  example('polimas-pw5-task5d', 'DEC30182 PW5 Task 5D: two of each, both ways (starter)',
    'The Task 5D circuit: on each Uno, buttons on pins 2 and 3 and LEDs on pins 7 and 8. Both boards start with the Task 5C programs: change them so each button toggles the matching LED on the other Uno.',
    c5d, start('5D', '5C') + pw5cMaster, start('5D', '5C') + pw5cSlave),
];
