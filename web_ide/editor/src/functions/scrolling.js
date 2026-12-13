/**
 * 
 * @param {HTMLElement} workbench 
 * @param {Number} id 
 * @returns {{left: Number, panelWidth: Number}}
 */
export function getSizes(workbench, id) {
    const children = workbench.children
    const sizes = {
        left: 0,
        panelWidth: 0
    }
    for (let index = 0; index < children.length; index++) {
        const element = children[index];
        const elementId = Number(element.id.substring(element.id.indexOf('-') + 1, element.id.length))
        const children = workbench.children
        if (elementId == id) {
            index = children.length
            sizes.left = workbench.offsetLeft + element.offsetLeft
            sizes.panelWidth = element.offsetWidth
        }
    }
    return sizes
}