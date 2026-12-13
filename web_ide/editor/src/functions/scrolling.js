/**
 * 
 * @param {HTMLElement} workbench 
 * @param {Number} id 
 */
export function updateSizes(workbench, id) {
    const children = workbench.children
    const sizes = {
        left: 0,
        panelWidht: 0
    }
    for (let index = 0; index < children.length; index++) {
        const element = children[index];
        const elementId = Number(element.id.substring(element.id.indexOf('-') + 1, element.id.length))
        const children = workbench.children
        if (elementId == id) {
            index = children.length
            sizes.left = workbench.offsetLeft + element.offsetLeft
            sizes.panelWidht = element.offsetWidth
        }
    }
    return sizes
}