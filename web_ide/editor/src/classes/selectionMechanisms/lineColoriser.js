import MarkedLineCoordinates from "./markedLineCoordinates.js";
import calculateWidthForText from "../calculators/widthOfTextCalculator.js";
import { StartingPoint } from "../dtos/caretDTOs.js";
import MarkedPoint from "./MarkedPoint.js";
import { calculateTopOffset } from "../calculators/calculateTopOffsetForLine.js";

export default class LineColoriser {
  /**
   *
   * @param {StartingPoint} startingPoint
   * @param {StartingPoint} endingPoint
   * @param {HTMLElement} contentElement
   */
  constructor(startingPoint, endingPoint, contentElement) {
    this.startingPoint = startingPoint;
    this.endingPoint = endingPoint;
    this.coordinatesToHighlight = new Map();
    this.startingMarkedPoint = null;
    this.endingMarkedPoint = null;
    this.contentElement = contentElement;
    this.editorId = 0;
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   * @param {Array} lines
   */
  coloriseLinesForWholeTextSelection(firstVisibleLine, lastVisibleLine, lines) {
    this.coordinatesToHighlight.clear();
    this._coloriseBetweenTwoLines(firstVisibleLine, lastVisibleLine);
    this.editorId = this.startingPoint.editorId
      ? this.startingPoint.editorId
      : this.endingPoint.editorId;
    const lineOfStartingPoint = 0;
    const lineOfReleasingPoint = lines.length - 1;
    let topOffset = 0;
    let leftOffset = 0;
    let width = calculateWidthForText(
      this.contentElement,
      lines[lineOfStartingPoint],
    );
    this.startingMarkedPoint = new MarkedPoint(
      leftOffset,
      topOffset,
      width,
      lineOfStartingPoint,
    );
    topOffset = calculateTopOffset(lineOfReleasingPoint);
    width = calculateWidthForText(
      this.contentElement,
      lines[lineOfReleasingPoint],
    );
    this.endingMarkedPoint = new MarkedPoint(
      leftOffset,
      topOffset,
      width,
      lineOfReleasingPoint,
    );
    return this.coordinatesToHighlight;
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  coloriseLinesforLeftBetweenFirstAndLastVisibleLine(
    firstVisibleLine,
    lastVisibleLine,
  ) {
    this.coordinatesToHighlight.clear();
    const lineOfStartingPoint = Number(this.startingPoint.lineId);
    const lineOfReleasingPoint = Number(this.endingPoint.lineId);
    this.editorId = this.startingPoint.editorId
      ? this.startingPoint.editorId
      : this.endingPoint.editorId;
    if (
      lineOfStartingPoint >= firstVisibleLine &&
      lineOfStartingPoint <= lastVisibleLine
    )
      this._coloriseLeftForStartingPointStillVisible(
        lineOfReleasingPoint,
        lineOfStartingPoint,
      );
    else if (lineOfReleasingPoint > lineOfStartingPoint)
      this._coloriseForLeftWhenMouseIsLaterThanStartingPointNotVisible(
        firstVisibleLine,
        lineOfReleasingPoint,
        lineOfStartingPoint,
      );
    else if (lineOfReleasingPoint < lineOfStartingPoint)
      this._coloriseForLeftWhenMouseIsOnEarlierLineThanStartingPointNotVisible(
        lineOfReleasingPoint,
        lastVisibleLine,
        lineOfStartingPoint,
      );
    return this.coordinatesToHighlight;
  }

  _coloriseLeftForStartingPointStillVisible(
    lineOfReleasingPoint,
    lineOfStartingPoint,
  ) {
    if (lineOfReleasingPoint == lineOfStartingPoint) {
      this._colorsieForLeftWhenMouseIsOnSameLineAsStartingPoint(
        lineOfStartingPoint,
      );
    } else if (lineOfReleasingPoint < lineOfStartingPoint) {
      this._colorsieForLeftWhenMouseIsOnearlinerLineThanStartingPoint(
        lineOfReleasingPoint,
        lineOfStartingPoint,
      );
    } else if (lineOfReleasingPoint > lineOfStartingPoint) {
      this._colorsieForLeftWhenMouseIsOnLaterLineThanStartingPoint(
        lineOfStartingPoint,
        lineOfReleasingPoint,
      );
    }
  }

  _colorsieForLeftWhenMouseIsOnSameLineAsStartingPoint(lineOfStartingPoint) {
    const coordinates =
      this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
    this.startingMarkedPoint = new MarkedPoint(
      coordinates.top,
      coordinates.left,
      0,
      lineOfStartingPoint,
    );
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  _defineCoordinatesForStartingPointWithoutLeftOffset() {
    return new MarkedLineCoordinates(
      0,
      this.startingPoint.topOffset,
      this.startingPoint.leftOffset,
    );
  }

  _defineEndingMarkedPointBasedOncoordinatesAndLineId(coordinates, lineId) {
    this.endingMarkedPoint = new MarkedPoint(
      coordinates.top,
      coordinates.left,
      coordinates.width,
      lineId,
    );
  }

  _colorsieForLeftWhenMouseIsOnearlinerLineThanStartingPoint(
    lineOfReleasingPoint,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      lineOfReleasingPoint,
      lineOfStartingPoint - 1,
    );
    const lineElement = document.getElementById(
      `${lineOfReleasingPoint}-${this.editorId}`,
    );
    let coordinates = this._calculateCoordinatesForLineAtIndex(lineElement);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
    coordinates = this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  /**
   *
   * @param {Number} firstLine
   * @param {Number} lastLine
   */
  _fullyColoriselinesBetweenTwoLines(firstLine, lastLine) {
    for (let index = firstLine; index <= lastLine; index++) {
      const lineElement = document.getElementById(`${index}-${this.editorId}`);

      if (lineElement != null) {
        const coordinates =
          this._calculateCoordinatesForLineAtIndex(lineElement);
        this.coordinatesToHighlight.set(index, coordinates);
      }
    }
  }

  /**
   *
   * @param {HTMLElement} lineElement
   */
  _calculateCoordinatesForLineAtIndex(lineElement) {
    const textContentOfLine = lineElement.textContent;
    const widthOfTextContent = calculateWidthForText(
      this.contentElement,
      textContentOfLine,
    );
    const topOffset = lineElement.offsetTop;
    const coordinates = new MarkedLineCoordinates(
      0,
      topOffset,
      widthOfTextContent,
    );
    return coordinates;
  }

  /**
   *
   * @param {MarkedLineCoordinates} coordinates
   * @param {Number} lineId
   */
  _defineStartingMarkedPointBasedOnCoordinatesAndLineId(coordinates, lineId) {
    this.startingMarkedPoint = new MarkedPoint(
      coordinates.top,
      coordinates.left,
      coordinates.width,
      lineId,
    );
  }

  _colorsieForLeftWhenMouseIsOnLaterLineThanStartingPoint(
    lineOfStartingPoint,
    lineOfReleasingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      lineOfStartingPoint + 1,
      lineOfReleasingPoint - 1,
    );
    let coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
    coordinates = new MarkedLineCoordinates(0, this.endingPoint.topOffset, 0);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
  }

  /**
   *
   * @returns {MarkedLineCoordinates} coordinates to select
   */
  _defineCoordinatesForStartingPointWithLeftOffset() {
    const topOffset = this.startingPoint.topOffset;
    const textContentOfLine = this.startingPoint.fullText;
    const widthOfTextContent = calculateWidthForText(
      this.contentElement,
      textContentOfLine,
    );
    const textToSelect = widthOfTextContent - this.startingPoint.leftOffset;
    return new MarkedLineCoordinates(
      this.startingPoint.leftOffset,
      topOffset,
      textToSelect,
    );
  }

  _coloriseForLeftWhenMouseIsLaterThanStartingPointNotVisible(
    firstVisibleLine,
    lineOfReleasingPoint,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      firstVisibleLine,
      lineOfReleasingPoint - 1,
    );
    let coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
    coordinates = new MarkedLineCoordinates(0, this.endingPoint.topOffset, 0);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
  }

  _coloriseForLeftWhenMouseIsOnEarlierLineThanStartingPointNotVisible(
    lineOfReleasingPoint,
    lastVisibleLine,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      lineOfReleasingPoint,
      lastVisibleLine,
    );
    const lineElement = document.getElementById(
      `${lineOfReleasingPoint}-${this.editorId}`,
    );
    let coordinates = this._calculateCoordinatesForLineAtIndex(lineElement);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
    coordinates = this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  coloriseLinesForTopInBetweenFirstAndLastVisibleLines(
    firstVisibleLine,
    lastVisibleLine,
  ) {
    this.coordinatesToHighlight.clear();
    this.editorId = this.startingPoint.editorId
      ? this.startingPoint.editorId
      : this.endingPoint.editorId;

    const lineOfStartingPoint = Number(this.startingPoint.lineId);
    const lineOfEndingPoint = Number(this.endingPoint.lineId);
    if (
      lineOfStartingPoint >= firstVisibleLine &&
      lineOfStartingPoint <= lastVisibleLine
    ) {
      this._coloriseForStartingPointVisible(
        firstVisibleLine,
        lineOfStartingPoint,
      );
      this._defineMarkedPointsForFirstVisibleLineAndStartingPointWithoutLeftOffset(
        firstVisibleLine,
        lineOfStartingPoint,
      );
    } else if (lineOfStartingPoint > lineOfEndingPoint) {
      this._fullyColoriselinesBetweenTwoLines(
        firstVisibleLine,
        lastVisibleLine,
      );
      this._defineMarkedPointsForFirstVisibleLineAndStartingPointWithoutLeftOffset(
        firstVisibleLine,
        lineOfStartingPoint,
      );
    } else if (lineOfStartingPoint < lineOfEndingPoint) {
      this._defineStartingPointMarkerForStartingPointNotVisibleButEarlierThanReleasePoint(
        lineOfStartingPoint,
      );
      this._defineEndingPointMarkerForStartingPointNotVisibleButEarlierThanReleasePoint(
        firstVisibleLine,
      );
    }
    return this.coordinatesToHighlight;
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lineOfStartingPoint
   */
  _coloriseForStartingPointVisible(firstVisibleLine, lineOfStartingPoint) {
    const lineBeforeStartingPoint = lineOfStartingPoint - 1;
    this._fullyColoriselinesBetweenTwoLines(
      firstVisibleLine,
      lineBeforeStartingPoint,
    );
    const coordinates =
      this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lineOfStartingPoint
   */
  _defineMarkedPointsForFirstVisibleLineAndStartingPointWithoutLeftOffset(
    firstVisibleLine,
    lineOfStartingPoint,
  ) {
    const lineElement = document.getElementById(
      `${firstVisibleLine}-${this.editorId}`,
    );
    let coordinates = this._calculateCoordinatesForLineAtIndex(lineElement);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      firstVisibleLine,
    );
    coordinates = this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  /**
   *
   * @param {Number} lineOfStartingPoint
   */
  _defineStartingPointMarkerForStartingPointNotVisibleButEarlierThanReleasePoint(
    lineOfStartingPoint,
  ) {
    const coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this.startingMarkedPoint = new MarkedPoint(
      coordinates.top,
      coordinates.left,
      coordinates.width,
      lineOfStartingPoint,
    );
  }

  /**
   *
   * @param {Number} firstVisibleLine
   */
  _defineEndingPointMarkerForStartingPointNotVisibleButEarlierThanReleasePoint(
    firstVisibleLine,
  ) {
    const line = document.getElementById(
      `${firstVisibleLine}-${this.editorId}`,
    );
    this.endingMarkedPoint = new MarkedPoint(
      line.offsetTop,
      0,
      0,
      Number(line.id),
    );
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   * @param {Number} lastTextLine
   * @returns
   */
  coloriseLinesForBottomInBetweenFirstAndLastVisibleLines(
    firstVisibleLine,
    lastVisibleLine,
    lastTextLine,
  ) {
    this.coordinatesToHighlight.clear();
    this.editorId = this.startingPoint.editorId
      ? this.startingPoint.editorId
      : this.endingPoint.editorId;

    const lineOfStartingPoint = Number(this.startingPoint.lineId);
    const lineOfEndingPoint = Number(this.endingPoint.lineId);
    // - starting point is visible on the screen
    if (lineOfEndingPoint == lastTextLine) {
      this._defineStartingPointMarkerForStartingPointNotVisibleButEarlierThanReleasePoint(
        lineOfStartingPoint,
      );
      this._coloriseBetweenTwoLines(firstVisibleLine, lastTextLine);
    } else if (
      lineOfStartingPoint >= firstVisibleLine &&
      lineOfStartingPoint <= lastVisibleLine
    ) {
      lastVisibleLine = this._filterLastVisibleLine(lastVisibleLine);
      if (lastVisibleLine == lineOfStartingPoint) {
        this._defineStartingPointMarkerForBottomTextSelection(lastVisibleLine);
        const lineElement = document.getElementById(
          `${lastVisibleLine}-${this.editorId}`,
        );
        const coordinates =
          this._calculateCoordinatesForLineAtIndex(lineElement);
        this.coordinatesToHighlight.set(lastVisibleLine, coordinates);
        this._defineEndingPointMarkerForBottomTextSelection(
          lineOfStartingPoint,
        );
      } else if (lastVisibleLine > lineOfStartingPoint) {
        this._defineStartingPointMarkerForStartingPointNotVisibleButEarlierThanReleasePoint(
          lineOfStartingPoint,
        );
        this.coordinatesToHighlight.set(
          this.startingMarkedPoint.lineId,
          new MarkedLineCoordinates(
            this.startingMarkedPoint.left,
            this.startingMarkedPoint.top,
            this.startingMarkedPoint.width,
          ),
        );
        this._coloriseBetweenTwoLines(lineOfStartingPoint + 1, lastVisibleLine);
      } else if (lastVisibleLine < lineOfStartingPoint) {
        this._defineStartingPointMarkerForBottomTextSelection(lastVisibleLine);
        this._coloriseBetweenTwoLines(lastVisibleLine, lineOfStartingPoint - 1);
      }
    }
    // - starting point is earlier than current mouse line
    else if (lineOfStartingPoint < lineOfEndingPoint) {
      lastVisibleLine = this._filterLastVisibleLine(lastVisibleLine);
      this._defineStartingPointMarkerForStartingPointNotVisibleButEarlierThanReleasePoint(
        lineOfStartingPoint,
      );
      this._coloriseBetweenTwoLines(firstVisibleLine, lastVisibleLine);
    }
    // - starting point is later than current mouse line
    else if (lineOfStartingPoint > lineOfEndingPoint) {
      // Do not colorise, just build starting and ending marked point
      lastVisibleLine = this._filterLastVisibleLine(lastVisibleLine);
      this._defineStartingPointMarkerForBottomTextSelection(lastVisibleLine);
      this._defineEndingPointMarkerForBottomTextSelection(lineOfStartingPoint);
    }
    return this.coordinatesToHighlight;
  }

  _coloriseFirstLine(lineOfStartingPoint) {
    const widthOfTextToSelect = this.startingPoint.leftOffset;
    const widthOfText = calculateWidthForText(
      this.contentElement,
      this.startingPoint.fullText,
    );
    const width = widthOfText - widthOfTextToSelect;
    const topOffset = this.startingPoint.topOffset;
    const coordinates = new MarkedLineCoordinates(
      widthOfTextToSelect,
      topOffset,
      width,
    );
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
  }

  _coloriseBetweenTwoLines(firstLine, lastLine) {
    for (let index = firstLine; index <= lastLine; index++) {
      const lineElement = document.getElementById(`${index}-${this.editorId}`);
      if (lineElement) {
        const coordinates =
          this._calculateCoordinatesForLineAtIndex(lineElement);
        this.coordinatesToHighlight.set(index, coordinates);
        if (index == lastLine) {
          this.endingMarkedPoint = new MarkedPoint(
            coordinates.top,
            0,
            coordinates.width,
            index,
          );
        }
      }
    }
  }

  _filterLastVisibleLine(lastVisibleLine) {
    let lastVisibleLineElement = document.getElementById(
      `${lastVisibleLine}-${this.editorId}`,
    );
    while (lastVisibleLineElement == null) {
      lastVisibleLine -= 1;
      lastVisibleLineElement = document.getElementById(
        `${lastVisibleLine}-${this.editorId}`,
      );
    }
    return lastVisibleLine;
  }

  /**
   *
   * @param {Number} lastVisibleLine
   */
  _defineStartingPointMarkerForBottomTextSelection(lastVisibleLine) {
    const line = document.getElementById(`${lastVisibleLine}-${this.editorId}`);
    const leftOffset = calculateWidthForText(
      this.contentElement,
      line.textContent,
    );
    this.startingMarkedPoint = new MarkedPoint(
      line.offsetTop,
      leftOffset,
      0,
      Number(line.id),
    );
  }

  /**
   *
   * @param {Number} lineOfStartingPoint
   */
  _defineEndingPointMarkerForBottomTextSelection(lineOfStartingPoint) {
    const topOffset = this.startingPoint.topOffset;
    this.endingMarkedPoint = new MarkedPoint(
      topOffset,
      0,
      this.startingPoint.leftOffset,
      lineOfStartingPoint,
    );
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  coloriseLinesforRightBetweenFirstAndLastVisibleLine(
    firstVisibleLine,
    lastVisibleLine,
  ) {
    this.coordinatesToHighlight.clear();
    this.editorId = this.startingPoint.editorId
      ? this.startingPoint.editorId
      : this.endingPoint.editorId;

    const lineOfStartingPoint = Number(this.startingPoint.lineId);
    const lineOfReleasingPoint = Number(this.endingPoint.lineId);

    if (
      lineOfStartingPoint >= firstVisibleLine &&
      lineOfStartingPoint <= lastVisibleLine
    )
      this._coloriseRightForStartingPointStillVisible(
        lineOfReleasingPoint,
        lineOfStartingPoint,
      );
    else if (lineOfReleasingPoint > lineOfStartingPoint)
      this._coloriseForRightWhenMouseIsLaterThanStartingPointNotVisible(
        firstVisibleLine,
        lineOfReleasingPoint,
        lineOfStartingPoint,
      );
    else if (lineOfReleasingPoint < lineOfStartingPoint)
      this._coloriseForRightWhenMouseIsOnEarlierLineThanStartingPointNotVisible(
        lineOfReleasingPoint,
        lastVisibleLine,
        lineOfStartingPoint,
      );
    return this.coordinatesToHighlight;
  }

  _coloriseRightForStartingPointStillVisible(
    lineOfReleasingPoint,
    lineOfStartingPoint,
  ) {
    if (lineOfReleasingPoint == lineOfStartingPoint) {
      this._coloriseForRightWhenMouseIsonSameLineAsStartingPoint(
        lineOfStartingPoint,
      );
    } else if (lineOfReleasingPoint < lineOfStartingPoint) {
      this._colorsieForRightWhenMouseIsOnearlinerLineThanStartingPoint(
        lineOfReleasingPoint,
        lineOfStartingPoint,
      );
    } else if (lineOfReleasingPoint > lineOfStartingPoint) {
      this._colorsieForRightWhenMouseIsOnLaterLineThanStartingPoint(
        lineOfStartingPoint,
        lineOfReleasingPoint,
      );
    }
  }

  _coloriseForRightWhenMouseIsonSameLineAsStartingPoint(lineOfStartingPoint) {
    const coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
    const totalWidth = calculateWidthForText(
      this.contentElement,
      this.startingPoint.topOffset,
    );
    const width = totalWidth - this.startingPoint.leftOffset;
    this.startingMarkedPoint = new MarkedPoint(
      coordinates.top,
      coordinates.left,
      width,
      lineOfStartingPoint,
    );
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  _colorsieForRightWhenMouseIsOnearlinerLineThanStartingPoint(
    lineOfReleasingPoint,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      lineOfReleasingPoint + 1,
      lineOfStartingPoint - 1,
    );
    const width = calculateWidthForText(
      this.contentElement,
      this.endingPoint.fullText,
    );
    let coordinates = new MarkedLineCoordinates(
      width,
      this.endingPoint.topOffset,
      0,
    );
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
    coordinates = this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  _colorsieForRightWhenMouseIsOnLaterLineThanStartingPoint(
    lineOfStartingPoint,
    lineOfReleasingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      lineOfStartingPoint + 1,
      lineOfReleasingPoint - 1,
    );
    let coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
    const width = calculateWidthForText(
      this.contentElement,
      this.endingPoint.fullText,
    );
    coordinates = new MarkedLineCoordinates(
      0,
      this.endingPoint.topOffset,
      width,
    );
    this.coordinatesToHighlight.set(lineOfReleasingPoint, coordinates);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
  }

  _coloriseForRightWhenMouseIsLaterThanStartingPointNotVisible(
    firstVisibleLine,
    lineOfReleasingPoint,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      firstVisibleLine,
      lineOfReleasingPoint - 1,
    );
    let coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
    const width = calculateWidthForText(
      this.contentElement,
      this.endingPoint.fullText,
    );
    coordinates = new MarkedLineCoordinates(
      0,
      this.endingPoint.topOffset,
      width,
    );
    this.coordinatesToHighlight.set(lineOfReleasingPoint, coordinates);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
  }

  _coloriseForRightWhenMouseIsOnEarlierLineThanStartingPointNotVisible(
    lineOfReleasingPoint,
    lastVisibleLine,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      lineOfReleasingPoint + 1,
      lastVisibleLine,
    );
    const width = calculateWidthForText(
      this.contentElement,
      this.endingPoint.fullText,
    );
    let coordinates = new MarkedLineCoordinates(
      width,
      this.endingPoint.topOffset,
      0,
    );
    this.coordinatesToHighlight.set(lineOfReleasingPoint, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
    coordinates = this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  coloriseForMouseInEditorSection(firstVisibleLine, lastVisibleLine) {
    this.editorId = this.startingPoint.editorId
      ? this.startingPoint.editorId
      : this.endingPoint.editorId;
    this.coordinatesToHighlight.clear();
    if (
      this.startingPoint.lineId >= firstVisibleLine &&
      this.startingPoint.lineId <= lastVisibleLine
    ) {
      this._coloriseForWhenMouseIsInEditorScreenWithStartingPointVisible(
        this.endingPoint.lineId,
        this.startingPoint.lineId,
      );
    } else if (this.startingPoint.lineId < firstVisibleLine) {
      this._coloriseForWhenMouseIsInEditorScreenWithStartingLineEarlierThanReleasingLine(
        this.endingPoint.lineId,
        firstVisibleLine,
        this.startingPoint.lineId,
      );
    } else if (this.startingPoint.lineId > lastVisibleLine) {
      this._coloriseForWhenMouseIsInEditorScreenWithStartingLineLaterThanReleasingLine(
        this.endingPoint.lineId,
        lastVisibleLine,
        this.startingPoint.lineId,
      );
    }
    return this.coordinatesToHighlight;
  }

  _coloriseForWhenMouseIsInEditorScreenWithStartingPointVisible(
    lineOfReleasingPoint,
    lineOfStartingPoint,
  ) {
    if (lineOfReleasingPoint == lineOfStartingPoint) {
      this._coloriseForReleaseAndStartingPointOnSameLineWhenMouseIsInEditorScreen();
    } else if (lineOfReleasingPoint > lineOfStartingPoint) {
      this._coloriseForStartingPointEarlierWithStartingPointStillVisible();
    } else if (lineOfStartingPoint > lineOfReleasingPoint) {
      this._colorsieForReleasingPointEarlierWithStartingPointStillVisible();
    }
  }

  _coloriseForReleaseAndStartingPointOnSameLineWhenMouseIsInEditorScreen() {
    if (this.endingPoint.leftOffset > this.startingPoint.leftOffset) {
      this._coloriseForStartingPointEarlierOnline();
    } else if (this.endingPoint.leftOffset <= this.startingPoint.leftOffset) {
      this._coloriseForEndingPointEarlierOnLine();
    }
  }

  _coloriseForStartingPointEarlierOnline() {
    let coordinates = new MarkedLineCoordinates(
      this.startingPoint.leftOffset,
      this.endingPoint.topOffset,
      this.endingPoint.leftOffset - this.startingPoint.leftOffset,
    );
    this.coordinatesToHighlight.set(this.endingPoint.lineId, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      this.endingPoint.lineId,
    );
    coordinates = new MarkedLineCoordinates(
      this.endingPoint.leftOffset,
      this.endingPoint.topOffset,
      this.endingPoint.leftOffset - this.startingPoint.leftOffset,
    );
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      this.endingPoint.lineId,
    );
  }

  _coloriseForEndingPointEarlierOnLine() {
    let coordinates = new MarkedLineCoordinates(
      this.endingPoint.leftOffset,
      this.endingPoint.topOffset,
      this.startingPoint.leftOffset - this.endingPoint.leftOffset,
    );
    this.coordinatesToHighlight.set(this.endingPoint.lineId, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      this.endingPoint.lineId,
    );
    coordinates = new MarkedLineCoordinates(
      this.startingPoint.leftOffset,
      this.endingPoint.topOffset,
      this.startingPoint.leftOffset - this.endingPoint.leftOffset,
    );
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      this.endingPoint.lineId,
    );
  }

  _coloriseForStartingPointEarlierWithStartingPointStillVisible() {
    this._fullyColoriselinesBetweenTwoLines(
      this.startingPoint.lineId + 1,
      this.endingPoint.lineId - 1,
    );
    let coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this.coordinatesToHighlight.set(this.startingPoint.lineId, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      this.startingPoint.lineId,
    );
    coordinates = new MarkedLineCoordinates(
      0,
      this.endingPoint.topOffset,
      this.endingPoint.leftOffset,
    );
    this.coordinatesToHighlight.set(this.endingPoint.lineId, coordinates);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      this.endingPoint.lineId,
    );
  }

  _colorsieForReleasingPointEarlierWithStartingPointStillVisible() {
    this._fullyColoriselinesBetweenTwoLines(
      this.endingPoint.lineId + 1,
      this.startingPoint.lineId - 1,
    );
    const width = calculateWidthForText(
      this.contentElement,
      this.endingPoint.fullText,
    );
    const isToGiveZeroLeftOffset = width === this.endingPoint.leftOffset;
    let coordinates = new MarkedLineCoordinates(
      this.endingPoint.leftOffset,
      this.endingPoint.topOffset,
      width - this.endingPoint.leftOffset,
    );
    this.coordinatesToHighlight.set(this.endingPoint.lineId, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      this.endingPoint.lineId,
    );
    coordinates = this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      this.startingPoint.lineId,
    );
    this.coordinatesToHighlight.set(this.startingPoint.lineId, coordinates);
  }

  _coloriseForWhenMouseIsInEditorScreenWithStartingLineEarlierThanReleasingLine(
    lineOfReleasingPoint,
    firstVisibleLine,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      firstVisibleLine,
      lineOfReleasingPoint - 1,
    );
    let coordinates = new MarkedLineCoordinates(
      0,
      this.endingPoint.topOffset,
      this.endingPoint.leftOffset,
    );
    this.coordinatesToHighlight.set(lineOfReleasingPoint, coordinates);
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
    coordinates = this._defineCoordinatesForStartingPointWithLeftOffset();
    this.coordinatesToHighlight.set(lineOfStartingPoint, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  _coloriseForWhenMouseIsInEditorScreenWithStartingLineLaterThanReleasingLine(
    lineOfReleasingPoint,
    lastVisibleLine,
    lineOfStartingPoint,
  ) {
    this._fullyColoriselinesBetweenTwoLines(
      lineOfReleasingPoint + 1,
      lastVisibleLine,
    );
    const width = calculateWidthForText(
      this.contentElement,
      this.endingPoint.fullText,
    );
    let coordinates = new MarkedLineCoordinates(
      this.endingPoint.leftOffset,
      this.endingPoint.topOffset,
      width - this.endingPoint.leftOffset,
    );
    this.coordinatesToHighlight.set(lineOfReleasingPoint, coordinates);
    this._defineStartingMarkedPointBasedOnCoordinatesAndLineId(
      coordinates,
      lineOfReleasingPoint,
    );
    coordinates = this._defineCoordinatesForStartingPointWithoutLeftOffset();
    this._defineEndingMarkedPointBasedOncoordinatesAndLineId(
      coordinates,
      lineOfStartingPoint,
    );
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  displayMarker(firstVisibleLine, lastVisibleLine) {
    const lineOfStartingPoint = this.startingMarkedPoint.lineId;
    const lineOfEndingPoint = this.endingMarkedPoint.lineId;
    if (lineOfStartingPoint > lastVisibleLine) {
      return new Map();
    } else if (lineOfEndingPoint < firstVisibleLine) {
      return new Map();
    }
    this._loadCoordinatesBetweenFirstVisbleLineAndLastVisibleLine(
      firstVisibleLine,
      lastVisibleLine,
    );
    return this.coordinatesToHighlight;
  }

  /**
   *
   * @param {Number} firstVisibleLine
   * @param {Number} lastVisibleLine
   */
  _loadCoordinatesBetweenFirstVisbleLineAndLastVisibleLine(
    firstVisibleLine,
    lastVisibleLine,
  ) {
    this.coordinatesToHighlight = new Map();
    for (let index = firstVisibleLine; index < lastVisibleLine; index++) {
      if (index == this.startingMarkedPoint.lineId) {
        this.coordinatesToHighlight.set(
          this.startingMarkedPoint.lineId,
          this.startingMarkedPoint,
        );
      } else if (index == this.endingMarkedPoint.lineId) {
        this.coordinatesToHighlight.set(
          this.endingMarkedPoint.lineId,
          this.endingMarkedPoint,
        );
      } else if (
        index > this.startingMarkedPoint.lineId &&
        index < this.endingMarkedPoint.lineId
      ) {
        const lineElement = document.getElementById(
          `${index}-${this.editorId}`,
        );
        const coordinates =
          this._calculateCoordinatesForLineAtIndex(lineElement);
        this.coordinatesToHighlight.set(index, coordinates);
      }
    }
  }
}
