import * as THREE from 'three';

function randomGenerator(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function outline(angle) {
  return 1 + .052 * Math.sin(angle * 5 + .6) + .024 * Math.cos(angle * 11 + 1.5);
}

function surfaceHeight(radius, x, z) {
  const dome = .23 + .18 * (1 - radius ** 2);
  return dome + .035 * Math.sin(10 * x + 5 * z) * Math.cos(8 * z) + .014 * Math.cos(23 * z - 13 * x);
}

function pastryColor(x, z, grain, palette) {
  const fissure = Math.abs(Math.sin(x * 21 + Math.sin(z * 13) * 1.6) + Math.sin(z * 28 - x * 11));
  const crag = Math.sin(x * 65 + z * 93) * Math.sin(x * 103 - z * 79);
  const toasted = Math.max(0, 1 - fissure * 5) * .34;
  return palette.crumb.clone().lerp(palette.crust, THREE.MathUtils.clamp(toasted + crag * .19 + grain * .29, 0, .82));
}

function gridGeometry(rows, columns, sample) {
  const positions = [];
  const colors = [];
  const indices = [];

  for (let row = 0; row <= rows; row += 1) {
    for (let column = 0; column <= columns; column += 1) {
      const { position, color } = sample(row / rows, column / columns);
      positions.push(...position);
      colors.push(color.r, color.g, color.b);
      if (row === rows || column === columns) continue;
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function addMesh(parent, geometry, material, name) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeHalf(palette, seed) {
  const group = new THREE.Group();
  const random = randomGenerator(seed);
  const dough = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .91, side: THREE.DoubleSide });

  for (const isTop of [true, false]) {
    const surface = gridGeometry(54, 130, (radius, step) => {
      const angle = Math.PI * (step - .5);
      const r = radius * outline(angle);
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const edgeFade = Math.min(1, (1 - radius) * 7);
      const grain = (random() - .5) * edgeFade;
      const y = isTop
        ? surfaceHeight(radius, x, z) + grain * .037
        : -.19 + radius ** 4 * .04 + grain * .018;
      const color = pastryColor(x, z, grain + (isTop ? 0 : .22), palette);
      return { position: [x, y, z], color };
    });
    addMesh(group, surface, dough, isTop ? 'Casca superior' : 'Base assada');
  }

  const edge = gridGeometry(38, 130, (height, step) => {
    const angle = Math.PI * (step - .5);
    const r = outline(angle) + Math.sin(height * Math.PI) * (.067 + (random() - .5) * .039);
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    const y = THREE.MathUtils.lerp(-.15, surfaceHeight(1, Math.cos(angle) * outline(angle), Math.sin(angle) * outline(angle)), height);
    const color = pastryColor(x + y, z, (random() - .5) * .8 + .14, palette);
    return { position: [x, y, z], color };
  });
  addMesh(group, edge, dough, 'Lateral dourada');

  const face = gridGeometry(36, 100, (height, step) => {
    const front = outline(Math.PI / 2);
    const back = outline(-Math.PI / 2);
    const z = THREE.MathUtils.lerp(-back, front, step);
    const radius = z < 0 ? -z / back : z / front;
    const y = THREE.MathUtils.lerp(-.19 + radius ** 4 * .04, surfaceHeight(radius, 0, z), height);
    const grain = random() - .5;
    const x = Math.sin(height * Math.PI) * Math.sin(step * Math.PI) * (.022 + grain * .065);
    const color = pastryColor(y * 1.7, z, grain * 1.4 - .09, palette);
    return { position: [x, y, z], color };
  });
  addMesh(group, face, dough, 'Miolo partido');

  const ganacheMaterial = new THREE.MeshStandardMaterial({ color: palette.ganache, roughness: .25 });
  const ganache = new THREE.SphereGeometry(1, 44, 28);
  const vertices = ganache.getAttribute('position');
  for (let i = 0; i < vertices.count; i += 1) {
    const x = vertices.getX(i);
    const y = vertices.getY(i);
    const z = vertices.getZ(i);
    const swell = 1 + .13 * Math.sin(z * 12 + y * 4) + .09 * Math.cos(y * 9 - z * 8);
    vertices.setXYZ(i, x * swell, y * swell * (z > 0 ? 1 : .85), z);
  }
  ganache.computeVertexNormals();
  const filling = addMesh(group, ganache, ganacheMaterial, 'Recheio');
  filling.scale.set(.071, .134, .73);
  filling.position.set(.004, .067, 0);
  filling.visible = false;

  const chipGeometry = new THREE.IcosahedronGeometry(1, 2);
  const chocolate = palette.chips.map((color) => new THREE.MeshStandardMaterial({ color, roughness: .48 }));
  for (let i = 0; i < 48; i += 1) {
    const angle = Math.PI * (random() - .5);
    const radius = .16 + .8 * Math.sqrt(random());
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const radiusScale = .027 + .065 * random();
    const chip = addMesh(group, chipGeometry, chocolate[i % chocolate.length], 'Gota de chocolate');
    chip.position.set(x, surfaceHeight(radius, x, z) - .020, z);
    chip.scale.set(radiusScale * 1.5, radiusScale * .62, radiusScale);
    chip.rotation.set(random(), random() * Math.PI, random());
  }

  const pebble = new THREE.IcosahedronGeometry(1, 0);
  const coarseCrumb = new THREE.MeshStandardMaterial({ color: palette.crust.clone().lerp(palette.crumb, .78), roughness: 1 });
  for (let i = 0; i < 78; i += 1) {
    const angle = Math.PI * (random() - .5);
    const radius = .12 + .85 * Math.sqrt(random());
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const size = .007 + random() * .029;
    const crumb = addMesh(group, pebble, coarseCrumb, 'Migalha');
    crumb.position.set(x, surfaceHeight(radius, x, z) - .009, z);
    crumb.scale.set(size * 1.5, size * .55, size);
    crumb.rotation.y = random() * 6;
  }

  return { group, filling };
}

export function makeCookie(product) {
  const palette = {
    crumb: new THREE.Color(product.crumb),
    crust: new THREE.Color(product.crust),
    ganache: new THREE.Color(product.ganache),
    chips: product.chips.map((color) => new THREE.Color(color)),
  };
  const group = new THREE.Group();
  group.name = product.slug;
  const right = makeHalf(palette, 1331);
  const left = makeHalf(palette, 3107);
  left.group.scale.x = -1;
  left.group.name = 'Metade esquerda';
  right.group.name = 'Metade direita';
  group.add(left.group, right.group);

  const debris = new THREE.Group();
  debris.name = 'Migalhas da abertura';
  const random = randomGenerator(4925);
  const debrisGeometry = new THREE.IcosahedronGeometry(.025, 0);
  const debrisMaterial = new THREE.MeshStandardMaterial({ color: palette.crumb, roughness: 1 });
  for (let i = 0; i < 17; i += 1) {
    const piece = addMesh(debris, debrisGeometry, debrisMaterial, `Migalha ${i + 1}`);
    piece.userData = { spread: (random() - .5) * 1.32, rise: .13 + random() * .4, depth: (random() - .5) * 2 };
    piece.scale.setScalar(.45 + random());
  }
  group.add(debris);

  return { group, left, right, debris };
}

export function poseCookie(cookie, amount) {
  const { left, right, debris } = cookie;
  left.group.position.set(-.48 * amount, .09 * amount, -.045 * amount);
  right.group.position.set(.48 * amount, .02 * amount, .06 * amount);
  left.group.rotation.set(.03 * amount, -.84 * amount, .22 * amount);
  right.group.rotation.set(-.08 * amount, .84 * amount, -.17 * amount);
  left.filling.visible = amount > .045;
  right.filling.visible = amount > .045;
  debris.visible = amount > .12;
  for (const piece of debris.children) {
    const { spread, rise, depth } = piece.userData;
    piece.position.set(spread * amount, rise * Math.sin(amount * Math.PI) - .15 * amount, depth * amount);
    piece.rotation.set(depth * amount * 5, spread * amount * 4, amount * 3);
  }
}
