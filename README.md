# AlgoVision

**Learn the concept. Trace the algorithm. Implement it yourself.**

AlgoVision is an interactive, dependency-free Data Structures and Algorithms learning platform built using HTML, CSS and JavaScript. It combines illustrated explanations, step-by-step visualizations, reference implementations and self-assessment.

![AlgoVision homepage in Obsidian theme](docs/screenshots/home-obsidian.webp)

**Live demo:** [algovision-self.vercel.app](https://algovision-self.vercel.app)

## Screenshots

| Light theme | Sorting laboratory |
| --- | --- |
| ![Light homepage](docs/screenshots/home-light.webp) | ![Bubble Sort trace](docs/screenshots/bubble-sort.webp) |
| **Linked List** | **Circular Queue** |
| ![Pointer updates](docs/screenshots/doubly-linked-list.webp) | ![Circular buffer](docs/screenshots/circular-queue.webp) |
| **Expression conversion** | **Learning checkpoint** |
| ![Infix to postfix](docs/screenshots/infix-visualizer.webp) | ![Quiz and completion](docs/screenshots/learning-checkpoint.webp) |
| **Five-language code selector** | **Progress dashboard** |
| ![Language selector](docs/screenshots/language-selector.webp) | ![Progress dashboard](docs/screenshots/progress-dashboard.webp) |

[View the complete screenshot gallery](docs/screenshots/README.md).

## Features

- 10 learning categories and 29 interactive topics covering arrays, sorting, searching, linked lists, stacks, queues, trees, graph search, recursion, hashing, knapsack and N-Queens.
- Illustrated explanations, step-by-step visualizations, playback controls, trace metrics and complexity notes.
- Array and linked-node stack implementations, continuous stack operations, circular buffer slots and linked reference updates.
- C, C++, Python, Java and JavaScript reference programs with synchronized language selectors, syntax coloring and copy controls.
- Global search, recently visited topics and six persistent color themes: Light, Obsidian, Midnight Blue, Deep Ocean, Graphite and Cyber Indigo.
- Five-question learning checkpoints, interview preparation, lesson completion, next-topic navigation and a category-wise progress dashboard.
- No account, backend, external API or paid dependency. Learning progress stays in the browser.

## Run locally

```bash
python -m http.server 8000
```

Open `http://localhost:8000/index.html`, or use VS Code Live Server. ES modules require HTTP serving; do not double-click the HTML file.

## Architecture

`index.html`, `category.html`, `lab.html`, `advanced.html`, `expansion.html` and `progress.html` are static entry points. Curriculum and catalog modules define navigation; algorithm and data structure modules produce deterministic snapshots; UI modules handle rendering and playback. Teaching programs are separate from simulation engines. LocalStorage handles preferences and learning history.

## Testing

```bash
npm test
```

The release candidate includes tests for algorithm traces, navigation storage, expansion render helpers and linked-stack state transitions. Complete desktop/mobile browser verification remains outstanding.

## Known limitations

- Progress counts topics rather than individual operations and is local to each browser profile and website origin.
- Exact per-instruction highlighting is not available for every advanced algorithm.
- Some linked-list animations show before/after pointer changes rather than each assignment separately.
- Some reference programs assume bounded inputs or single-character infix operands. The code display is not an interactive compiler.
- Graph labs use a grid representation; the deque shows logical order rather than physical memory.

## Deployment

AlgoVision is deployed on Vercel from the `main` branch. [Open the live website](https://algovision-self.vercel.app). See `RELEASE-CHECKLIST.md` for manual checks before the final release.

## Author

Krishna Suresh Waghmare
