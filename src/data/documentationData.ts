export type DocBlock =
  | { type: 'paragraph'; text: string; leadBold?: string }
  | { type: 'subheading'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'ordered'; items: string[] }
  | { type: 'callout'; text: string; leadBold?: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'code'; code: string };

export interface DocSection {
  id: string;
  number: number;
  title: string;
  blocks: DocBlock[];
}

export const DOC_COVER = {
  title: 'ATOM ENGINE',
  subtitle: 'Complete Project Documentation',
  lead: 'A practical guide to the application, scientific modules, data, AI command workflow, server API, setup and known limitations.',
  note: 'This engine was built with the help of AI, but the concept was created by Scorpion.',
};

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'doc-section-1',
    number: 1,
    title: 'Executive overview',
    blocks: [
      {
        type: 'paragraph',
        text: 'Atom Engine is a browser-based scientific workspace for exploring atomic, nuclear, molecular and subatomic systems. The user selects a system, supplies conditions or composition, runs calculations or an AI-assisted command, and reviews numerical output, visual models, graphs and recorded evidence.',
      },
      {
        type: 'paragraph',
        text: 'The archive contains a React/Vite frontend, an Express server, TypeScript scientific modules, Web Workers for physics work, AI provider adapters, a command-planning and execution layer, SciData acquisition services, and Record Data Storage (RDS).',
      },
      {
        type: 'table',
        headers: ['Area', 'What is present in the archive'],
        rows: [
          [
            'User interface',
            'Home, Engine workspace, 3D viewport, environment controls, Periodic Table, History, Guide, SciData and Ultra Mode components.',
          ],
          [
            'Scientific engine',
            'Atomic/quantum, nuclear, molecular, subatomic, reaction and discovery modules.',
          ],
          [
            'AI integration',
            'Provider manager and adapters for Gemini, OpenAI, Anthropic and compatible HTTP endpoints; command plan/execute routes.',
          ],
          [
            'Data',
            'Element properties, isotopes, ionization energies, ionic radii, decay modes, particle references, constants and nuclide datasets.',
          ],
          [
            'Operations',
            'Performance manager, worker pool, lifecycle controls, RDS logging and SciData synchronization APIs.',
          ],
        ],
      },
      {
        type: 'callout',
        text: 'The existing in-project guide is the source for user-facing steps and limitations. This document expands that guide into a structured technical and operational reference without treating unimplemented ideas as completed features.',
      },
    ],
  },
  {
    id: 'doc-section-2',
    number: 2,
    title: 'Product scope and result integrity',
    blocks: [
      { type: 'subheading', text: 'What the application is for' },
      {
        type: 'bullets',
        items: [
          'Explore atomic orbitals and selected atomic electronic-structure calculations.',
          'Evaluate nuclear properties such as binding energy, separation energies, decay Q-values and half-life where data or models support them.',
          'Work with a supplied set of molecular examples, geometry optimization and molecular-dynamics steps.',
          'Construct selected hadrons from quarks and compare supported particles against PDG reference data.',
          'Screen and rank candidate nuclei, while retaining the distinction between candidates and confirmed discoveries.',
          'Use an AI panel to turn supported natural-language requests into reviewable tool plans and execution steps.',
        ],
      },
      { type: 'subheading', text: 'Evidence labels' },
      {
        type: 'table',
        headers: ['Label', 'Meaning in the product guide'],
        rows: [
          ['Experimental', 'A value measured in a laboratory.'],
          [
            'Published Prediction',
            'A value estimated by a published model but not confirmed.',
          ],
          ['Engine Calculated', 'A value calculated by Atom Engine.'],
          [
            'Approximation',
            'A simplified calculation intended to provide an estimate.',
          ],
          ['Heuristic', 'A value or ranking produced using an estimation rule.'],
          ['Illustrative', 'An explanatory example, not a measured result.'],
        ],
      },
      {
        type: 'callout',
        text: "Do not describe a calculated or predicted candidate as an experimentally confirmed discovery. The application's labels exist to help users understand the evidence behind displayed values.",
      },
    ],
  },
  {
    id: 'doc-section-3',
    number: 3,
    title: 'Main application areas',
    blocks: [
      {
        type: 'table',
        headers: ['Area', 'Purpose and documented capabilities'],
        rows: [
          [
            'Home',
            'Previews hydrogen 1s, 2s, 2p and 3d orbital states; entry point to the Engine.',
          ],
          [
            'Atomic',
            'Exact and numerical one-electron solutions; SCF workflow for neutral atoms with Z=1–118. Guide names KS-LDA and Slater Xα methods.',
          ],
          [
            'Nuclear',
            'Binding energy, half-life, separation energy, decay Q-values and selected reaction-rate information.',
          ],
          [
            'Molecular',
            '10 documented molecule presets; forces, geometry optimization, molecular dynamics and Hückel orbital views.',
          ],
          [
            'Subatomic',
            'Build selected particles from quarks; inspect charge and strangeness; compare supported states with PDG reference masses.',
          ],
          [
            'Discovery',
            'Candidate nucleus screening strategies include Island of Stability, isotopes of a selected element and N=126.',
          ],
          [
            'Conditions',
            'Temperature and pressure controls with presets such as 300 K / 1 atm, 1,000 K, 10■ K and 120 GPa.',
          ],
          [
            '3D View and Graphs',
            'Rotate, zoom, pan, cutaway and density-sample controls; nuclide, binding-energy, decay and AI-generated plots.',
          ],
          [
            'Periodic Table',
            'Browse 118 elements and a Z≥119 frontier/tracking area; review change history.',
          ],
          [
            'History',
            'Search, filter, sort, inspect and bookmark saved records.',
          ],
          [
            'RDS',
            'Review run input, process, output and validation checks; export and import RDS JSON.',
          ],
          [
            'SciData',
            'Inspect dataset coverage, per-element details, provenance and sync/audit status.',
          ],
          [
            'AI Panel',
            'Select provider/model, plan a command, approve and execute, or use Run now; download output as CSV or JSON.',
          ],
        ],
      },
    ],
  },
  {
    id: 'doc-section-4',
    number: 4,
    title: 'Scientific engine modules',
    blocks: [
      { type: 'subheading', text: 'Atomic and quantum' },
      {
        type: 'paragraph',
        text: 'The source tree contains a dedicated quantum module with constants, hydrogen solutions, radial solver, sampling, self-consistent-field (SCF) solver, types and verification. The included guide documents exact and numerical one-electron solutions, and SCF for neutral atoms from atomic number 1 through 118. It also states that the current solver scope is neutral atoms and one-electron ions; users may see "Not Calculated" for unsupported charge states.',
      },
      { type: 'subheading', text: 'Nuclear physics' },
      {
        type: 'paragraph',
        text: 'The nuclear code includes a physics kernel and a detailed nuclear-physics module. The visible implementation includes a Weizsäcker total-binding-energy calculation path, resolution of total binding energy, detailed nuclide evaluation and candidate evaluation. The guide describes binding energy, half-life, neutron/proton separation energies, decay Q-values and selected reaction-rate data.',
      },
      { type: 'subheading', text: 'Molecular calculations' },
      {
        type: 'paragraph',
        text: 'The molecular folder contains electronic-structure, force-field, library, light-molecule builder, reaction stoichiometry and shared types. The project guide documents a library of 10 molecules, geometry optimization, molecular dynamics and Hückel orbital display. It does not establish a general-purpose quantum-chemistry package for arbitrary molecular systems.',
      },
      { type: 'subheading', text: 'Subatomic and particle composition' },
      {
        type: 'paragraph',
        text: 'The subatomic module defines quark specifications and hadron-composition analysis. The guide lists presets p, n, π■, K■, Λ■ and Δ■■, and permits construction with up to six quarks. Charge, strangeness and Singlet/Invalid status are displayed; a measured mass is shown when the composition matches a PDG data entry.',
      },
      { type: 'subheading', text: 'Discovery intelligence' },
      {
        type: 'paragraph',
        text: 'Discovery intelligence defines campaign strategies, candidate seeds, ranking criteria, candidate records and a report pipeline. The guide describes ranking candidate nuclei and tracking frontier candidates at Z≥119. Such entries remain candidates or predictions unless supported by experimental evidence.',
      },
      { type: 'subheading', text: 'Reaction and calculation tools' },
      {
        type: 'paragraph',
        text: 'The engine includes reaction matching, reaction rates, molecular reaction stoichiometry, tool capability registration, parameter validation, execution and result validation. The RDS sample records include an example of balancing Fe + O■ → Fe■O■ using exact rational stoichiometry and conservation checks. That example is a recorded computational result, not proof that every reaction class is supported.',
      },
    ],
  },
  {
    id: 'doc-section-5',
    number: 5,
    title: 'Scientific data inventory',
    blocks: [
      {
        type: 'paragraph',
        text: 'The archive includes local scientific data assets under public/assets/aistudio and runtime JSON data under public/data. The table below reports row counts read from the CSV files in the uploaded ZIP; counts are file rows excluding the header.',
      },
      {
        type: 'table',
        headers: ['Dataset file', 'Rows', 'What its columns indicate'],
        rows: [
          [
            'element_properties...csv',
            '118',
            'Element identity, electron configuration, radii and selected properties.',
          ],
          [
            'standard_atomic_weights...csv',
            '118',
            'CIAAW 2024 standard atomic-weight values and ranges.',
          ],
          [
            'fundamental_constants_CODATA_2022...csv',
            '41',
            'Physical constants, uncertainties, units and source URLs.',
          ],
          [
            'ionic_radii...csv',
            '507',
            'Ionic radius records by element, charge and coordination.',
          ],
          [
            'ionization_energies...csv',
            '5,847',
            'Ionization energies and state/configuration metadata.',
          ],
          [
            'isotopes...csv',
            '3,557',
            'Isotopic masses, neutron numbers, abundance and half-life fields.',
          ],
          [
            'isotope_decay_modes...csv',
            '5,783',
            'Decay-mode records and intensity/status fields.',
          ],
          [
            'particles_PDG...csv',
            '670',
            'Particle identifiers, masses, widths, lifetimes and quantum numbers.',
          ],
          [
            'particle_masses_CODATA_2022...csv',
            '6',
            'Selected particle rest-mass reference values.',
          ],
          [
            'phase_transitions...csv',
            '107',
            'Melting, boiling, critical and triple-point fields.',
          ],
          [
            'source_keys...csv',
            '146',
            'Table/column/unit to citation-key mapping.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'The ZIP also contains knownNuclides.json, predictedWS4.json and reactionRates.json. The user guide identifies NIST, PubChem and IAEA as SciData reference sources. The actual data coverage and provenance should be checked in the SciData audit/report screens before making claims about completeness.',
      },
      {
        type: 'callout',
        text: 'A pack manifest and data_sources_and_status CSV are also included. These are useful for checking which data packs are included, their status and the source/coverage notes.',
      },
    ],
  },
  {
    id: 'doc-section-6',
    number: 6,
    title: 'SciData: acquisition and maintenance',
    blocks: [
      {
        type: 'paragraph',
        text: 'The server exposes SciData endpoints for status, report, requirements, element details, bundle retrieval, synchronization and pruning optional data. The frontend includes overview, elements, datasets and audit tabs.',
      },
      {
        type: 'bullets',
        items: [
          'Enrich All 118: requests enrichment across all 118 elements.',
          'Enrich: requests enrichment for one selected element.',
          'Bulk Sync: requests a selected data update rather than all available data.',
          'Pause / Resume: controls an active synchronization job.',
          'Prune Optional: removes optional data; the built-in guide says essential verified data is retained.',
        ],
      },
      {
        type: 'paragraph',
        text: "An internet connection is required for updates. The in-project guide states a 300 MB SciData data limit. Treat that as the application's documented limit, not as a guarantee that every source dataset is already downloaded.",
      },
      { type: 'subheading', text: 'Data provenance' },
      {
        type: 'paragraph',
        text: 'When reviewing a value, check its source URL, source key, unit, uncertainty and data-status label where available. A dataset being present in the ZIP does not by itself prove that every value has been independently revalidated or that every external source is currently reachable.',
      },
    ],
  },
  {
    id: 'doc-section-7',
    number: 7,
    title: 'AI providers and command execution',
    blocks: [
      {
        type: 'paragraph',
        text: 'The server-side AI layer contains a provider manager and adapters for Gemini, OpenAI, Anthropic and compatible HTTP APIs. Provider routes allow the client to inspect providers, select a provider, configure it, test it and invoke it. The environment example lists GEMINI_API_KEY as the primary key and optional keys/base URLs for the other providers.',
      },
      { type: 'subheading', text: 'Documented user workflow' },
      {
        type: 'bullets',
        items: [
          'Enable Ultra mode from the top bar and review the warning dialog.',
          'Choose a provider and model in the AI Panel. If no key is configured, the interface can show Local Fallback.',
          'Enter a request using clear scientific terms. The guide recommends keeping core scientific terms in English.',
          'Choose Plan and inspect the proposed steps.',
          'Choose Approve & execute to run the reviewed plan, or Run now for direct execution.',
          'Review the AI Result and any Analysis Plot; export output as CSV or JSON when available.',
        ],
      },
      { type: 'subheading', text: 'Command API' },
      {
        type: 'table',
        headers: ['Method and path', 'Purpose indicated by route'],
        rows: [
          ['POST /api/command/plan', 'Create a plan for a command.'],
          ['POST /api/command/execute', 'Execute a submitted plan/request.'],
          ['POST /api/command/cancel', 'Cancel a run.'],
          ['GET /api/command/runs', 'List command runs.'],
          ['GET /api/command/runs/:runId', 'Retrieve one run.'],
        ],
      },
      {
        type: 'paragraph',
        text: 'The AI is an interface and orchestration layer around registered engine tools. It should not be presented as an unrestricted autonomous scientist. Scientific output still depends on the implemented tools, supplied data, validation checks and evidence category.',
      },
      {
        type: 'callout',
        text: 'The guide states that the AI Panel refuses weapon-related requests.',
      },
    ],
  },
  {
    id: 'doc-section-8',
    number: 8,
    title: 'Record Data Storage (RDS)',
    blocks: [
      {
        type: 'paragraph',
        text: 'RDS records the lifecycle of engine and AI activity. The server provides routes for statistics, record listing, individual record retrieval, streaming, record creation, export and import. The frontend provides an RDS panel and record viewer under History.',
      },
      {
        type: 'table',
        headers: ['Record information', 'Purpose'],
        rows: [
          ['Input', 'The command, parameters or selected system.'],
          ['Process', 'The execution step or method description.'],
          ['Output', 'The returned result or summary.'],
          ['Formulas', 'Formula or solver descriptions, when recorded.'],
          ['Validation checks', 'Checks and their outcomes.'],
          [
            'Verification level/source',
            'Indicates whether the result is experimental, estimated, calculated, validated or otherwise classified.',
          ],
          [
            'Status and timing',
            'Tracks pending/running/completed/failed/verified status and timestamps/duration.',
          ],
        ],
      },
      { type: 'subheading', text: 'Archive observation' },
      {
        type: 'paragraph',
        text: 'The supplied RDS manifest reports 34 total records, while the records.ndjson file contains 36 non-empty lines. The manifest status/category totals therefore do not match the raw line count in this archive. Rebuild or reconcile the manifest before using its totals as authoritative.',
      },
      {
        type: 'paragraph',
        text: 'The manifest also reports 2 failed records and 3 verified records. These are archive snapshot counts, not a statement about current runtime health.',
      },
    ],
  },
  {
    id: 'doc-section-9',
    number: 9,
    title: 'User data, history and exports',
    blocks: [
      {
        type: 'paragraph',
        text: 'The included guide states that History and saved particles are stored in the current browser. Clearing browser site data deletes those local records, so users should export them periodically. RDS logs and SciData are stored in the project data folder.',
      },
      {
        type: 'table',
        headers: ['Action', 'Documented behavior'],
        rows: [
          ['Save Calc / Log Exp', 'Save a calculation or log an experiment from the System tab.'],
          ['History search/filter/sort', 'Find saved entries and narrow or order the list.'],
          ['Inspect / Save / Engine', 'Inspect a saved item in 3D, bookmark it or reopen it in the Engine.'],
          [
            'History Export (JSON)',
            'Exports History data; the guide says there is currently no matching History JSON import.',
          ],
          ['RDS Export All / Selected', 'Exports all RDS records or selected records.'],
          ['RDS Import', 'Loads an RDS JSON file into the engine.'],
          [
            'Export Nucleus XYZ',
            'Exports a visualisation-oriented nucleus file; proton/neutron positions are not measured positions.',
          ],
        ],
      },
    ],
  },
  {
    id: 'doc-section-10',
    number: 10,
    title: 'Performance and Ultra Mode',
    blocks: [
      {
        type: 'paragraph',
        text: 'The project includes a performance manager, device profile, governor, performance snapshot hook, physics workers and a worker pool. The main application sends system parameters and a performance budget to a physics Web Worker. The budget includes particle cap, render scale and physics substeps.',
      },
      {
        type: 'paragraph',
        text: 'Ultra mode is controlled from the top bar and requires confirmation. The guide says it increases particle and solver limits. If frame rate falls, the engine automatically lowers settings; if performance problems continue, it switches back to Normal mode.',
      },
      {
        type: 'paragraph',
        text: 'No benchmark result or fixed calculations-per-second figure is established by the archive documentation. Do not advertise a throughput target as measured performance unless a repeatable benchmark is run on specified hardware.',
      },
      { type: 'subheading', text: 'Lifecycle controls' },
      {
        type: 'bullets',
        items: [
          'Pause: stops 3D animation and molecular dynamics; selecting again resumes.',
          'Reset: restores camera and temporary settings; selected element, conditions and saved data remain.',
          'Restart: saves and checks data before restarting; restart is cancelled if saving fails.',
          'Reset and Restart both ask for confirmation.',
        ],
      },
    ],
  },
  {
    id: 'doc-section-11',
    number: 11,
    title: 'Interface controls and keyboard shortcuts',
    blocks: [
      {
        type: 'table',
        headers: ['Shortcut / action', 'Behavior'],
        rows: [
          [
            'Shift + .',
            'Open or close the side panel on the Engine screen; not active inside input fields/dropdowns.',
          ],
          ['Esc', 'Close an open popup/dialog.'],
          ['Enter', 'Create a plan in the AI Panel.'],
          ['Shift + Enter', 'Insert a new line in the AI Panel.'],
          ['Left / Right', 'Adjust the selected slider slightly.'],
          ['Up / Down', 'Adjust Z, N or charge fields.'],
          ['Tab / Shift + Tab', 'Move focus forward/backward between controls.'],
          ['Enter / Space', 'Activate the focused button.'],
        ],
      },
      { type: 'subheading', text: '3D navigation' },
      {
        type: 'table',
        headers: ['Action', 'Mouse', 'Phone/tablet'],
        rows: [
          ['Rotate', 'Left-button drag', 'One-finger drag'],
          ['Zoom', 'Scroll wheel', 'Pinch'],
          ['Pan', 'Right-button drag, or Shift + left drag', 'Two-finger drag'],
        ],
      },
      {
        type: 'paragraph',
        text: 'The guide describes touch navigation, although the project metadata and user interface should be evaluated separately before promising full mobile support.',
      },
    ],
  },
  {
    id: 'doc-section-12',
    number: 12,
    title: 'Installation and local operation',
    blocks: [
      {
        type: 'paragraph',
        text: 'The project guide specifies Node.js 20.19+ or 22.12+.',
      },
      { type: 'subheading', text: 'Development setup' },
      {
        type: 'code',
        code: `1. Extract Atomic-world-main.zip
2. Open a terminal in the project folder
3. npm install
4. Copy .env.example to .env if configuring AI providers
5. Add provider keys only to the server environment
6. npm run dev
7. Open http://localhost:3000`,
      },
      { type: 'subheading', text: 'Production build' },
      {
        type: 'code',
        code: `npm run build
# macOS / Linux
NODE_ENV=production npx tsx server.ts
# Windows PowerShell
$env:NODE_ENV="production"; npx tsx server.ts`,
      },
      {
        type: 'paragraph',
        text: "The guide states that npm start currently produces an error and recommends the explicit tsx server command above. Although package.json contains a start script, this documentation preserves the guide's warning; validate the startup path before deployment.",
      },
      {
        type: 'paragraph',
        text: 'Direct Engine route: http://localhost:3000/?view=engine',
      },
      { type: 'subheading', text: 'Available package scripts' },
      {
        type: 'table',
        headers: ['Script', 'Command'],
        rows: [
          ['dev', 'tsx server.ts'],
          ['build', 'vite build'],
          ['start', 'node server.ts (guide warns this currently errors)'],
          ['preview', 'vite preview'],
          ['clean', 'rm -rf dist server.js'],
          ['lint', 'tsc --noEmit'],
        ],
      },
    ],
  },
  {
    id: 'doc-section-13',
    number: 13,
    title: 'Server API reference',
    blocks: [
      {
        type: 'paragraph',
        text: 'The following routes are mounted by server.ts. Individual request/response schemas are defined in the TypeScript route files; inspect those files before integrating an external client.',
      },
      {
        type: 'table',
        headers: ['Base path', 'Routes found in source', 'Function'],
        rows: [
          ['/api/health', 'GET /', 'Health/configuration status.'],
          [
            '/api/ai',
            'GET /providers; POST /providers/select; /providers/configure; /providers/test; /invoke',
            'AI provider configuration and invocation.',
          ],
          [
            '/api/command',
            'POST /plan; /execute; /cancel; GET /runs; /runs/:runId',
            'AI command planning and run management.',
          ],
          [
            '/api/engine',
            'GET /capabilities; POST /execute',
            'Engine capability discovery and execution.',
          ],
          [
            '/api/rds',
            'GET /stats; /records; /records/:recordId; /stream; /export; POST /records and import route',
            'RDS record operations.',
          ],
          [
            '/api/scidata',
            'GET /status; /report; /requirements; /element/:z; /bundle; POST /sync; /prune',
            'SciData status, detail and synchronization.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'The server uses Express JSON parsing with a 1 MB request limit. In production it serves the built dist directory; in development it attaches Vite middleware.',
      },
    ],
  },
  {
    id: 'doc-section-14',
    number: 14,
    title: 'Project architecture and important folders',
    blocks: [
      {
        type: 'table',
        headers: ['Path', 'Responsibility'],
        rows: [
          ['src/App.tsx', 'Top-level application state, navigation and module integration.'],
          ['src/components/', 'User interface components and workspaces.'],
          ['src/components/graphs/', 'Binding energy, decay, nuclide and response graphs.'],
          ['src/components/quantum/', 'Quantum-specific visual components.'],
          ['src/components/rds/', 'RDS panel and record viewer.'],
          ['src/components/scidata/', 'SciData modal and data management interface.'],
          ['src/engine/', 'Scientific calculations, validation, reference data and discovery logic.'],
          ['src/engine/quantum/', 'Quantum solvers and verification.'],
          ['src/engine/molecular/', 'Molecular models, force field and dynamics support.'],
          ['src/engine/tools/', 'Tool registry, executor and parameter/result validation.'],
          ['src/perf/', 'Device profiling and performance governor.'],
          ['src/state/', 'Central scientific application state.'],
          ['src/workers/', 'Physics worker and worker-pool implementation.'],
          ['server/ai/', 'AI adapters, provider manager, security and command orchestration.'],
          ['server/scidata/', 'Acquisition orchestration, sources, validation and storage.'],
          ['server/rds/', 'RDS service, storage and API.'],
          ['public/data/', 'Runtime nuclide, predicted WS4 and reaction-rate JSON.'],
          ['data/rds/', 'Persisted RDS manifest and newline-delimited records.'],
        ],
      },
      {
        type: 'paragraph',
        text: 'The project uses React 19, TypeScript, Vite 8, Express 4, Three.js 0.187, Tailwind CSS 4 and the Google GenAI SDK. package.json identifies the application package as react-example, version 0.0.0; metadata.json identifies the product as Atom Engine.',
      },
    ],
  },
  {
    id: 'doc-section-15',
    number: 15,
    title: 'Security, configuration and deployment notes',
    blocks: [
      {
        type: 'bullets',
        items: [
          'Keep AI provider keys in server-side environment variables. The .env.example explicitly says optional provider keys are server-side only and must never be exposed to the client.',
          'Do not commit the real .env file or API keys. The example file is a template, not a place for production secrets.',
          'Use HTTPS and appropriate access controls when deploying beyond a private local environment.',
          'Review CORS, authentication, rate limiting, request validation, logging and file import behavior before exposing the server publicly; this documentation does not assert that all production controls are implemented.',
          'Set the correct APP_URL for the deployed host when the environment requires it.',
          'Back up data/rds and any deployment-specific SciData storage before upgrades.',
        ],
      },
      {
        type: 'callout',
        text: 'These are deployment precautions. They are not claims that the archive has already been penetration-tested or security-certified.',
      },
    ],
  },
  {
    id: 'doc-section-16',
    number: 16,
    title: 'Known limitations and items to verify',
    blocks: [
      {
        type: 'table',
        headers: ['Item', 'What the supplied project guide/archive says'],
        rows: [
          ['Settings', 'Side-panel Settings button is not available.'],
          ['Small assistant LLM', 'LLM inside the small assistant interface is not ready.'],
          ['Atomic charge coverage', 'Guide states neutral atoms and one-electron ions only.'],
          ['Nuclear reaction-rate coverage', 'Guide lists selected lighter elements: H, He, Li, C, N, O, Ne, Mg, Si and S.'],
          ['Molecular breadth', 'Guide documents 10 molecules; do not imply arbitrary molecule support.'],
          ['History import', 'History JSON export exists; guide says History JSON import is not available.'],
          ['Nucleus XYZ', 'Coordinates are for visualisation, not measured positions.'],
          ['Discovery frontier', 'Z≥119 items are candidate/tracked entries unless experimental evidence confirms them.'],
          ['npm start', 'Guide warns that npm start currently errors; use the explicit tsx server command until verified.'],
          ['RDS manifest', 'Manifest reports 34 records but NDJSON contains 36 non-empty lines; reconcile.'],
          ['Performance claims', 'No verified throughput figure is included in the guide or archive metadata.'],
        ],
      },
    ],
  },
  {
    id: 'doc-section-17',
    number: 17,
    title: 'Verification and release checklist',
    blocks: [
      {
        type: 'bullets',
        items: [
          'Install dependencies with the supported Node.js version and confirm the lockfile is respected.',
          'Run npm run lint and npm run build; record actual output and environment.',
          "Run the relevant unit tests with the project's chosen test runner; package.json does not define a test script, so confirm the intended invocation.",
          'Check each primary workflow: atomic, nuclear, molecular, subatomic, discovery, History, RDS, SciData and AI plan/execute.',
          'Test without AI keys and with each configured provider; confirm Local Fallback behavior.',
          'Confirm all AI secrets remain server-side.',
          'Check SciData source provenance, units, uncertainty and status on representative elements.',
          'Reconcile RDS manifest totals with the records file and test import/export round trips.',
          'Test Ultra Mode on lower- and higher-capability devices; record hardware, browser, FPS and workload.',
          'Verify production startup and direct Engine routing on the actual deployment target.',
          'Create a clean backup and document the release version, build identifier and data snapshot.',
        ],
      },
      {
        type: 'callout',
        text: 'No build, lint, test suite or benchmark was run as part of producing this PDF. The checklist is a recommended verification plan, not a report of passing tests.',
      },
    ],
  },
  {
    id: 'doc-section-18',
    number: 18,
    title: 'Glossary',
    blocks: [
      {
        type: 'table',
        headers: ['Term', 'Meaning'],
        rows: [
          ['Atomic number (Z)', 'Number of protons in a nucleus.'],
          ['Neutron number (N)', 'Number of neutrons in a nucleus.'],
          ['Nuclide', 'A nuclear species specified by proton and neutron counts.'],
          ['Binding energy', 'Energy associated with holding a nucleus together.'],
          ['Half-life', "Time for half of a radioactive sample's nuclei to decay."],
          ['Q-value', 'Energy change associated with a nuclear reaction or decay.'],
          ['SCF', 'Self-consistent-field method used in electronic-structure calculations.'],
          ['PDG', 'Particle Data Group reference data used for particle comparison.'],
          ['MD', 'Molecular dynamics; stepwise simulation of molecular motion.'],
          ['RDS', 'Record Data Storage; run and process logging system.'],
          ['SciData', 'Scientific data acquisition, storage and provenance area.'],
          ['Web Worker', 'Browser background thread used to move selected computation away from the UI thread.'],
          ['Ultra Mode', 'Higher resource-budget mode with warning and automatic performance reduction behavior.'],
        ],
      },
    ],
  },
  {
    id: 'doc-section-19',
    number: 19,
    title: 'Final project summary',
    blocks: [
      {
        type: 'paragraph',
        text: 'The supplied archive contains a substantial scientific application structure: interactive workspaces, multiple scientific calculation domains, reference datasets, an AI provider and command layer, performance controls, SciData acquisition and RDS logging. Its strongest documentation requirement is to keep experimental measurements, published predictions, engine calculations, approximations and illustrative output clearly separated.',
      },
      {
        type: 'paragraph',
        text: 'Before commercial handoff or public release, verify the build and test workflows, reconcile RDS counts, validate data provenance, test every advertised workflow and document the exact release configuration. This PDF is a source-based technical and user guide; it is not a certification of scientific accuracy, performance, security or production readiness.',
      },
      {
        type: 'paragraph',
        leadBold: 'Source boundary:',
        text: 'This document was prepared from the uploaded Atomic-world-main.zip archive and its included Atom Engine Guide. No prior conversation memory was used. No external research was added.',
      },
    ],
  },
];
