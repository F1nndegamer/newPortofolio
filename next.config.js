const isGayBuild = process.env.GAY_BUILD === '1';

module.exports = {
  assetPrefix: isGayBuild ? '/gay' : '',
};
