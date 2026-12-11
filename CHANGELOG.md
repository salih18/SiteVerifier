# Changelog

All notable changes to the **Site Verifier** Azure DevOps extension will be documented in this file.

## [0.0.34] - 2026-12-11

### Fixed
- The task no longer crashes at start with `ERR_REQUIRE_ESM` on Node 20 older than 20.19 (a regression in 0.0.33, which was never published). `css-what` is converted to CommonJS at build time, so the patched version stays

## [0.0.33] - 2026-12-10

### Security
- Upgraded `axios` to `1.22`, `azure-pipelines-task-lib` to `5.283` and `cheerio` from `1.0.0-rc.12` to `1.2.0`
- Pinned patched `css-what` and `brace-expansion` through npm `overrides`; `npm audit` reports 0 vulnerabilities

### Changed
- Built with TypeScript 6 on Node.js 24 (`ES2022` target); development tooling moved to Jest 30
- Kept the `Node20_1` handler next to `Node24` for agents that cannot run Node 24. It will be removed before Azure Pipelines drops the Node 20 runner (announced for 2027-02-01)

### Added
- Smoke test that runs the built task against a local HTTP server

## [0.0.32] - 2026-05-21

### Changed
- Added **Node24** execution handler alongside existing `Node20_1`
- Node.js 20 reached upstream EOL on 2026-04-30; Node24 is the current Azure Pipelines agent runtime (shipped since January 2026)
- Kept `Node20_1` for backward compatibility with older self-hosted agents

## [0.0.31] - 2026-04-13

### Changed
- Restored original comprehensive marketplace documentation with all examples, screenshots, and image carousel
- Includes full configuration reference, authentication setup, YAML examples, release pipeline guide, and troubleshooting

## [0.0.29] - 2026-04-13

### Security
- Upgraded `axios` from `1.13.5` to `1.15.0` to fix critical SSRF (GHSA-3p68-rc4w-qgx5) and Header Injection (GHSA-fvcv-3m26-pcqx) vulnerabilities
- Upgraded `lodash` from `4.17.21` to `4.18.1` to fix Code Injection and Prototype Pollution vulnerabilities
- Upgraded `azure-pipelines-task-lib` from `4.17.0` to `5.2.8` to fix transitive `minimatch` ReDoS vulnerabilities
- Resolved all 6 npm audit vulnerabilities (1 critical, 4 high, 1 moderate)

## [0.0.28] - 2026-02-25

### Changed
- Removed deprecated **Node16** execution handler (EOL, causes Azure DevOps warnings)
- Extension now runs exclusively on **Node20** (`Node20_1`)

## [0.0.27] - 2026-02-25

### Security
- Upgraded `axios` from `0.21.4` to `1.13.5` to fix known CVEs
- Removed deprecated `@types/axios` (axios v1 ships its own type definitions)
- Ran `npm audit fix` to resolve 8 additional transitive dependency vulnerabilities

### Fixed
- Updated `contentTypeHandler` test to be compatible with axios v1 type changes

## [0.0.26] - 2026-02-25

### Changed
- Added **Node20** (`Node20_1`) execution handler for modern Azure DevOps agents
- Removed deprecated **Node10** execution handler (EOL since September 2021)
- Kept **Node16** as fallback for older agents
- Upgraded `azure-pipelines-task-lib` from `v3` to `v4` (required for Node20 support)

### Added
- `vss-extension.json` manifest for extension packaging
- `overview.md` for marketplace listing
- `.vsixignore` to optimize extension package size

## [0.0.25] - 2024-02-26

### Changed
- Updated README with marketplace links and documentation
- Updated help markdown URL in task configuration

### Added
- Functional test suite
- Comprehensive unit tests for all utilities (`httpUtils`, `inputValidation`, `validationUtils`, `contentTypeHandler`)
- Mock for `azure-pipelines-task-lib` to enable testing without Azure infrastructure

## [0.0.1] - 2024-02-25

### Added
- Initial release of Site Verifier task for Azure DevOps
- URL verification with configurable expected HTTP status codes
- Support for HTTP methods: GET, POST, PUT, DELETE, PATCH
- Basic and header token authentication support
- Request payload support for POST/PUT/PATCH methods
- Configurable Content-Type header
- Response logging option for build/release logs
- Response output variable for use in subsequent pipeline tasks
- Expected payload validation with JSONPath (JSON), CSS selectors (HTML/XML), and substring matching (plain text)
- Configurable retry logic with max retries and delay between retries
- Environment variable support for secure credential management
- `.gitignore` configuration for TypeScript compiled output
