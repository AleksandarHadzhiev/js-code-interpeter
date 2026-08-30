import { File } from "../TextDataModels/file.js";

let globalFile = null

/**
 * 
 * @param {File} file 
 */
export function setFile(file) {
    globalFile = Object.freeze({ ...file })
}

export const getFile = () => globalFile;