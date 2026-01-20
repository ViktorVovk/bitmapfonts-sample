import { Application, BitmapText, Container } from "pixi.js";
import { loadFonts } from "./resources";

function getRootCanvas(): HTMLCanvasElement {
  const rootCanvas: HTMLCanvasElement = document.getElementById(
    "root-canvas"
  ) as HTMLCanvasElement;
  if (rootCanvas) return rootCanvas;
  throw new Error("Please provide HTMLCanvasElement node!!!");
}

// Initialize app with async init for v8
const app = new Application();

await app.init({
  canvas: getRootCanvas(),
  background: 0x121233,
  autoStart: true,
});

const stage = app.stage;

// Load fonts
const { font1, font2 } = await loadFonts();

// Random sentence generator
const words = [
  "The", "quick", "brown", "fox", "jumps", "over", "lazy", "dog",
  "Lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing",
  "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore",
  "et", "dolore", "magna", "aliqua", "Ut", "enim", "ad", "minim"
];

function generateRandomSentence(): string {
  const length = Math.floor(Math.random() * 5) + 3; // 3-7 words
  const sentence: string[] = [];
  for (let i = 0; i < length; i++) {
    sentence.push(words[Math.floor(Math.random() * words.length)]);
  }
  return sentence.join(" ") + ".";
}

// Create first container with BitmapText objects
let firstContainer: Container | null = new Container();

for (let i = 0; i < 10; i++) {
  const text = new BitmapText({
    text: generateRandomSentence(),
    style: {
      fontFamily: font1.fontFamily,
      fontSize: 24,
    }
  });
  
  text.x = 50;
  text.y = 50 + i * 30; // Stack them vertically
  
  firstContainer.addChild(text);
}

stage.addChild(firstContainer);

// Button handler
const button = document.getElementById("switch-button") as HTMLButtonElement;

button.addEventListener("click", () => {
  if (firstContainer) {
    // Remove from stage
    stage.removeChild(firstContainer);
    
    // Destroy all children
    firstContainer.children.forEach((child) => {
      child.destroy();
    });
    
    // Destroy container
    firstContainer.destroy();
    firstContainer = null;
    
    // Create second container with 2-3 BitmapText objects
    const secondContainer = new Container();
    
    const texts = [
      "12734",
      "43234",
      "123451"
    ];
    
    for (let i = 0; i < 3; i++) {
      const text = new BitmapText({
        text: texts[i],
        style: {
          fontFamily: font2.fontFamily,
          fontSize: 40,
        }
      });
      
      text.x = 100;
      text.y = 100 + i * 80;
      
      secondContainer.addChild(text);
    }
    
    stage.addChild(secondContainer);
    
    // Disable button after switch
    button.disabled = true;
    button.textContent = "Switched!";
  }
});
