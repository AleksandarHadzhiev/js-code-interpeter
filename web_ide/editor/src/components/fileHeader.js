export function buildHeader(id) {
    const div = document.createElement('div')
    return div
}

export function buildHeadersMenu(id) {
    const div = document.createElement('div')
    div.setAttribute('id', `items-menu-${id}`)
    div.classList.add('items-menu')
    return div
}