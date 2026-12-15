import { SplitView } from "../classes/views/SplitView.js"

export class Splits {
    constructor() {
        this.head = null
        this.size = 0
    }
}

class Split {
    constructor() {
        this.view = new SplitView()
        this.prev = null
        this.next = null
    }
}