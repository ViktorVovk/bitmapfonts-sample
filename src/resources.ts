import { Assets, BitmapFont } from "pixi.js";

const assetsCompressionPath = "assets/compression"

export const loadFonts = async () => {
  // Load first font (automatic texture loading)
  const font1 = await Assets.load(`${assetsCompressionPath}/sample_font1.fnt`);
  
  // Try loading compressed texture with fallback to PNG
  let font2Texture;
  try {
    font2Texture = await Assets.load(`${assetsCompressionPath}/sample_font2.bc7.dds`);
  } catch (e1) {
    font2Texture = await Assets.load(`${assetsCompressionPath}/sample_font2.png`);
  }
  
  // Load font data as text
  const font2Response = await fetch(`${assetsCompressionPath}/sample_font2.fnt`);
  const font2Text = await font2Response.text();
  
  // Install font
  const font2 = BitmapFont.install(font2Text, font2Texture);

  return {
    font1,
    font2,
  };
};
