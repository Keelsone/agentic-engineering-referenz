// Architekturregeln als Tests (ADR-0002). Jede Regel nennt ihr ADR.
// Regeln nicht abschalten, um einen Build grün zu bekommen; eine Ausnahme braucht ein neues ADR.
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'nur-ueber-index',
      comment:
        'ADR-0001: Andere Domänen sind nur über ihre index.ts erreichbar, nie über modell/ oder anwendung/.',
      severity: 'error',
      from: { path: '^src/domaenen/([^/]+)/' },
      to: {
        path: '^src/domaenen/([^/]+)/.+',
        pathNot: ['^src/domaenen/$1/', '^src/domaenen/[^/]+/index\\.ts$'],
      },
    },
    {
      name: 'modell-bleibt-rein',
      comment: 'ADR-0001: modell/ hängt nicht von anwendung/ oder anderen Domänen ab.',
      severity: 'error',
      from: { path: '^src/domaenen/([^/]+)/modell/' },
      to: { path: '^src/', pathNot: '^src/domaenen/$1/modell/' },
    },
    {
      name: 'modell-ohne-bibliotheken',
      comment: 'ADR-0001: modell/ nutzt keine Pakete aus node_modules.',
      severity: 'error',
      from: { path: '^src/domaenen/[^/]+/modell/' },
      to: { dependencyTypes: ['npm', 'npm-dev', 'npm-optional', 'npm-peer', 'npm-no-pkg', 'npm-unknown'] },
    },
    {
      name: 'keine-zyklen',
      comment: 'ADR-0001: keine zyklischen Abhängigkeiten.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'nicht-aufloesbar',
      comment: 'Jeder Import muss auflösbar sein.',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
  },
};
