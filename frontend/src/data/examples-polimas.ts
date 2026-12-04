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
import pw4gMaster from '../../../deploy/simlab/examples/pw4/4Ga_sketch.ino?raw';
import pw4gSlave from '../../../deploy/simlab/examples/pw4/4Gb_sketch.ino?raw';
import c4g from '../../../deploy/simlab/examples/pw4/4G_circuit.json?raw';
import c4h from '../../../deploy/simlab/examples/pw4/4H_circuit.json?raw';
import pw3i from '../../../deploy/simlab/examples/pw3/3I_sketch.ino?raw';
import pw3ka from '../../../deploy/simlab/examples/pw3/3Ka_sketch.ino?raw';
import pw3kb from '../../../deploy/simlab/examples/pw3/3Kb_sketch.ino?raw';
import pw3ma from '../../../deploy/simlab/examples/pw3/3Ma_sketch.ino?raw';
import pw3mb from '../../../deploy/simlab/examples/pw3/3Mb_sketch.ino?raw';
import c3i from '../../../deploy/simlab/examples/pw3/3I_circuit.json?raw';
import c3j from '../../../deploy/simlab/examples/pw3/3J_circuit.json?raw';
import c3k from '../../../deploy/simlab/examples/pw3/3K_circuit.json?raw';
import c3l from '../../../deploy/simlab/examples/pw3/3L_circuit.json?raw';
import c3m from '../../../deploy/simlab/examples/pw3/3M_circuit.json?raw';
import pw1a from '../../../deploy/simlab/examples/pw1/1A_sketch.ino?raw';
import c1a from '../../../deploy/simlab/examples/pw1/1A_circuit.json?raw';
import pw1b from '../../../deploy/simlab/examples/pw1/1B_sketch.ino?raw';
import c1b from '../../../deploy/simlab/examples/pw1/1B_circuit.json?raw';
import pw1c from '../../../deploy/simlab/examples/pw1/1C_sketch.ino?raw';
import c1c from '../../../deploy/simlab/examples/pw1/1C_circuit.json?raw';
import pw1d from '../../../deploy/simlab/examples/pw1/1D_sketch.ino?raw';
import c1d from '../../../deploy/simlab/examples/pw1/1D_circuit.json?raw';
import pw1e from '../../../deploy/simlab/examples/pw1/1E_sketch.ino?raw';
import c1e from '../../../deploy/simlab/examples/pw1/1E_circuit.json?raw';
import pw1f from '../../../deploy/simlab/examples/pw1/1F_sketch.ino?raw';
import c1f from '../../../deploy/simlab/examples/pw1/1F_circuit.json?raw';
import pw1g from '../../../deploy/simlab/examples/pw1/1G_sketch.ino?raw';
import c1g from '../../../deploy/simlab/examples/pw1/1G_circuit.json?raw';
import pw1h from '../../../deploy/simlab/examples/pw1/1H_sketch.ino?raw';
import c1h from '../../../deploy/simlab/examples/pw1/1H_circuit.json?raw';
import pw1i from '../../../deploy/simlab/examples/pw1/1I_sketch.ino?raw';
import c1i from '../../../deploy/simlab/examples/pw1/1I_circuit.json?raw';
import pw1j from '../../../deploy/simlab/examples/pw1/1J_sketch.ino?raw';
import c1j from '../../../deploy/simlab/examples/pw1/1J_circuit.json?raw';

interface Circuit {
  boards: { boardKind: string; x: number; y: number }[];
  components: ExampleProject['components'];
  wires: ExampleProject['wires'];
}

const TAGS = ['polimas', 'dec30182', 'pw5', 'spi', 'slave', 'master', 'two boards', 'uno'];
const TAGS_IO = ['polimas', 'dec30182', 'pw1', 'digital io', 'register', 'led', 'button', 'uno'];
const P1 = (t: string, title: string, desc: string, circuit: string, code: string): ExampleProject =>
  example(`polimas-pw1-task${t.toLowerCase()}`, `DEC30182 PW1 Task ${t}: ${title}`, desc, circuit, code, '', TAGS_IO);
const TAGS_UART = ['polimas', 'dec30182', 'pw3', 'uart', 'serial', 'two boards', 'uno'];
const TAGS_I2C = ['polimas', 'dec30182', 'pw4', 'i2c', 'wire', 'slave', 'master', 'two boards', 'uno'];

function example(
  id: string,
  title: string,
  description: string,
  circuitJson: string,
  master: string,
  slave: string,
  tags: string[] = TAGS,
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
    code: c.boards.length === 1 ? master : '',
    components: c.components,
    wires: c.wires,
    tags,
  };
}

const start = (task: string, from: string) =>
  `// DEC30182 PW${task[0]} Task ${task}: write your own program here.\n// Start from the Task ${from} program below, then change it.\n\n`;

