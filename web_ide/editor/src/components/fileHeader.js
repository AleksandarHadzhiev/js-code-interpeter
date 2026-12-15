export function buildHeader(id,) {
    const div = document.createElement('div')
    div.setAttribute('id', `item-header-${id}`)
    div.classList.add('item-header')
    const title = _buildTitle()
    div.appendChild(title)
    const closeButton = _buildCloseButton()
    div.appendChild(closeButton)
    return div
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

export function buildHeadersMenu(id) {
    const div = document.createElement('div')
    div.setAttribute('id', `items-menu-${id}`)
    div.classList.add('items-menu')
    const header = buildHeader(id)
    div.appendChild(header)
    return div
}