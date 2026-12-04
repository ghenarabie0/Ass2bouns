// //Q1
// function getCurrentPaths() {
//     const filePath = __filename; // Current file path
//     const dirPath = __dirname; // Current directory path
//    return { 
//    File: filePath, Dir: dirPath };
// }
// console.log(getCurrentPaths());
// ////////////////////////////////////////////////////////////////////////
// //Q2
// const path = require("path");

// function getFileName(filePath) {
//  return path.basename(filePath);
// }
// console.log(getFileName("/user/files/report.pdf"));
// //////////////////////////////////////////////////////////////////////////
//Q3
// const path  = require("path");
// function buildPath(obj) {
//     return path.format(obj);
// }
// console.log(buildPath({ dir: "/folder", name:"app", ext: ".js" }));
// console.log(path.parse("/home/app/main.js"));
//////////////////////////////////////////////////////////////////////////////
//Q4
// const path = require("path");
// function getFileExtension(filePath) {
//     return path.extname(filePath);
// }
// console.log(getFileExtension("/docs/readme.md")); 
// console.log(getFileExtension("/docs/README"));
// console.log(getFileExtension("/docs/archive.tar.gz"));
/////////////////////////////////////////////////////////////////////////////////
//Q5
// const path  = require("path");
// function parsePath(filePath) {
//       const parsed = path.parse(filePath);   //
//    return {  Name : parsed.name,  Ext: parsed.ext };
// }
//    console.log(parsePath("/home/app/main.js"));
///////////////////////////////////////////////////////////////////////////////////
// //Q6
//  const path = require("path");
// function absolute(params) {
//     return{
//         Root: path.isAbsolute(params)
//     }
// }
// console.log(absolute("/home/user/file.txt"))
// console.log(absolute("  /index.js"));          // expected: false
////////////////////////////////////////////////////////////////////////////////////
// //Q7
//   const path = require("path");
// function joinSegments(...segments) {
//   return path.join(...segments);
// }
// console.log(joinSegments("src", "components", "App.js"));
//////////////////////////////////////////////////////////////////////////////////////
//Q8
//   const path = require("path");
//   function resolvePaths(relativePath) {
//     return path.resolve(relativePath);
//   }
//   console.log(resolvePaths("./index.js"));
/////////////////////////////////////////////////////////////////////////////////////////
//Q9
// const path = require("path");
// function joinTwoPaths(path1, path2) {
//   return path.join(path1, path2);
// }
// console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
////////////////////////////////////////////////////////////////////////////////////////
//Q10
// const fs = require("fs");
// const path = require("path");

// function deleteFile(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.error("Error occurred while deleting file:", err);
//       return;
//     }
// console.log(`The ${path.basename(filePath)} is deleted.`);  });
// }
// deleteFile(path.join(__dirname, "file.txt"));
///////////////////////////////////////////////////////////////////////////////////////////
//Q11
// const fs = require("fs");
//  const path = require("path");
//  function createfolder(fPath) {try{
//     fs.mkdirSync(fPath, { recursive: true });
    
//     console.log(`The folder ${path.basename(fPath)} succeeded.`);
//  } catch (err) {
//     console.error("Error occurred while creating folder:", err);
//  }
//  }
//  createfolder(path.join(__dirname, "newfolder"));
 ///////////////////////////////////////////////////////////////////////////////////////////////
//Q12//Q13
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("start", () => {
//     console.log("Welcome event triggered!");
// });
// emitter.on("login", (username) => {
//     console.log(`User logged in :${username}`);
// });
// emitter.emit("start");
// emitter.emit("login", "Ahmed");
/////////////////////////////////////////////////////////////////////////////////////////////
//Q14
// const fs = require("fs");
// const path = require("path");
// function readFile(filePath) {
//   return fs.readFileSync(filePath, "utf8");
// }
// //console.log("File content =>", readFile("./notes.txt"));
// const filePath = path.join(__dirname, "notes.txt");
// console.log("File content =>", readFile(filePath));
///////////////////////////////////////////////////////////////////////////////////////////////
//Q15
// const fs = require("fs");

// function writeFileAsync(filePath, content) {
//     fs.writeFile(filePath, content, (err) => {
//     if (err) {
//       console.error("Error occurred while writing file:", err);
//       return;
//     }
//     console.log(`The file ${filePath} has been saved.`);
//   }
// )}
// writeFileAsync("./async.txt", "Async save");
////////////////////////////////////////////////////////////////////////////////////////////
// //Q16
// const fs = require("fs");
// function sureFileExists(path) {
//     return fs.existsSync(path);
// }
// console.log(sureFileExists("./notes.txt"));      // expected: true
// console.log(sureFileExists("./nonexistent.txt"));  // expected: false
///////////////////////////////////////////////////////////////////////////////////////////////
//Q17
// const os = require("os");
// function getOsInfo() {
//   return {
//     platform: os.platform(),
//     arch: os.arch(),
//   };
// }
// console.log(getOsInfo());
//////////////////////////////////////////////////////////////
// Q18
// const fs = require("fs");

// function readInChunks(filePath) {
//   const readStream = fs.createReadStream(filePath, { encoding: "utf8" , highWaterMark: 16 }); 

//   readStream.on("data", (chunk) => {
//     console.log("Chunk received:", chunk);
//   });

//   readStream.on("end", () => {
//     console.log("Finished reading the file.");
//   });

//   readStream.on("error", (err) => {
//     console.error("Error occurred while reading the file:", err);
//   });
// }
// readInChunks("./big.txt");
////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Q19
// const fs = require("fs");

// function copyWithStreams(src, dest) {
//   const readStream = fs.createReadStream(src);
//   const writeStream = fs.createWriteStream(dest);
//   readStream.pipe(writeStream);//////

//   writeStream.on("finish", () => {
//     console.log(`File copied from ${src} to ${dest} using streams.`);
//   });

//   readStream.on("error", (err) => {
//     console.error("Error occurred while reading the source file:", err);
//   });
// }
// copyWithStreams("./source.txt", "./dest.txt");
/////////////////////////////////////////////////////////////////////////////////////////////////////////
//Q20

const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

function compressFile(src, dest) {
  pipeline(
    fs.createReadStream(src),
    zlib.createGzip(),
    // compress step goes here,
    fs.createWriteStream(dest),
    (err) => {
        if (err) {
            console.error("Error occurred while compressing the file:", err);
        } else {
            console.log(`File compressed from ${src} to ${dest} using streams.`);
        }
    }
)
}

compressFile("./data.txt", "./data.txt.gz");