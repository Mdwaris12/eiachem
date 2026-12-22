/**
 * Geometry of the hero molecule, modelled on the Eiachem logo: a six-atom
 * ring with alternating double bonds and one outer atom on each ring atom.
 */

const RING_RADIUS = 1.35;
const OUTER_RADIUS = 2.55;

const ringAtoms = Array.from({ length: 6 }, (_, index) => {
  const angle = (index / 6) * Math.PI * 2 + Math.PI / 2;
  return {
    position: [Math.cos(angle) * RING_RADIUS, Math.sin(angle) * RING_RADIUS, 0],
    radius: 0.34,
    color: "#60c0a8",
  };
});

// Two outer atoms use the leaf green from the logo, the rest are pale aqua.
const outerAtoms = Array.from({ length: 6 }, (_, index) => {
  const angle = (index / 6) * Math.PI * 2 + Math.PI / 2;
  const depth = index % 2 === 0 ? 0.35 : -0.35;
  return {
    position: [Math.cos(angle) * OUTER_RADIUS, Math.sin(angle) * OUTER_RADIUS, depth],
    radius: 0.22,
    color: index === 1 || index === 4 ? "#84b424" : "#a8e3d4",
  };
});

export const ATOMS = [...ringAtoms, ...outerAtoms];

// [fromIndex, toIndex, isDoubleBond]
export const BONDS = [
  ...ringAtoms.map((_, index) => [index, (index + 1) % 6, index % 2 === 0]),
  ...outerAtoms.map((_, index) => [index, index + 6, false]),
];

/**
 * Where each atom starts before it flies into place: scattered on a sphere
 * around the molecule. Seeded so the pattern is the same on every visit.
 */
export const SCATTER_POSITIONS = ATOMS.map((_, index) => {
  const seed = Math.sin(index * 12.9898) * 43758.5453;
  const random = seed - Math.floor(seed);
  const theta = random * Math.PI * 2;
  const phi = Math.acos(2 * ((index * 0.618) % 1) - 1);
  const distance = 4.5 + random * 2;

  return [
    distance * Math.sin(phi) * Math.cos(theta),
    distance * Math.sin(phi) * Math.sin(theta),
    distance * Math.cos(phi) - 2,
  ];
});