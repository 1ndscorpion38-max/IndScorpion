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
  subtitle: 'Complete Technical & Product Documentation',
  lead: "A clear guide to the engine's purpose, modules, scientific workflow, architecture, API direction, testing, limitations and development roadmap.",
  basisLabel: 'Documentation basis:',
  basisText:
    'Atom Engine — Master Development Prompt V3.0 (the supplied project specification).',
  callout:
    'This document explains the intended system. It does not claim that every described module is already implemented, tested or scientifically validated.',
  footerNote: 'Prepared in plain, reader-friendly English',
};

export const DOC_INTRO = {
  heading: 'How to read this document',
  paragraphs: [
    'This guide is written for someone who wants to understand Atom Engine without needing to decode a technical planning document. It explains what each part is meant to do, how information moves through the system, and what evidence is needed before a result can be trusted.',
    'The source specification describes the intended design and development requirements. It is not a code inspection report. For that reason, features are described as planned capabilities unless their implementation has been independently checked in the actual source code.',
  ],
  calloutLead: 'Important distinction:',
  calloutText:
    'a feature being described in a specification does not prove that it exists in the current software. Likewise, a calculation running successfully does not automatically prove that its scientific result is correct.',
};

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'doc-section-1',
    number: 1,
    title: 'Product overview',
    blocks: [
      {
        type: 'paragraph',
        text: 'Atom Engine is intended to be a modular scientific software platform for exploring and evaluating possibilities in the atomic, molecular, materials, nuclear and fundamental-particle domains.',
      },
      {
        type: 'paragraph',
        text: 'The goal is not simply to show an animation or return a quick text answer. The system is intended to generate possible candidates, apply suitable scientific models, compare outputs with reference information, and explain how reliable each result is.',
      },
      { type: 'subheading', text: 'What the product aims to support' },
      {
        type: 'bullets',
        items: [
          'Explore combinations of chemical elements and possible molecular structures.',
          'Investigate compounds, alloys and other multi-element materials.',
          'Model selected atomic, molecular, nuclear and particle interactions.',
          'Search large sets of possible combinations using computational methods.',
          'Rank candidates using stated criteria such as predicted stability or feasibility, where the selected model supports those estimates.',
          'Allow an external AI system to request supported calculations through a structured API.',
          'Save calculation settings and results so that work can be reviewed or repeated.',
        ],
      },
      { type: 'subheading', text: 'What it is not' },
      {
        type: 'bullets',
        items: [
          'It is not a replacement for a real particle accelerator or laboratory experiment.',
          'It should not present a theoretical prediction as an experimentally confirmed discovery.',
          'It should not claim that every possible combination can be calculated accurately.',
          'It should not display a scientific quantity when the selected model cannot calculate it reliably.',
        ],
      },
    ],
  },
  {
    id: 'doc-section-2',
    number: 2,
    title: 'Core purpose and discovery principle',
    blocks: [
      {
        type: 'paragraph',
        text: 'The central idea is to explore a space of possibilities rather than only look up a fixed list of known answers. The engine should be able to generate candidate combinations and then decide which ones are meaningful enough to examine further.',
      },
      {
        type: 'paragraph',
        text: 'A generated candidate is only a starting point. It becomes scientifically interesting only after suitable models, reference checks and independent verification provide enough evidence.',
      },
      { type: 'subheading', text: 'A responsible discovery process' },
      {
        type: 'ordered',
        items: [
          "Generate a possible combination or interaction from the user's request or a search procedure.",
          'Check whether the input is valid and whether the requested calculation is supported.',
          'Run an appropriate fast screening step, if available.',
          'Apply a more detailed scientific model to promising candidates.',
          'Compare the output with known references and record the source of those references.',
          'Estimate uncertainty and state the assumptions and limitations.',
          'Assign a careful candidate label and save the calculation details.',
        ],
      },
      {
        type: 'callout',
        text: 'An unfamiliar result is not automatically new. A database may be incomplete, and a model may produce an incorrect prediction. The engine must communicate that difference clearly.',
      },
    ],
  },
  {
    id: 'doc-section-3',
    number: 3,
    title: 'Main scientific modules',
    blocks: [
      { type: 'subheading', text: '3.1 Mixer — atomic and molecular exploration' },
      {
        type: 'paragraph',
        text: 'Mixer is intended for exploring combinations of selected elements and investigating what may happen under specified conditions. A user may choose one or more elements, set their quantities or ratios, and provide environmental conditions.',
      },
      {
        type: 'paragraph',
        leadBold: 'Element selection:',
        text: 'the design calls for access to the periodic table, selection of supported elements, multiple-element inputs, quantities and ratios, and relevant element properties.',
      },
      {
        type: 'paragraph',
        leadBold: 'Conditions:',
        text: 'the specification lists temperature, pressure, reaction time, environment, catalysts, magnetic fields and electric fields. A control should only affect a calculation if the chosen scientific model can meaningfully use it.',
      },
      {
        type: 'paragraph',
        leadBold: 'Possible outputs:',
        text: 'predicted products, reaction information, energy changes, stability or feasibility estimates, reaction-rate estimates, physical phase, confidence and uncertainty. These are only appropriate when supported by the selected model.',
      },
      {
        type: 'paragraph',
        text: 'Mixer should not assume that combining two elements always produces a simple compound. Real outcomes depend on chemistry, conditions, structure, kinetics and the limits of the model.',
      },
      {
        type: 'subheading',
        text: '3.2 Collider — particle and nuclear interaction exploration',
      },
      {
        type: 'paragraph',
        text: 'Collider is a separate module for supported particle and nuclear interaction models. It is inspired by the scientific principles used in particle-accelerator research, but a software model is not equivalent to an actual accelerator experiment.',
      },
      {
        type: 'paragraph',
        text: 'The planned controls include particle selection, collision energy, energy and momentum inputs, collision parameters and other conditions relevant to the chosen model. The energy range must be limited to what that model actually supports.',
      },
      {
        type: 'paragraph',
        text: 'The specification also mentions hypothetical interactions, including an X-boson-to-X-boson proposal. Such cases must be marked as hypotheses. They must not be described as established particles or experimentally confirmed interactions.',
      },
      {
        type: 'paragraph',
        text: 'Where supported, results may include possible products, energy and momentum information, conservation checks, candidate classifications, uncertainty and model limitations.',
      },
      { type: 'subheading', text: '3.3 Discovery Intelligence' },
      {
        type: 'paragraph',
        text: 'Discovery Intelligence is the search and prioritisation layer. It is intended to explore many possible candidates and decide which ones deserve more detailed calculation.',
      },
      {
        type: 'paragraph',
        text: 'Possible techniques include combinatorial search, systematic screening, evolutionary algorithms, Bayesian optimisation, active learning and machine-learning-assisted ranking. These methods should be selected according to the problem; they are not interchangeable magic tools.',
      },
      { type: 'subheading', text: '3.4 Scientific Reference System' },
      {
        type: 'paragraph',
        text: 'This system compares calculated outputs with available scientific databases and reference information. It should record where reference data came from, the dataset version and retrieval date, and whether a match is exact or approximate.',
      },
      {
        type: 'paragraph',
        text: 'No match in a reference database does not prove that a candidate is new. It may simply mean that the reference collection does not contain the relevant information.',
      },
    ],
  },
  {
    id: 'doc-section-4',
    number: 4,
    title: 'How a calculation should work',
    blocks: [
      {
        type: 'paragraph',
        text: 'A typical run should follow a consistent path. This makes results easier to understand, debug and reproduce.',
      },
      {
        type: 'table',
        headers: ['Step', 'What happens'],
        rows: [
          [
            'Input',
            'The user or an AI tool supplies elements/particles, quantities, conditions and requested operation.',
          ],
          [
            'Validation',
            'The engine checks formats, ranges, required fields and whether the requested model supports the inputs.',
          ],
          [
            'Model selection',
            'The system selects a scientific model suitable for the requested domain and records its version.',
          ],
          [
            'Calculation',
            'The model performs the supported computation. Unsupported quantities are not invented.',
          ],
          [
            'Checks',
            'Applicable conservation laws, numerical checks and model-specific conditions are evaluated.',
          ],
          [
            'Reference comparison',
            'The result is compared with available scientific reference data, where possible.',
          ],
          [
            'Classification',
            'The candidate is labelled according to the evidence available.',
          ],
          [
            'Report and storage',
            'Inputs, outputs, versions, assumptions, warnings and status are saved for later review.',
          ],
        ],
      },
      { type: 'subheading', text: 'Why model selection matters' },
      {
        type: 'paragraph',
        text: 'Atomic physics, computational chemistry, materials science, nuclear physics and particle physics use different theories, data and numerical methods. One general formula cannot accurately represent every process. Atom Engine therefore needs separate scientific model systems, connected through clear interfaces.',
      },
      { type: 'subheading', text: 'Multi-level calculation' },
      {
        type: 'paragraph',
        text: 'Where appropriate, a run may use a fast screening stage, an intermediate prediction stage and a higher-accuracy verification stage. The report must state which stages actually ran. A quick screening result must not be described as a high-accuracy simulation.',
      },
    ],
  },
  {
    id: 'doc-section-5',
    number: 5,
    title: 'Discovery Intelligence',
    blocks: [
      {
        type: 'paragraph',
        text: 'Discovery Intelligence is intended to reduce a very large search space into a smaller set of promising candidates. It does this in stages instead of applying the most expensive calculation to every possibility.',
      },
      { type: 'subheading', text: 'Candidate labels' },
      {
        type: 'table',
        headers: ['Label', 'Meaning'],
        rows: [
          [
            'KNOWN',
            'The candidate is already established or documented in the references used.',
          ],
          [
            'KNOWN UNDER DIFFERENT CONDITIONS',
            'The candidate is known, but this run examines different stated conditions.',
          ],
          [
            'PREDICTED CANDIDATE',
            'A computational model has predicted it; this is not experimental confirmation.',
          ],
          ['UNVERIFIED', 'Available evidence is not enough for a reliable conclusion.'],
          [
            'NEW CANDIDATE',
            'A potentially interesting candidate that still requires further scientific verification.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'The label "new discovery" should be reserved for cases with appropriate scientific evidence beyond an unfamiliar software output.',
      },
      { type: 'subheading', text: 'Ranking' },
      {
        type: 'paragraph',
        text: 'A ranking is only meaningful when its criteria are visible. For example, candidates might be ordered by a model-based stability estimate or another defined score. The system should explain what the score means, which model produced it and what uncertainty applies.',
      },
    ],
  },
  {
    id: 'doc-section-6',
    number: 6,
    title: 'Scientific reference system',
    blocks: [
      {
        type: 'bullets',
        items: [
          'Match known substances, structures, isotopes or particles where the available reference data permits.',
          'Compare relevant properties rather than relying on names alone.',
          'Record source names, dataset versions and retrieval dates.',
          'Identify exact matches separately from approximate matches.',
          'Show when reference information is unavailable.',
          'Preserve the link between a prediction and the data and model used to produce it.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Reference data itself can contain gaps, uncertainty or licence restrictions. Data provenance and redistribution rights are therefore part of the technical design, not an afterthought.',
      },
    ],
  },
  {
    id: 'doc-section-7',
    number: 7,
    title: 'Interface and user workflow',
    blocks: [
      {
        type: 'paragraph',
        text: 'The interface is intended to make complex calculations understandable. The specification calls for a periodic table, element and particle selection, separate Mixer and Collider work areas, environmental and energy controls, candidate lists, result panels, comparisons, graphs, search, filters, run history and export options.',
      },
      { type: 'subheading', text: 'Compare with real life' },
      {
        type: 'paragraph',
        text: 'The design describes an optional comparison feature. It should only appear when the user chooses it, rather than automatically placing real-world information beside every result.',
      },
      { type: 'subheading', text: 'History and exports' },
      {
        type: 'paragraph',
        text: 'A useful history record should preserve the inputs, settings, model version, dataset version, result, warnings and status. Users should be able to reopen or rerun a previous configuration, compare runs and export suitable information to CSV or PDF.',
      },
      {
        type: 'paragraph',
        text: 'A graph or 3D view is a way to inspect information. It does not increase the scientific accuracy of the underlying calculation.',
      },
    ],
  },
  {
    id: 'doc-section-8',
    number: 8,
    title: 'Batch processing',
    blocks: [
      {
        type: 'paragraph',
        text: 'Batch processing allows the engine to examine many candidate combinations in one managed job, where available computing resources make that practical.',
      },
      {
        type: 'bullets',
        items: [
          'Create and manage batch jobs.',
          'Prioritise candidates for calculation.',
          'Show progress and meaningful job states.',
          'Allow cancellation and, where implemented, resumption.',
          'Manage CPU, memory and other resources.',
          'Store results and errors.',
          'Keep execution reproducible.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The system should report separate counts for candidates generated, screened, successfully calculated and scientifically validated. These counts describe different stages and must not be combined into one impressive-looking total.',
      },
    ],
  },
  {
    id: 'doc-section-9',
    number: 9,
    title: 'AI integration and API',
    blocks: [
      {
        type: 'paragraph',
        text: 'The API is intended to let an external AI system operate supported engine functions. The AI should translate a request into structured inputs; the engine should validate those inputs and perform only operations it actually supports.',
      },
      { type: 'subheading', text: 'Planned API capabilities' },
      {
        type: 'bullets',
        items: [
          'REST-based endpoints.',
          'Structured JSON request and response formats.',
          'Compatibility with tool or function calling.',
          'Input validation and clear error responses.',
          'Job-status reporting for longer tasks.',
          'Result retrieval and candidate search.',
          'Configuration management and access control.',
        ],
      },
      { type: 'subheading', text: 'Example request shape' },
      {
        type: 'paragraph',
        text: 'The following is an illustrative format only. It is not a confirmed live endpoint or a tested API contract:',
      },
      {
        type: 'code',
        code: '{"operation":"candidate_search", "inputs":{"elements":["H","O"]},\n"conditions":{"temperature_K":298}}',
      },
      {
        type: 'paragraph',
        text: 'A real API specification must define exact endpoint paths, required fields, accepted units, response schemas, error codes, authentication and versioning. Those details must be taken from the implemented API, not guessed.',
      },
      {
        type: 'paragraph',
        text: 'AI must not bypass validation or make an unsupported calculation look verified.',
      },
    ],
  },
  {
    id: 'doc-section-10',
    number: 10,
    title: 'Software architecture',
    blocks: [
      {
        type: 'paragraph',
        text: 'The specification calls for a modular system rather than one large program where every feature depends directly on every other feature.',
      },
      {
        type: 'table',
        headers: ['Layer', 'Responsibility'],
        rows: [
          [
            'Core platform',
            'Shared configuration, common types, logging, errors and application services.',
          ],
          [
            'Scientific model interface',
            'A consistent way to call different scientific models.',
          ],
          [
            'Atomic and molecular engine',
            'Atomic, molecular and material calculations that are actually supported.',
          ],
          ['Nuclear engine', 'Supported isotope and nuclear models.'],
          ['Particle engine', 'Supported particle data and interaction models.'],
          [
            'Discovery Intelligence',
            'Candidate generation, filtering, ranking and batch exploration.',
          ],
          [
            'Reference system',
            'Scientific reference matching and data provenance.',
          ],
          [
            'Data and storage',
            'Datasets, run records, configuration and saved results.',
          ],
          [
            'API and AI integration',
            'Structured external access and permission checks.',
          ],
          [
            'User interface',
            'Controls, results, graphs, history and visualisation.',
          ],
          [
            'Execution backend',
            'CPU/GPU execution where supported by the implementation.',
          ],
          [
            'Testing and validation',
            'Software tests and scientific benchmark comparisons.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Each module should have defined inputs, outputs and dependencies. Replaceable model adapters allow a better scientific model to be integrated later without rebuilding the entire product. Versioned configurations help make results reproducible.',
      },
    ],
  },
  {
    id: 'doc-section-11',
    number: 11,
    title: 'Data, reproducibility and history',
    blocks: [
      {
        type: 'paragraph',
        text: 'A scientific result is more useful when another person can understand how it was produced. A saved run should ideally include:',
      },
      {
        type: 'bullets',
        items: [
          'Input values and units.',
          'Selected model and model version.',
          'Dataset names and versions.',
          'Software version and relevant configuration.',
          'Output values and units.',
          'Warnings, assumptions and known limitations.',
          'Validation and test status.',
          'Time and identifier for the run, where supported.',
        ],
      },
      {
        type: 'paragraph',
        text: 'If any of these details are missing, the report should say so. The system should not fill gaps with invented information.',
      },
    ],
  },
  {
    id: 'doc-section-12',
    number: 12,
    title: 'Scientific accuracy and validation',
    blocks: [
      {
        type: 'paragraph',
        text: 'Scientific reliability is more important than a visually impressive result. Each model needs a clear description of what it can calculate, its supported range, assumptions and limitations.',
      },
      { type: 'subheading', text: 'Checks' },
      {
        type: 'bullets',
        items: [
          'Conservation of energy, where applicable.',
          'Conservation of momentum, where applicable.',
          'Conservation of electric charge, where applicable.',
          'Other relevant conservation laws.',
          'Numerical stability and model-specific validity conditions.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Not every check applies to every model. The engine should run the relevant checks and explain which ones were not applicable.',
      },
      { type: 'subheading', text: 'Three different kinds of confidence' },
      {
        type: 'table',
        headers: ['Term', 'Meaning'],
        rows: [
          [
            'Software test',
            'The code behaved as expected for a defined test.',
          ],
          [
            'Scientific validation',
            'The output was compared with suitable reference calculations, measurements or accepted results.',
          ],
          [
            'Prediction',
            'The model produced an estimate that may still need independent verification.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Passing a software test does not prove scientific correctness. A scientifically plausible output is not automatically experimentally confirmed.',
      },
    ],
  },
  {
    id: 'doc-section-13',
    number: 13,
    title: 'Security and reliability',
    blocks: [
      {
        type: 'bullets',
        items: [
          'Validate user and API inputs.',
          'Handle configuration safely.',
          'Use secure API authentication and permissions.',
          'Log errors without exposing secrets.',
          'Set resource limits to prevent uncontrolled jobs.',
          'Separate customer data where the deployment requires it.',
          'Provide backup and recovery mechanisms where needed.',
          'Manage secrets outside source code.',
          'Track dependencies and compatible versions.',
          'Include appropriate safety checks for potentially hazardous scientific applications.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The software should not provide operational instructions for producing dangerous materials. Its purpose is scientific computation and responsible analysis.',
      },
    ],
  },
  {
    id: 'doc-section-14',
    number: 14,
    title: 'Hardware and performance',
    blocks: [
      {
        type: 'paragraph',
        text: 'The architecture is intended to support suitable CPU and GPU execution backends where the chosen scientific libraries and workloads allow it. Actual hardware needs depend on the model, dataset size, number of candidates and desired accuracy.',
      },
      { type: 'subheading', text: 'What should be documented for a real release' },
      {
        type: 'bullets',
        items: [
          'Minimum supported operating system and hardware.',
          'Recommended CPU, memory and storage.',
          'GPU requirements and supported accelerator versions, if applicable.',
          'Required runtimes, libraries and other dependencies.',
          'Expected limitations for large jobs.',
          'Measured performance with the exact test environment and workload.',
        ],
      },
      {
        type: 'paragraph',
        text: 'A performance target is not a benchmark result. Throughput claims should only be published after repeatable measurements have been run and recorded.',
      },
    ],
  },
  {
    id: 'doc-section-15',
    number: 15,
    title: 'Development roadmap',
    blocks: [
      {
        type: 'table',
        headers: ['Stage', 'Main work'],
        rows: [
          [
            '1. Foundation',
            'Project structure, core data models, configuration, logging, errors and test framework.',
          ],
          [
            '2. Atomic foundation',
            'Periodic table data, element properties, atomic data structures and model interfaces.',
          ],
          [
            '3. Mixer',
            'Element combinations, environmental controls, molecular/material exploration and screening.',
          ],
          [
            '4. Discovery Intelligence',
            'Search, ranking, batch exploration, reference matching and uncertainty reporting.',
          ],
          [
            '5. Nuclear Engine',
            'Supported nuclear models, isotope exploration and conservation checks.',
          ],
          [
            '6. Particle and Collider',
            'Particle data, supported interaction models, energy/momentum handling and candidate reports.',
          ],
          [
            '7. AI and API',
            'REST API, JSON schemas, tool calling, documentation and access control.',
          ],
          [
            '8. UI and visualisation',
            'Mixer, Collider, results, graphs, useful 3D views, history and comparisons.',
          ],
          [
            '9. Commercial preparation',
            'Packaging, installation, licensing review, attribution, ownership documents and release checks.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'The stages describe a development plan. They do not certify that any stage is complete. Scientific verification and large-scale benchmarking may continue as appropriate computing resources become available.',
      },
    ],
  },
  {
    id: 'doc-section-16',
    number: 16,
    title: 'Testing and release readiness',
    blocks: [
      {
        type: 'paragraph',
        text: 'A responsible release should include software tests and scientific checks. The specification calls for unit, integration, API, scientific benchmark, data validation, numerical regression, performance and installation tests.',
      },
      { type: 'subheading', text: 'What each test record should contain' },
      {
        type: 'bullets',
        items: [
          'Test name and purpose.',
          'Environment and software version.',
          'Model and dataset version.',
          'Input parameters and expected result.',
          'Actual result and measured deviation.',
          'Pass/fail status and any relevant notes.',
        ],
      },
      { type: 'subheading', text: 'Status labels' },
      {
        type: 'table',
        headers: ['Status', 'Use it when'],
        rows: [
          ['IMPLEMENTED', 'The actual code for the feature exists.'],
          ['TESTED', 'The code was executed and passed the stated tests.'],
          ['VALIDATED', 'Scientific outputs were compared with suitable references.'],
          ['NOT YET TESTED', 'The code has not yet been executed in the relevant test.'],
          ['NOT YET VALIDATED', 'Scientific reliability has not yet been established.'],
          [
            'DEFERRED',
            'The work is intentionally postponed or depends on future resources.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Never mark a test as passed if it was not run. Never mark a model as scientifically validated without evidence.',
      },
    ],
  },
  {
    id: 'doc-section-17',
    number: 17,
    title: 'Commercial packaging and ownership',
    blocks: [
      {
        type: 'paragraph',
        text: 'The specification describes a commercial source-code product. A customer package should be prepared so another developer can install, understand, operate and maintain it.',
      },
      { type: 'subheading', text: 'Expected delivery package' },
      {
        type: 'bullets',
        items: [
          'Complete agreed source code.',
          'Module and architecture documentation.',
          'Installation and configuration instructions.',
          'API and technical documentation.',
          'Test suite and honest test report.',
          'Deployment instructions.',
          'Dependency and third-party licence information.',
          'Version information and release notes.',
        ],
      },
      { type: 'subheading', text: 'Source-code sale versus ownership transfer' },
      {
        type: 'paragraph',
        leadBold: 'Source-code sale:',
        text: 'the buyer receives the code and the rights granted by the applicable licence or contract.',
      },
      {
        type: 'paragraph',
        leadBold: 'Ownership transfer:',
        text: 'the buyer receives only the intellectual-property rights expressly included in a separate transfer agreement.',
      },
      {
        type: 'paragraph',
        text: 'Selling a copy of source code does not automatically transfer copyright. The agreement should clearly state what may be used, modified, redistributed or resold, and whether creator attribution must remain. This is a commercial and legal matter that should be reviewed under the applicable law.',
      },
      { type: 'subheading', text: 'Third-party components' },
      {
        type: 'paragraph',
        text: 'Before commercial distribution, check the licences for software dependencies, scientific libraries and datasets. Some components may not be transferable or may impose attribution, notice or redistribution conditions. Do not claim ownership of third-party code or data.',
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
        headers: ['Term', 'Plain-English meaning'],
        rows: [
          ['API', 'A defined way for another program to request services from Atom Engine.'],
          ['Candidate', 'A possible structure, combination or interaction being evaluated.'],
          [
            'Computational model',
            'A mathematical or algorithmic representation used to estimate a scientific outcome.',
          ],
          ['Dataset', 'An organised collection of information used by the software.'],
          [
            'Isotope',
            'A form of an element with the same number of protons but a different number of neutrons.',
          ],
          [
            'Metastable',
            'A state that can persist for some time even though a more stable state may exist.',
          ],
          [
            'Model adapter',
            'A connector that lets the main software use a particular scientific model.',
          ],
          ['Provenance', 'A record of where data or a result came from.'],
          ['Screening', 'A quicker first check used to remove unsuitable candidates.'],
          [
            'Uncertainty',
            'A description or estimate of how much a result may differ from the true value.',
          ],
          [
            'Validation',
            'Checking a result against suitable independent references or measurements.',
          ],
        ],
      },
    ],
  },
  {
    id: 'doc-section-19',
    number: 19,
    title: 'Current documentation limitations',
    blocks: [
      {
        type: 'paragraph',
        text: 'This PDF is based on the supplied "Atom Engine — Master Development Prompt V3.0" specification. It explains the intended product and its engineering requirements in accessible language.',
      },
      {
        type: 'paragraph',
        text: 'It is not based on a complete inspection of the current source-code archive. Therefore, it does not confirm exact source folders, file names, class names, implemented endpoints, current UI controls, dependency versions, build commands, test results, measured performance or feature completion.',
      },
      {
        type: 'paragraph',
        text: 'To turn this into exact code-level documentation, the current engine ZIP or repository must be inspected. The final code-level manual should then add the real project tree, module-by-module implementation details, installation steps, configuration reference, actual API schemas, examples, test evidence and known bugs.',
      },
      {
        type: 'callout',
        text: 'The most important rule throughout this document is simple: describe what the software really does, identify what is still planned, and never present an unverified scientific prediction as a confirmed result.',
      },
    ],
  },
];
