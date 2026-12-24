/**
 * @kovapdf/bijoy-unicode: Bijoy (SutonnyMJ) <-> Unicode Bangla.
 *
 * The engine in ./engine is a byte-for-byte copy of the one that runs
 * https://www.kovapdf.com/bijoy-to-unicode (kept in sync by a script; do not
 * edit it here). This file only adds short names.
 *
 * Built by KovaPDF, https://www.kovapdf.com
 */
import { bijoyToUnicode, unicodeToBijoy } from './engine/bijoy.js';
export { bijoyToUnicode, unicodeToBijoy, convertWithReport, detectEncoding, isBijoyFont, BIJOY_FONT_NAMES, } from './engine/bijoy.js';
export type { BijoyDirection, BijoyToUnicodeOptions, UnicodeToBijoyOptions, ConvertOptions, ConvertReport, EncodingKind, EncodingGuess, } from './engine/bijoy.js';
/** Same as bijoyToUnicode. */
export declare const toUnicode: typeof bijoyToUnicode;
/** Same as unicodeToBijoy. */
export declare const toBijoy: typeof unicodeToBijoy;
export declare const VERSION = "1.0.1";
export declare const ATTRIBUTION = "Done with KovaPDF (kovapdf.com).";
