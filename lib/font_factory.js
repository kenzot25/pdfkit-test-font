import fs from 'fs';
import * as fontkit from 'fontkit';
import StandardFont from './font/standard';
import EmbeddedFont from './font/embedded';
import { editHheaNumberOfHMetrics, getHheaNumberOfHMetrics, fixHheaNumberOfHMetrics } from './font/utils';

class PDFFontFactory {
  static open(document, src, family, id) {
    let font;
    if (typeof src === 'string') {
      if (StandardFont.isStandardFont(src)) {
        return new StandardFont(document, src, id);
      }

      src = fs.readFileSync(src);
    }
    if (src instanceof Uint8Array) {
      font = fontkit.create(src, family);
    } else if (src instanceof ArrayBuffer) {
      font = fontkit.create(new Uint8Array(src), family);
    }

    if (font == null) {
      throw new Error('Not a supported font format or standard PDF font.');
    }

    try {
      return new EmbeddedFont(document, font, id);
    } catch (error) {
      // Enhance error message with font information if available
      const fontInfo = font.postscriptName ? `font "${font.postscriptName}"` : 'font';
      if (error.message && !error.message.includes(fontInfo)) {
        throw new Error(`Failed to create EmbeddedFont for ${fontInfo}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Edit numberOfHMetrics in hhea table
   * @param {Uint8Array|ArrayBuffer|Buffer|string} src - Font file path or data
   * @param {number} numberOfHMetrics - New value for numberOfHMetrics
   * @returns {Uint8Array} Modified font data
   */
  static editNumberOfHMetrics(src, numberOfHMetrics) {
    let fontData;
    if (typeof src === 'string') {
      fontData = fs.readFileSync(src);
    } else if (src instanceof Uint8Array) {
      fontData = src;
    } else if (src instanceof ArrayBuffer) {
      fontData = new Uint8Array(src);
    } else if (Buffer && Buffer.isBuffer && Buffer.isBuffer(src)) {
      fontData = new Uint8Array(src);
    } else {
      throw new Error('src must be a file path string or font data (Uint8Array/ArrayBuffer/Buffer)');
    }

    return editHheaNumberOfHMetrics(fontData, numberOfHMetrics);
  }

  /**
   * Get current numberOfHMetrics from hhea table
   * @param {Uint8Array|ArrayBuffer|Buffer|string} src - Font file path or data
   * @returns {number} Current numberOfHMetrics value
   */
  static getNumberOfHMetrics(src) {
    let fontData;
    if (typeof src === 'string') {
      fontData = fs.readFileSync(src);
    } else if (src instanceof Uint8Array) {
      fontData = src;
    } else if (src instanceof ArrayBuffer) {
      fontData = new Uint8Array(src);
    } else if (Buffer && Buffer.isBuffer && Buffer.isBuffer(src)) {
      fontData = new Uint8Array(src);
    } else {
      throw new Error('src must be a file path string or font data (Uint8Array/ArrayBuffer/Buffer)');
    }

    return getHheaNumberOfHMetrics(fontData);
  }

  /**
   * Fix numberOfHMetrics to match actual metrics count
   * @param {Uint8Array|ArrayBuffer|Buffer|string} src - Font file path or data
   * @returns {Uint8Array} Modified font data with corrected numberOfHMetrics
   */
  static fixNumberOfHMetrics(src) {
    let fontData;
    if (typeof src === 'string') {
      fontData = fs.readFileSync(src);
    } else if (src instanceof Uint8Array) {
      fontData = src;
    } else if (src instanceof ArrayBuffer) {
      fontData = new Uint8Array(src);
    } else if (Buffer && Buffer.isBuffer && Buffer.isBuffer(src)) {
      fontData = new Uint8Array(src);
    } else {
      throw new Error('src must be a file path string or font data (Uint8Array/ArrayBuffer/Buffer)');
    }

    return fixHheaNumberOfHMetrics(fontData);
  }
}

export default PDFFontFactory;
