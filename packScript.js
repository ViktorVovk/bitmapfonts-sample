import {AssetPack} from '@assetpack/core'
import { compress } from "@assetpack/core/image";
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const compressTexturesConfig = {
  jpg: false,
  png: {
    quality: 100,
    compressionLevel: 9,
    extension: ".png",
  },
  webp: {
    quality: 80,
    alphaQuality: 90,
    effort: 6,
    extension: ".webp",
  },
  avif: {
    quality: 50,
    effort: 9,
    extension: ".avif",
  },
  etc: {
    errormetric: "rgbx",
    effort: 100,
    extension: ".etc.ktx",
  },
  bc7: {
    options: ["-z.1", "-g", "-zc8192"],
    extension: ".bc7.dds",
  },
  astc: {
    blocksize: "4x4",
    colorProfile: "cs",
    quality: "exhaustive",
    extension: ".astc.ktx",
  },
  basis: false,
};

const packAssets = () => {
  const entry = resolve(__dirname, 'assets');
  const output = resolve(__dirname, 'assets/compression');
  
  const options = {
    compress: compressTexturesConfig,
  };

  const assetPack = new AssetPack({
    entry,
    output,
    cache: false,
    pipes: [compress(options.compress)],
    logLevel: "verbose",
  });

  return assetPack.run();
}

packAssets().then(() => {
  console.log('Assets compressed successfully!');
}).catch(err => {
  console.error('Error compressing assets:', err);
});
