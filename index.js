import * as modeling from "@jscad/modeling";
import * as braceLib from "./parts/brace.scad?use";

export function main({ variables = {} } = {}) {
  const length = Number(variables.length || 26);
  const width = Number(variables.width || 8);
  const depth = Number(variables.depth || 4);

  return modeling.booleans.union(
    braceLib.brace(length, width, depth),
    modeling.transforms.translate(
      [0, 0, depth * 0.75],
      modeling.primitives.sphere({ radius: depth * 0.6, segments: 24 }),
    ),
  );
}
