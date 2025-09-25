# Image Compressor CLI

A simple and powerful **CLI-based image compressor & resizer** built with [Node.js](https://nodejs.org/), [Sharp](https://sharp.pixelplumbing.com/), and [Prompts](https://github.com/terkelg/prompts).

This tool automatically:
- Loads all images from the `images/` folder.
- Asks for **width**, **height**, **quality**, and **format**.
- Resizes & compresses images.
- Saves the optimized images into the `output/` folder.

---

## ✨ Features
- Batch process all images in one go.  
- Supports **JPEG, PNG, and WebP**.  
- Choose between **High (90%)**, **Medium (75%)**, or **Low (50%)** quality.  
- Interactive CLI for quick use.  

---

## 📂 Folder Structure
```

project-root/
│── compressor.js   # Main script
│── images/         # Put your input images here
│── output/         # Compressed images will be saved here
│── package.json
│── README.md
│── .gitignore

````

---

## ⚡ Installation

1. Clone the repository or download the script.  
2. Install dependencies:

```bash
npm install
npm install sharp prompts
````

---

## ▶️ Usage

1. Put all your images inside the `images/` folder.
2. Run the script:

```bash
node compressor.js
```

3. Follow the prompts:

   * Enter width (or leave blank for auto).
   * Enter height (or leave blank for auto).
   * Choose quality level.
   * Choose output format.

4. Your optimized images will appear in the `output/` folder. 🎉

---

## 👨‍💻 Author

**TARIKUL ISLAM**
🌐 [https://tarikul.dev/](https://tarikul.dev/)

---

## 📜 License

MIT License. Feel free to use and modify.