export const polimasExamples: ExampleProject[] = [
  P1('1A', 'LED on at PD2 (register access)', 'DDRD and PORTD set bit 2: the LED on pin 2 lights. Labsheet code.', c1a, pw1a),
  P1('1B', 'two LEDs on at PD4 and PD5 (register access)', 'Bits 4 and 5 of DDRD and PORTD: the LEDs on pins 4 and 5 light. Labsheet code.', c1b, pw1b),
  P1('1C', 'blink an LED at PD3 (register access)', 'PORTD bit 3 set and cleared with delays: the LED on pin 3 blinks. Labsheet code.', c1c, pw1c),
  P1('1D', 'your own program, LED at PD6 (starter)', 'The Task 1D circuit, an LED on pin 6. Write your own register-access program to turn it on.', c1d, pw1d),
  P1('1E', 'LED on at pin 2 (Arduino framework)', 'pinMode and digitalWrite: the LED on pin 2 lights. Labsheet code.', c1e, pw1e),
  P1('1F', 'blink an LED at pin 3 (Arduino framework)', 'digitalWrite and delay: the LED on pin 3 blinks. Labsheet code.', c1f, pw1f),
  P1('1G', 'push button controls an LED (register access)', 'PB0 (pin 8) input with pull-up, PB1 (pin 9) output: the LED lights while the button is held. Labsheet code.', c1g, pw1g),
  P1('1H', 'two buttons, two LEDs (register access)', 'Buttons on PB2/PB3 (pins 10, 11), LEDs on PB4/PB5 (pins 12, 13). Labsheet code.', c1h, pw1h),
  P1('1I', 'push button controls an LED (Arduino framework)', 'digitalRead on pin 8, digitalWrite on pin 9. Labsheet code.', c1i, pw1i),
  P1('1J', 'two buttons, two LEDs (Arduino framework)', 'Buttons on pins 10 and 11, LEDs on pins 13 and 12. Labsheet code.', c1j, pw1j),
  example('polimas-pw3-task3i', 'DEC30182 PW3 Task 3I: two Unos over UART, one program',
    'Two Arduino Unos, TX and RX crossed (1 to 0, 0 to 1) plus GND, running the same program. A button on either Uno toggles the LED on the other. Labsheet code.',
    c3i, pw3i, pw3i, TAGS_UART),
  example('polimas-pw3-task3j', 'DEC30182 PW3 Task 3J: two buttons, two LEDs per board (starter)',
    'The Task 3J circuit: on each Uno, buttons on pins 2 and 3 and LEDs on pins 8 and 9. Both boards start with the Task 3I program: change it so each button toggles the matching LED on the other Uno.',
    c3j, start('3J', '3I') + pw3i, start('3J', '3I') + pw3i, TAGS_UART),
  example('polimas-pw3-task3k', 'DEC30182 PW3 Task 3K: send a potentiometer reading over UART',
    'Uno A reads a potentiometer on A0 and sends it as two bytes; Uno B rebuilds the reading and prints the voltage. Click the knob and use the arrow keys to turn it. Labsheet code.',
    c3k, pw3ka, pw3kb, TAGS_UART),
  example('polimas-pw3-task3l', 'DEC30182 PW3 Task 3L: a remote voltage threshold (starter)',
    'The Task 3L circuit: a potentiometer on Uno A, an LED on pin 8 of Uno B. Uno A keeps Task3Ka; Uno B starts with Task3Kb: change it so the LED lights above 2.5 V.',
    c3l, pw3ka, start('3L', '3K') + pw3kb, TAGS_UART),
  example('polimas-pw3-task3m', 'DEC30182 PW3 Task 3M: send the LM35 temperature over UART',
    'Uno A reads a real LM35 on A0 with the 1.1 V internal reference and sends the whole degrees; Uno B prints them. Set the temperature in the LM35 properties. Labsheet code.',
    c3m, pw3ma, pw3mb, TAGS_UART),
  example('polimas-pw4-task4g', 'DEC30182 PW4 Task 4G: I2C Master button toggles Slave LED',
    'Two Arduino Unos over I2C (SCL/SDA pads beside AREF = A5/A4, plus GND). Press the button on Uno A (Master): it sends 1 to address 8 and the LED on pin 8 of Uno B (Slave) toggles. Labsheet code.',
    c4g, pw4gMaster, pw4gSlave, TAGS_I2C),
  example('polimas-pw4-task4h', 'DEC30182 PW4 Task 4H: two buttons, two LEDs over I2C (starter)',
    'The Task 4H circuit: buttons on pins 2 and 3 of Uno A, LEDs on pins 8 and 9 of Uno B. Both boards start with the Task 4G programs: change them so each button toggles its own LED.',
    c4h, start('4H', '4G') + pw4gMaster, start('4H', '4G') + pw4gSlave, TAGS_I2C),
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
