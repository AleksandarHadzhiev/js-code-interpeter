const LINE_HEIGHT = 28.8 // THIS SHOULD BE CHANGED TO BE DYNAMIC VALUE, BEING PASSED BY THE SETTINGS

/**
 * 
 * @param {Number} lineId 
 * @returns {Number}
 */
export function calculateTopOffset(lineId) {
    return lineId * LINE_HEIGHT
}