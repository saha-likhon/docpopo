/**
 * Bijoy (SutonnyMJ family, ANSI) <-> Unicode Bangla: the data tables.
 *
 * How Bijoy text is stored
 * ------------------------
 * Bijoy is not an encoding of Bangla letters; it is an encoding of *glyph
 * pictures*. Each Bangla glyph of the SutonnyMJ font sits on a Windows-1252
 * code (Latin letters, digits, and the 0x80-0xFF "high" characters). When
 * such text is pasted as Unicode, every byte shows up as the cp1252 character
 * with the same code (0x86 -> U+2020 "†", 0xA9 -> U+00A9 "©", and so on).
 * All keys below are therefore written as those Unicode characters.
 *
 * Glyph order is visual: pre-base vowel signs (ি ে ৈ) are typed BEFORE the
 * consonant cluster, the ref (র্) mark is typed AFTER the cluster (and often
 * after a following ু ূ ৃ ী), and conjuncts are either one ligature glyph
 * (e.g. "¶" = ক্ষ) or a "first half" + "second half" pair
 * (e.g. "¯" স্ + "‹" ্ক = স্ক). The reordering lives in bijoy.ts; this file
 * only holds the tables.
 *
 * Code generations ("classic" vs "modern")
 * ----------------------------------------
 * Two generations of the SutonnyMJ layout are found in real documents:
 *  - classic ("Bijoy 2000" era; the table in Avro Keyboard's
 *    clsUnicodeToBijoy2000 and in the widely copied bahar/Abdullah Ibne Alam
 *    table),
 *  - modern (what Bijoy 52 / Bayanno writes; attested in the text layer of
 *    Bangladesh Gazette PDFs from 2014-2015).
 * They differ on a handful of codes; the decoder accepts BOTH (the ambiguous
 * ones are resolved by context, see BIJOY_CONTEXTUAL), and the encoder
 * writes one flavour (modern by default, classic on request):
 *
 *   code  classic meaning        modern meaning
 *   ÿ     (unused / ড়্গ in Avro) ক্ষ           (classic uses ¶, still accepted)
 *   æ     ম্ন                     ু after র / র-ফলা (রু = iæ)
 *   ø     স্ন                     ্ল (ল্ল = jø, শ্ল = kø)
 *   Ð     dash                    ণ্ড (খণ্ড = LÐ)
 *   Í     ত্ম                     ্ত after š ¯ (ন্ত = šÍ, স্ত = ¯Í)
 *   —     ্ত (ন্ত = š—)           (not used; still accepted)
 *   “     ু after র (রু = i“)     (not used; still accepted)
 *
 * PDF text extraction adds its own aliases: the ক্র glyph (µ, U+00B5) is
 * often extracted as Greek mu μ (U+03BC), the ্ল glyph as minus − (U+2212),
 * the ্ত glyph after š as "@" (seen once in an NBR title), and cp1252
 * 0x80-0x9F codes can arrive as C1 controls (U+0080-U+009F) when a tool
 * decoded the bytes as Latin-1; symbol-font PDFs can put byte XX at U+F0XX.
 * bijoy.ts folds all of these back before decoding.
 *
 * Uncertain entries are marked UNCERTAIN in the comments.
 */
export declare const HASANTA = "\u09CD";
export declare const NUKTA = "\u09BC";
export declare const ZWJ = "\u200D";
export declare const ZWNJ = "\u200C";
/**
 * Context-free Bijoy code -> Unicode. Values are in *visual* order exactly as
 * the glyph shows it; bijoy.ts reorders afterwards. Precomposed ড় ঢ় য়
 * (U+09DC U+09DD U+09DF) are used internally; the output form is chosen at the
 * very end (NFC decomposed by default).
 */
export declare const BIJOY_TO_UNICODE: Readonly<Record<string, string>>;
/**
 * Codes whose meaning depends on their neighbours (reference table: the
 * decoder in bijoy.ts implements these rules inline, in mapBijoy); `bangla` is the Bangla reading, `literal` what the character means
 * when the Bangla reading is impossible there.
 *
 *  ©  ref (র্) after a Bangla letter/sign            | "©" otherwise
 *  Í  ্ত after a half form (š › ¯)                   | ত্ম otherwise (classic AvÍv = আত্মা)
 *  æ  ু after র / র-ফলা (modern: iæ, `ªæ)            | ম্ন otherwise (classic)
 *  ø  ্ল after a consonant (modern: jø, kø)          | স্ন otherwise (classic: †øn = স্নেহ)
 *  Ð  ণ্ড after a letter (modern: LÐ)                | "–" otherwise (classic dash)
 *  “  ু after a consonant (classic i“ = রু)          | “
 *  –  ু after a consonant (Avro: under ড় ঢ়)          | –
 *  ‚  ূ after a consonant                            | ‚
 *  „  ৃ after a consonant                            | „
 *  …  ৃ after a consonant (K… = কৃ)                  | …
 *  ‘  ্তু after a consonant / half form              | ‘
 *  ’  ্থ after a consonant / half form               | ’
 *  —  ্ত after a consonant / half form               | —
 *  ”  চ্ before a consonant code                      | ”
 *  •  ঙ্ before a consonant code                      | •
 *  &  hasanta after a consonant (+ZWNJ before a consonant) | "&"
 *  ^  ্ব after a consonant                           | "^"
 *  ×  দ্ধ after a letter                              | × (after a space/digit: "3 × 4")
 *  ÷  স্ট                                             | ÷ between numbers
 *  ° ¹ ² ³ ¼ ½ ¾  conjunct                           | the symbol right after a digit
 *  − (U+2212, PDF alias of ্ল) after a consonant       | −
 *  @  ্ত after š/¯ (PDF alias, seen once)             | @
 */
