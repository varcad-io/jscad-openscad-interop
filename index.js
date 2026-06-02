import * as modeling from "@jscad/modeling";
import braceModel from "./.varcad/bridge/brace.stl";

export function main({ variables = {} } = {}) {
  const length = Number(variables.length || 26);
  const depth = Number(variables.depth || 4);

  return modeling.booleans.union(
    braceModel,
    modeling.transforms.translate(
      [Math.max(0, length * 0.22), 0, depth * 0.75],
      modeling.primitives.sphere({ radius: depth * 0.7, segments: 24 }),
    ),
  );
}
