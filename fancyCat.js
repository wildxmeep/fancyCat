const fs = require("fs");

const filename = process.argv[2];

if (!filename) {
  console.log("Missing file name.");
  console.log("Usage: node fancyCat.js <filename>");
} else {
  try {
    const fileContents = fs.readFileSync(filename, "utf8");

    console.log("File contents:");
    console.log("----------------");
    console.log(fileContents);
    console.log("----------------");

    let lineCount;

    if (fileContents.length === 0) {
      lineCount = 0;
    } else {
      const lines = fileContents.split("\n");

      // Do not count an extra empty line if the file ends with \n
      if (lines[lines.length - 1] === "") {
        lines.pop();
      }

      lineCount = lines.length;
    }

    console.log("Line count: " + lineCount);
  } catch (error) {
    console.log("Error: Unable to read the file.");
  }
}