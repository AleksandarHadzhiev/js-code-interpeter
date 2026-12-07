import { File } from "../TextDataModels/file.js";

let globalFile = null

/**
 * 
 * @param {File} file 
 */
export function setFile(file) {
    globalFile = Object.freeze({ ...file })
}

/**
 * 
 * @returns {File}
 */
export const getFile = () => globalFile;

export function updateContent(newContent) {
    const newFile = new File(globalFile.name, globalFile.type, newContent)
    globalFile = Object.freeze({ ...newFile })
    return newFile.content
}