import { File } from "../TextDataModels/file.js";
import { getFileContent } from "../repositories/files.js";
/**
 * 
 * @param {String} fileName 
 * @returns {File}
 */
export function openFile(fileName) {
    const type = getFileType(fileName)
    const content = getFileContent(fileName)
    return new File(fileName, type, content)
}

/**
 * @param {String} fileName
 */
export function getFileType(fileName) {
    const indexOf = fileName.indexOf(".") + 1
    const type = fileName.substring(indexOf)
    return type
}