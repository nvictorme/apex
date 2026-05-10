const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Watch the entire monorepo so Metro can resolve workspace packages
config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Force CJS builds for packages that ship ESM with `import.meta` (e.g. @tanstack/query-core,
// zustand). Removing 'module' from mainFields makes Metro fall back to the 'main' (CJS) entry
// instead of the ESM entry that contains import.meta, which React Native / web-Metro can't parse.
config.resolver.mainFields = ['react-native', 'browser', 'main'];

// Disable package-exports resolver for the same reason: the 'default' export condition in
// several packages points to ESM builds with import.meta.
config.resolver.unstable_enablePackageExports = false;

module.exports = withNativeWind(config, { input: './global.css' });
