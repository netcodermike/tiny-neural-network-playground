# Tiny Neural Network Playground

Train a two-layer neural network on XOR and inspect its decision boundary and loss.

**Language:** TypeScript · **License:** MIT · **Data:** Local by default

## What it does

- Actual forward/backpropagation
- XOR decision boundary and a loss chart with a checkpoint after every training batch
- Deterministic initialization and weight export

## Requirements

Node.js 22+ and npm; Python 3 for the optional local HTTP server.

## Install, validate, and run

```sh
npm install --ignore-scripts
npm test
npm start
```

Open http://127.0.0.1:8080 in a modern browser. TypeScript source compiles to `dist/` when running `npm test` or `npm run build`. Train in batches to add checkpoints to the loss chart. Reset restores the deterministic starting weights and clears the checkpoints.

## Usage and examples

See [docs/usage.md](docs/usage.md) for a walkthrough and [docs/architecture.md](docs/architecture.md) for implementation details. Tests are deterministic and do not require an exchange, paid API, external model, microphone, or private data.

## Boundaries

Educational four-hidden-unit neural network, not a general-purpose pretrained model.

## Privacy

No analytics or accounts are built in. Local file tools process only the paths you supply. For model-server and weather apps, the interface and usage guide identify the destination and the data sent. Do not commit personal input files, model credentials, or generated recordings.

## Development

Run the validation commands above before submitting changes. GitHub Actions runs these checks on pushes and pull requests. See the workflow for the reproducible toolchain. A successful workflow verifies the tested paths; manual audio-device behavior is documented separately.
