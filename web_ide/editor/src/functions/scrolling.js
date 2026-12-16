/**
 * 
 * @param {HTMLElement} workbench 
 * @param {Number} id 
 * @returns {{left: Number, panelWidth: Number}}
 */
export function getSizes(workbench, id) {
    const itemsMenu = document.getElementById(`items-menu-${id}`)
    const split = itemsMenu.parentElement
    return {
        left: workbench.offsetLeft + split.offsetLeft,
        panelWidth: split.offsetWidth
    }
}