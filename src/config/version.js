import pkg from '../../package.json' with { type: 'json' }

/** The version of the npm package or standalone release. */
export const VERSION = pkg.version
