import CustomContentMarker from "./custonContentMarker.js";
import { StartingPoint } from "../dtos/caretDTOs.js";
import { CaretLeftOffsetDTO } from "../dtos/caretDTOs.js";
import calculateTotalLeftOffsetOfCaretInTheLine from "../calculators/caretLeftOffsetCalculator.js";
import calculateWidthForText from "../calculators/widthOfTextCalculator.js";
import { calculateTopOffset } from "../calculators/calculateTopOffsetForLine.js";
import turnWidthToIndexForText from "../calculators/offsetToTextCalculator.js";
import { CustomSelector } from "../CustomSelector.js";

const Operation = {
  ADD: "+",
  SUBSTRACT: "-",
};

const StartingPointVisibility = {
  VISIBLE: "VISIBLE",
  EARLIER_ROW_THAN_FIRST_VISIBLE_ON_THE_SCREEN:
    "EARLIER_ROW_THAN_FIRST_VISIBLE_ON_THE_SCREEN",
  LAIER_ROW_THAN_LAST_VISIBLE_ON_THE_SCREEN:
    "LAIER_ROW_THAN_LAST_VISIBLE_ON_THE_SCREEN",
};

export default class Highlighter {
  /**
   *
   * @param {HTMLElement} contentElement
   * @param {Number} id
   * @param {CustomSelector} selector
   */
  constructor(contentElement, id, selector) {
    this.selector = selector;
    this.startingPoint = null;
    this.endingPoint = null;
    this.customMarker = new CustomContentMarker(contentElement, id);
    this.contentElement = contentElement;
    this.lineHeight = 28.8;
    this.id = id;
  }

