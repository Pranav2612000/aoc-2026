const input = require("./input.js");
const counts = {};
for (const i of input) {
  if (counts[i] == undefined) {
    counts[i] = 1;
  } else {
    counts[i] += 1;
  }
}

const ordered_inputs = [];
for (const [key, value] of Object.entries(counts)) {

  if (ordered_inputs.length >= 3 && ordered_inputs[2].value <= value) {
    continue;
  }

  if (ordered_inputs.length >= 3 && value <= ordered_inputs[0].value) {
    ordered_inputs[2] = { key: ordered_inputs[1].key, value: ordered_inputs[1].value };
    ordered_inputs[1] = { key: ordered_inputs[0].key, value: ordered_inputs[0].value };
    ordered_inputs[0] = { key, value };
    continue;
  }

  if (ordered_inputs.length >= 3 && value <= ordered_inputs[1].value) {
    ordered_inputs[2] = { key: ordered_inputs[1].key, value: ordered_inputs[1].value };
    ordered_inputs[1] = { key, value };
    continue;
  }

  if (ordered_inputs.length >= 3 && value <= ordered_inputs[2].value) {
    ordered_inputs[2] = { key, value };
    continue;
  }

  if (ordered_inputs.length == 0) {
    ordered_inputs.push({ key, value });
    continue;
  }

  if (ordered_inputs.length == 1 && ordered_inputs[0].value <= value) {
    ordered_inputs.push({ key, value });
    continue;
  }
  if (ordered_inputs.length == 1 && ordered_inputs[0].value > value) {
    ordered_inputs.push({ key: ordered_inputs[0].key, value: ordered_inputs[0].value });
    ordered_inputs[0] = { key, value };
    continue;
  }

  if (ordered_inputs.length == 2 && value < ordered_inputs[0].value) {
    ordered_inputs.push({ key: ordered_inputs[1].key, value: ordered_inputs[1].value });
    ordered_inputs[1] = { key: ordered_inputs[0].key, value: ordered_inputs[0].value };
    ordered_inputs[0] = { key, value };
    continue;
  }
  if (ordered_inputs.length == 2 && value < ordered_inputs[1].value) {
    ordered_inputs.push({ key: ordered_inputs[1].key, value: ordered_inputs[1].value });
    ordered_inputs[1] = { key, value };
    continue;
  }
  if (ordered_inputs.length == 2 && value >= ordered_inputs[1].value) {
    ordered_inputs.push({ key, value });
    continue;
  }
}
console.log(ordered_inputs[0].key * ordered_inputs[1].key * ordered_inputs[2].key);
