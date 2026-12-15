import { SplitView } from "../classes/SplitView.js"

/**
 * 
 * @param {String} id 
 * @param {HTMLElement} menu 
 */
export function buildHeader(id, menu) {
    let div = document.getElementById(`item-header-${id}`)
    if (div) return
    div = document.createElement('div')
    setStyles(id, div)
    buildInnerElements(div)
    menu.appendChild(div)
}

function setStyles(id, div) {
    div.setAttribute('id', `item-header-${id}`)
    div.classList.add('item-header')
    div.classList.add('active-header')
}

function buildInnerElements(div) {
    const title = _buildTitle()
    div.appendChild(title)
    const closeButton = _buildCloseButton()
    div.appendChild(closeButton)
}

function _buildTitle() {
    const title = document.createElement('p')
    title.classList.add('item-title')
    title.textContent = "app.js"
    return title
}

function _buildCloseButton() {
    const closeButton = document.createElement('div')
    closeButton.classList.add('item-close')
    closeButton.textContent = 'x'
    return closeButton
}

/**
 * 
 * @param {SplitView} view 
 * @returns 
 */
export function buildHeadersMenu(view) {
    const div = document.createElement('div')
    div.setAttribute('id', `items-menu-${view.id}`)
    div.classList.add('items-menu')
    buildHeader(`${view.id}-${view.activeItem._file.name}`, div)
    return div
}