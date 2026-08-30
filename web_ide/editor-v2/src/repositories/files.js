/**
 * 
 * @param {String} fileName 
 */
export function getFileContent(fileName) {
    if (fileName == "index.js") return `console.log("Hello, World!");`
    else if (fileName == "styles.css") return 'body {color:white;}'
}