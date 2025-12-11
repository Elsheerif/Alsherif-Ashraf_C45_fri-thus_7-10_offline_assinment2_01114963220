const fs = require("fs");
const fss = require("fs/promises")
const EventEmitter = require("events");
const os = require('os');

(async () => {
//question1
function currentpath() {
    console.log(__filename);
    console.log(__dirname);

}
currentpath();
console.log("--------------------------------");
//question2
function returnFileName(filename) {
    console.log(filename.split("\\").pop().split(".")[0]);
}

returnFileName("C:\\Users\\hp\\Desktop\\nodejs\\assignment2.js");

//question3
function buildPath(dirname, filename, extension) {
    console.log(dirname + "\\" + filename + extension);
}
buildPath("C:\\Users\\hp\\Desktop\\nodejs", "assignment2", ".js");
console.log("--------------------------------");
//question4
function returnFileExtension(filename) {
    console.log(filename.split(".").pop());
}
returnFileExtension("assignment2.js");
console.log("--------------------------------");
//question5
function returnFileNameAndExtension(filename) {
    console.log("Name: " + filename.split(".")[0]);
    console.log("Extension: " + filename.split(".")[1]);
}
returnFileNameAndExtension("assignment2.js");
console.log("--------------------------------");
//question6
function CheckAbsolutePath(path) {
    console.log(path.startsWith("C:\\"));
}
CheckAbsolutePath("C:\\Users\\hp\\Desktop\\nodejs\\assignment2.js");
console.log("--------------------------------");
//question7
function JoinSegmants(path1, path2, path3) {
    console.log(path1 + "\\" + path2 + path3);
}
JoinSegmants("C:\\Users\\hp\\Desktop\\nodejs", "assignment2", ".js");
console.log("--------------------------------");
//question8
function RelativeToAbsolutePath(path) {
    console.log(__dirname + path);
}
RelativeToAbsolutePath("/assignment2.js");
console.log("--------------------------------");
//question9
function JoinTwoPaths(path1, path2) {
    console.log(path1 + path2);
}
JoinTwoPaths("C:\\Users\\hp\\Desktop\\nodejs", "\\assignment2.js");
console.log("--------------------------------");
//question10
async function DeleteFileAsync(filename) {
    try {
        await fss.unlink(filename);
        console.log("File deleted successfully:", filename);
        return true;
    } catch (err) {
        console.error("Error deleting file:", err.message);
        return false;
    }
}
await DeleteFileAsync(".\\file.js");
console.log("--------------------------------");
//question11
async function CreateFolderAsync(foldername) {
    try {
        await fss.mkdir(foldername, { recursive: true });
        console.log("Folder created successfully:", foldername);
        return true;
    } catch (err) {
        console.error(err.message);
        return false;
    }
}
await CreateFolderAsync(".\\myfolder");
console.log("--------------------------------");

//question12
const eventEmitter = new EventEmitter();
eventEmitter.on("start", () => {
    console.log("Welcome");
});
eventEmitter.emit("start");
console.log("--------------------------------");

//question13
const eventEmitterr = new EventEmitter();
eventEmitterr.on("login", (username) => {
    console.log("user logged in :" + username);
});
eventEmitterr.emit("login", "alsherif");
console.log("--------------------------------");

//question14
function ReadFilesync(filename) {
    console.log(fs.readFileSync(filename, "utf-8"));
}
ReadFilesync(".\\file1");
console.log("--------------------------------");

//question15
async function WriteFileAsync(filename, data) {
    try {
        await fss.writeFile(filename, data, "utf-8");
        console.log("File written successfully:", filename);
        return true;
    } catch (err) {
        console.error(err.message);
        return false;
    }
}
await WriteFileAsync(".\\file2", "async save");
console.log("--------------------------------");

//question16
async function checkDirectoryExists(dirname) {
    try {
        await fss.stat(dirname);
        console.log("Directory exists");
        return true;
    }
    catch(err){
        console.error(err);
        return false;
    }
}
await checkDirectoryExists("folder");
console.log("--------------------------------");

//question17
function returnOSandARCH() {
    console.log(os.platform());
    console.log(os.arch());
}
returnOSandARCH();
console.log("--------------------------------");
})();