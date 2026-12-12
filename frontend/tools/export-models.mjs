import { mkdir, writeFile } from 'node:fs/promises';
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { makeCookie, poseCookie } from '../lib/cookie-model.mjs';
import { products } from '../lib/products.js';

globalThis.FileReader ??= class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend?.();
  }
};

const destination = new URL('../assets/modelos/', import.meta.url);
await mkdir(destination, { recursive: true });
const exporter = new GLTFExporter();

for (const product of products) {
  const cookie = makeCookie(product);
  const scene = new THREE.Scene();
  scene.add(cookie.group);
  const duration = 1.5;
  const steps = 30;
  const frames = Array.from({ length: steps + 1 }, (_, index) => index * duration / steps);
  const subjects = [cookie.left.group, cookie.right.group, ...cookie.debris.children];
  const transforms = subjects.map(() => ({ positions: [], rotations: [] }));

  for (const time of frames) {
    const progress = THREE.MathUtils.smoothstep(time, .2, 1.3);
    poseCookie(cookie, progress);
    subjects.forEach((subject, index) => {
      transforms[index].positions.push(...subject.position.toArray());
      transforms[index].rotations.push(...subject.quaternion.toArray());
    });
  }

  const tracks = subjects.flatMap((subject, index) => [
    new THREE.VectorKeyframeTrack(`${subject.uuid}.position`, frames, transforms[index].positions),
    new THREE.QuaternionKeyframeTrack(`${subject.uuid}.quaternion`, frames, transforms[index].rotations),
  ]);

  for (const filling of [cookie.left.filling, cookie.right.filling]) {
    const fullSize = filling.scale.toArray();
    tracks.push(new THREE.VectorKeyframeTrack(`${filling.uuid}.scale`, [0, .29, .47, duration], [0, 0, 0, 0, 0, 0, ...fullSize, ...fullSize]));
  }

  for (const crumb of cookie.debris.children) {
    const fullSize = crumb.scale.toArray();
    tracks.push(new THREE.VectorKeyframeTrack(`${crumb.uuid}.scale`, [0, .37, .54, 1.2, duration], [0, 0, 0, 0, 0, 0, ...fullSize, ...fullSize, 0, 0, 0]));
  }

  poseCookie(cookie, 0);
  const animation = new THREE.AnimationClip('Partir cookie', duration, tracks);
  const glb = await exporter.parseAsync(scene, { animations: [animation], binary: true, onlyVisible: false });
  await writeFile(new URL(`${product.slug}.glb`, destination), Buffer.from(glb));
}
