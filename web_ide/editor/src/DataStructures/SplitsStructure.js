import ProjectFile from "../classes/projectFile.js";
import { SplitView } from "../classes/views/SplitView.js";

export class Splits {
  constructor() {
    this.current = null;
    this.size = 0;
  }

  /**
   * @param {ProjectFile} projectFile
   * @param {String} id
   */
  open(projectFile, id) {
    this.id = id;
    let split = null;
    if (this._isNotInitialized()) split = this._init(projectFile);
    else split = this._add(projectFile);
    this.size += 1;
    return split;
  }

  closeSplit() {
    this.size -= 1;
    if (this.current.next === null && this.current.prev === null)
      this.current = null;
  }

  _isNotInitialized() {
    return !this.current;
  }

  /**
   * @param {ProjectFile} projectFile
   */
  _buildSplit(projectFile) {
    const split = new Split(this.id, () => {
      this.closeSplit();
    });
    split.view.addFileToMenu(projectFile);
    return split;
  }

  /**
   * @param {ProjectFile} projectFile
   */
  _init(projectFile) {
    this.current = this._buildSplit(projectFile);
    return this.current;
  }

  /**
   * @param {ProjectFile} projectFile
   */
  _add(projectFile) {
    const split = this._buildSplit(projectFile);
    split.prev = this.current;
    this.current.next = split;
    this.current = split;
    return split;
  }

  updateProportions() {
    let node = this.current;
    while (node) {
      node.view.updateProportions();
      node = this.current.prev;
    }
  }
}

class Split {
  /**
   *
   * @param {String} id
   * @param {Function} closeSplit
   */
  constructor(id, closeSplit) {
    this.view = new SplitView(id, () => {
      closeSplit();
    });
    this.prev = null;
    this.next = null;
    this.id = id;
  }
}
