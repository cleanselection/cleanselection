<!-- SPDX-FileCopyrightText: 2026 kotoverse -->
<!-- SPDX-License-Identifier: MIT -->

# Changelog

This project follows [Semantic Versioning](https://semver.org/). Dates use ISO 8601.

## [1.1.2] - 2026-12-01

- Added WordPress block-comment author metadata to comment quotes.
- Updated the WordPress compatibility metadata through WordPress 7.2.

## [1.1.1] - 2026-09-07

- Indexed text fragments by vertical position to reduce brush hit-testing work on long pages.
- Reused the grapheme segmenter across text nodes while preserving Unicode and fallback behavior.
- Added regression coverage for detection equivalence, geometry rebuilding, and segmentation.
- Preserved all existing options, public functions, selection rules, and animation timing.

## [1.1.0] - 2026-07-17

- Preserved multiselections across responsive reflow through semantic text-run restoration.
- Added visual-viewport-aware popup and touch-control positioning and hardened overlay sizing against theme CSS.
- Expanded source documentation, WordPress appearance controls, and minified operational plugin assets.
- Allowed finer WordPress brush tuning with 0.01 increments and a 0.001 Fog fade-speed minimum.
- Added complete WordPress.org compatibility metadata through WordPress 7.0.

## [1.0.0] - 2026-07-13

- First public release of the browser library.
- Added complete public, configuration, and internal-function documentation.
- Added readable and minified browser distributions with a dependency-free build process.
- Added the Clean Selection WordPress plugin.

[1.0.0]: https://github.com/cleanselection/cleanselection/releases/tag/v1.0.0
[1.1.0]: https://github.com/cleanselection/cleanselection/releases/tag/v1.1.0

[1.1.1]: https://github.com/cleanselection/cleanselection/releases/tag/v1.1.1
[1.1.2]: https://github.com/cleanselection/cleanselection/releases/tag/v1.1.2
