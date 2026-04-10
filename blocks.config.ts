import { BlocksConfig } from '@build-in-blocks/dev.resources';

const blocksConfig: BlocksConfig = {
  devBuild: {
    srcCodeFolder: 'app',
    entryFileName: 'main',
    devServer: {
      port: 5800,
      // open: true,
    },
  },
};

export default blocksConfig;
