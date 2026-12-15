exports.sourceNodes = require('./gatsby/source-nodes');
exports.createSchemaCustomization = require('./gatsby/create-schema-customization');
exports.onCreateNode = require('./gatsby/on-create-node');
exports.createPages = require('./gatsby/create-pages');

// goatly 0.4.0 writes no webpack.stats.json, which gatsby-plugin-netlify reads in onPostBuild
const statsFile = `${__dirname}/public/webpack.stats.json`;
exports.onPreBuild = () => {
  require('fs').mkdirSync(`${__dirname}/public`, { recursive: true });
  require('fs').writeFileSync(statsFile, '{"assetsByChunkName":{}}');
};
exports.onPostBuild = () => require('fs').rmSync(statsFile, { force: true });
