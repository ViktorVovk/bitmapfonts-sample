import { Assets, extensions, loadKTX, loadDDS } from "pixi.js";

// Initialize compressed textures support
extensions.add(loadKTX, loadDDS);

const assetsCompressionPath = "assets/compression"

export const loadFonts = async () => {
  // Load first font (automatic texture loading with PNG)
  const font1 = await Assets.load(`${assetsCompressionPath}/sample_font1.fnt`);
  
  // Load second font (will use ASTC texture from .fnt file)
  const font2 = await Assets.load(`${assetsCompressionPath}/sample_font2.fnt`);

  return {
    font1,
    font2,
  };
};
