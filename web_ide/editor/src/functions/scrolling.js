/**
 * 
 * @param {HTMLElement} workbench 
 * @param {Number} id 
 * @returns {{left: Number, panelWidth: Number}}
 */
export function getSizes(workbench, id) {
    const children = workbench.children
    const element = children[id]
    return {
        left: workbench.offsetLeft + element.offsetLeft,
        panelWidth: element.offsetWidth
    }
}