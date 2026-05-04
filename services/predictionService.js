const { spawn } = require("child_process");
const path = require("path");

function predict(inputData) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(__dirname, "../m1/predict.py");

    const proc = spawn("python", [scriptPath],{shell: true});


    let result = "";
    let errData = "";

    proc.stdin.write(JSON.stringify(inputData));
    proc.stdin.end();

    proc.stdout.on("data", (data) => {
        console.log("PYTHON OUTPUT:", data.toString());
      result += data.toString();
    });

    proc.stderr.on("data", (data) => {
      errData += data.toString();
       console.log("PYTHON ERROR:", data.toString());
    });

    proc.on("close", () => {
      if (errData) return reject(new Error(errData));

      try {
        resolve(JSON.parse(result));
      } catch (e) {
        reject(new Error("Invalid JSON: " + result));
      }
    });

    proc.on("error", (e) => reject(e));
  });
}

module.exports = { predict };