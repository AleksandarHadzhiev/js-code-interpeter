export function buildHeader(id) {
    const div = document.createElement('div')
    div.setAttribute('id', `item-header-${id}`)
    div.classList.add('item-header')
    return div
}

export function buildHeadersMenu(id) {
    const div = document.createElement('div')
    div.setAttribute('id', `items-menu-${id}`)
    div.classList.add('items-menu')
    const header = buildHeader(id)
    div.appendChild(header)
    return div
}