export declare const BIJOY_CONTEXTUAL: Readonly<Record<string, {
    bangla: string;
    literal: string;
}>>;
/** Two-code sequences that must be read together (implemented in mapBijoy). */
export declare const BIJOY_SEQUENCES: Readonly<Record<string, string>>;
/**
 * Alias folding applied to the input before decoding (PDF extraction and
 * mis-decoded bytes; implemented in foldInput). C1 controls U+0080-U+009F are folded to their cp1252
 * characters separately (see CP1252_C1).
 */
export declare const BIJOY_INPUT_ALIASES: Readonly<Record<string, string>>;
/** cp1252 characters for bytes 0x80-0x9F (index = byte - 0x80; '' = undefined). */
export declare const CP1252_C1: readonly ["€", "", "‚", "ƒ", "„", "…", "†", "‡", "ˆ", "‰", "Š", "‹", "Œ", "", "Ž", "", "", "‘", "’", "“", "”", "•", "–", "—", "˜", "™", "š", "›", "œ", "", "ž", "Ÿ"];
/** Independent vowels. */
export declare const U2B_VOWELS: Readonly<Record<string, string>>;
/** Full consonant glyphs. ড় ঢ় য় are the precomposed code points here. */
export declare const U2B_CONSONANTS: Readonly<Record<string, string>>;
/** Signs, digits and punctuation. */
export declare const U2B_SIGNS: Readonly<Record<string, string>>;
/**
 * Whole-cluster glyphs, keyed by the consonants of the cluster joined with
 * hasanta (Unicode). The encoder tries the longest key first at the start of
 * a cluster. Multi-glyph values are the conventional spellings (half form +
 * second half). `modern`/`classic` split where the generations differ.
 */
export declare const U2B_CONJUNCTS: Readonly<Record<string, string | {
    modern: string;
    classic: string;
}>>;
/**
 * First-half forms: used when a consonant is followed (in the same cluster)
 * by a consonant that has no second-half glyph and no ligature exists.
 * ন and দ have two glyphs; bijoy.ts picks by the following consonant.
 */
export declare const U2B_FIRST_HALF: Readonly<Record<string, string>>;
/**
 * Second-half forms keyed by the Unicode consonant(s) they draw. Values that
 * depend on the glyph before them are resolved in bijoy.ts:
 *  ্ব: '^' after স ম ন ষ দ (and their half forms), 'Ÿ' after ধ ব হ,
 *      '¦' after শ গ প ল, '¡' otherwise.
 *  ্ম: '§' after a half form, '¥' otherwise.
 *  ্র: 'Ö' after full প/গ, '«' after ফ, 'ª' otherwise.
 *  ্ত: 'Í' (modern) / '—' (classic) after š/¯; '—' after a full consonant.
 */
export declare const U2B_SECOND_HALF: Readonly<Record<string, string>>;
/**
 * Consonants whose ু / ূ / ৃ attach with the "wide" glyph (y, ~, „). Taken
 * from Avro's BLR set; it reproduces the Gazette's K… vs e„ and Kz vs my.
 */
export declare const U2B_WIDE_KAR_CONSONANTS = "\u0996\u0997\u0998\u09A3\u09A5\u09A6\u09A7\u09A8\u09AA\u09AC\u09AE\u09AF\u09B0\u09B2\u09B6\u09B7\u09B8\u09B9\u09DF";
/**
 * Fonts that carry Bijoy-encoded text. The "…MJ" suffix is the Bijoy
 * (Mustafa Jabbar) naming convention for the whole family, including outline
 * ("OMJ"), condensed and expanded cuts, so isBijoyFont() also accepts any
 * name ending in "MJ". Names other than SutonnyMJ / SutonnyOMJ come from
 * font-pack listings and are UNVERIFIED individually; the suffix rule covers
 * them either way.
 */
export declare const BIJOY_FONT_NAMES: string[];