  /**
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   * @param {Array} lines
   */
  selectWholeText(firstVisibleLine, lastVisibleLine, lines) {
    const lineOfStartingPoint = 0;
    const lineOfReleasingPoint = lines.length - 1;
    let topOffset = 0;
    let leftOffset = 0;
    let width = calculateWidthForText(
      this.contentElement,
      lines[lineOfStartingPoint],
    );
    this.startingPoint = new StartingPoint(
      this.id,
      lineOfStartingPoint,
      topOffset,
      leftOffset,
      lines[lineOfStartingPoint],
    );
    topOffset = calculateTopOffset(lineOfReleasingPoint);
    width = calculateWidthForText(
      this.contentElement,
      lines[lineOfReleasingPoint],
    );
    this.endingPoint = new StartingPoint(
      this.id,
      lineOfReleasingPoint,
      topOffset,
      leftOffset,
      lines[lineOfReleasingPoint],
    );
    this.customMarker.buildForWholeTextSelection(
      firstVisibleLine,
      lastVisibleLine,
      lines,
    );
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  display(firstVisibleLine, lastVisibleLine) {
    this.customMarker.display(firstVisibleLine, lastVisibleLine);
  }

  cleanSelectedText() {
    this.startingPoint = null;
    this.endingPoint = null;
  }

  /**
   * @param {StartingPoint} point
   */
  setStartingPoint(point) {
    this.startingPoint = point;
  }

  /**
   * @param {Number} mouseYPositionBasedOnPage
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  highlightForLeftScreenSection(
    mouseYPositionBasedOnPage,
    firstVisibleLine,
    lastVisibleLine,
  ) {
    this.endingPoint = this._buildReleasePoint(
      mouseYPositionBasedOnPage,
      firstVisibleLine,
      lastVisibleLine,
    );
    this.customMarker.updatePoints(this.startingPoint, this.endingPoint);
    this.customMarker.buildForLeftSection(firstVisibleLine, lastVisibleLine);
  }

  /**
   *
   * @param {Number} mouseYPositionBasedOnPage
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   * @param {Number} lastTextLine
   * @returns {Range}
   */
  _buildReleasePoint(
    mouseYPositionBasedOnPage,
    firstVisibleLine,
    lastVisibleLine,
    lastTextLine,
  ) {
    let endingPoint = null;
    if (lastVisibleLine > lastTextLine) {
      const lineElement = document.getElementById(`${lastTextLine}-${this.id}`);
      endingPoint = new StartingPoint(
        this.id,
        lastTextLine,
        Number(lineElement.offsetTop),
        0,
        lineElement.textContent,
      );
    } else {
      let lineElementBasedOnMouuse = this._buildLineForMousePositionOnY(
        mouseYPositionBasedOnPage,
        lastVisibleLine,
        firstVisibleLine,
      );
      const link = lineElementBasedOnMouuse.id;
      const lineId = link.substring(0, link.indexOf("-"));
      endingPoint = new StartingPoint(
        this.id,
        Number(lineId),
        Number(lineElementBasedOnMouuse.offsetTop),
        0,
        lineElementBasedOnMouuse.textContent,
      );
    }
    return endingPoint;
  }

  _buildLineForMousePositionOnY(
    mouseYPositionBasedOnPage,
    lastVisibleLine,
    firstVisibleLine,
  ) {
    const y = mouseYPositionBasedOnPage;
    let rowBasedOnMouseYPosition = Math.floor(y / this.lineHeight);
    let lineElementBasedOnMouuse = document.getElementById(
      `${rowBasedOnMouseYPosition}-${this.id}`,
    );
    while (lineElementBasedOnMouuse == null) {
      if (rowBasedOnMouseYPosition >= lastVisibleLine) {
        rowBasedOnMouseYPosition -= 1;
      } else if (rowBasedOnMouseYPosition <= firstVisibleLine) {
        rowBasedOnMouseYPosition += 1;
      } else {
        console.log("EDGE CASE");
      }
      lineElementBasedOnMouuse = document.getElementById(
        `${rowBasedOnMouseYPosition}-${this.id}`,
      );
    }
    return lineElementBasedOnMouuse;
  }

  /**
   * @param {Number} mouseYPositionBasedOnPage
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  highlightForTopScreenSection(
    mouseYPositionBasedOnPage,
    firstVisibleLine,
    lastVisibleLine,
  ) {
    this.endingPoint = this._buildReleasePoint(
      mouseYPositionBasedOnPage,
      firstVisibleLine,
      lastVisibleLine,
    );
    this.customMarker.updatePoints(this.startingPoint, this.endingPoint);
    this.customMarker.buildForTopSection(firstVisibleLine, lastVisibleLine);
  }

  /**
   * @param {Number} mouseYPositionBasedOnPage
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   * @param {Number} lastTextLine
   */
  highlightForBottomScreenSection(
    mouseYPositionBasedOnPage,
    firstVisibleLine,
    lastVisibleLine,
    lastTextLine,
  ) {
    this.endingPoint = this._buildReleasePoint(
      mouseYPositionBasedOnPage,
      firstVisibleLine,
      lastVisibleLine,
      lastTextLine,
    );
    this.customMarker.updatePoints(this.startingPoint, this.endingPoint);
    this.customMarker.buildForBottomSection(
      firstVisibleLine,
      lastVisibleLine,
      lastTextLine,
    );
  }

  /**
   * @param {Number} mouseYPositionBasedOnPage
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  highlightForRightScreenSection(
    mouseYPositionBasedOnPage,
    firstVisibleLine,
    lastVisibleLine,
  ) {
    this.endingPoint = this._buildReleasePoint(
      mouseYPositionBasedOnPage,
      firstVisibleLine,
      lastVisibleLine,
    );
    this.customMarker.updatePoints(this.startingPoint, this.endingPoint);
    this.customMarker.buildForRightSection(firstVisibleLine, lastVisibleLine);
  }

  highlightForMouseInEditorSection(
    mouseYPositionBasedOnPage,
    firstVisibleLine,
    lastVisibleLine,
    mouseXPosition,
  ) {
    this.endingPoint = this.selector.buildReleasePoint(
      mouseYPositionBasedOnPage,
      mouseXPosition,
    );
    if (this.endingPoint != null) {
      this.customMarker.updatePoints(this.startingPoint, this.endingPoint);
      this.customMarker.buildForMouseInEditorSection(
        firstVisibleLine,
        lastVisibleLine,
      );
    }
  }
}
