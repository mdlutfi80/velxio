/**
 * simlab.polimas.net: the lab's own sensor chips, listed in the component
 * picker like any part. They ride the My Chips path (custom + the custom-chip
 * element), so dropping one copies its source, prebuilt wasm and face image
 * into a normal custom-chip component.
 */
import type { ComponentMetadata } from '../types/component-metadata';

import lm35C from '../../../deploy/simlab/chips/lm35/chip.c?raw';
import lm35J from '../../../deploy/simlab/chips/lm35/chip.json?raw';
import lm35Svg from '../../../deploy/simlab/chips/lm35/face.svg?raw';
import lm35Wasm from '../../../deploy/simlab/chips/lm35/chip.wasm.b64?raw';
import bmp180C from '../../../deploy/simlab/chips/bmp180/chip.c?raw';
import bmp180J from '../../../deploy/simlab/chips/bmp180/chip.json?raw';
import bmp180Svg from '../../../deploy/simlab/chips/bmp180/face.svg?raw';
import bmp180Wasm from '../../../deploy/simlab/chips/bmp180/chip.wasm.b64?raw';

const svgUrl = (svg: string): string =>
  `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;

function chip(
  id: string,
  name: string,
  description: string,
  sourceC: string,
  chipJson: string,
  svg: string,
  wasm: string,
  tags: string[],
): ComponentMetadata {
  return {
    id,
    tagName: 'velxio-custom-chip',
    name,
    category: 'sensors',
    description,
    thumbnail: svg,
    properties: [],
    defaultValues: {
      chipName: name,
      sourceC,
      chipJson,
      wasmBase64: wasm.trim(),
      image: svgUrl(svg),
      romBytes: '',
      programFile: '',
      programTarget: '',
    },
    pinCount: 0,
    tags,
    custom: true,
    featured: true,
  };
}

export const POLIMAS_CHIPS: ComponentMetadata[] = [
  chip('polimas-lm35', 'LM35', 'LM35 temperature sensor: VOUT = 10 mV per °C. Set the temperature in the chip properties.',
    lm35C, lm35J, lm35Svg, lm35Wasm, ['lm35', 'temperature', 'sensor', 'analog', 'polimas']),
  chip('polimas-bmp180', 'BMP180 (GY-68)', 'BMP180 pressure and temperature sensor, I2C 0x77, for the Adafruit BMP085 library.',
    bmp180C, bmp180J, bmp180Svg, bmp180Wasm, ['bmp180', 'bmp085', 'gy-68', 'pressure', 'barometer', 'temperature', 'i2c', 'polimas']),
];
