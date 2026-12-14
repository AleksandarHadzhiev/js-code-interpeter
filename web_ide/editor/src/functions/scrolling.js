/**
 * 
 * @param {HTMLElement} workbench 
 * @param {Number} id 
 * @returns {{left: Number, panelWidth: Number}}
 */
export function getSizes(workbench, id) {
    const split = document.getElementById(`split-${id}`)
    return {
        left: workbench.offsetLeft + split.offsetLeft,
        panelWidth: split.offsetWidth
    }
}