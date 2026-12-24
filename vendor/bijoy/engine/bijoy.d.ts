/**
 * Bijoy (SutonnyMJ ANSI) <-> Unicode Bangla conversion engine.
 * Pure TypeScript, no dependencies, browser and Node. Linear time.
 *
 * ============================================================================
 * SPEC (rules and their order). Keep this in sync with the code.
 * ============================================================================
 *
 * Terms. "Code" = one character of Bijoy text (a cp1252 glyph code, see
 * bijoyMap.ts). "Cluster" = consonant (্ consonant)*, i.e. one conjunct.
 * "Pre-kar" = ি ে ৈ (drawn left of the cluster). "Post-kar" = া ী ু ূ ৃ ৗ.
 *
 * BIJOY -> UNICODE (bijoyToUnicode)
 *  0. English protection (only when keepEnglish is on): split the text into
 *     whitespace-separated tokens, strip edge punctuation, and mark tokens
 *     that are English (see "keepEnglish heuristic" below). Marked character
 *     ranges are copied verbatim and act as word breaks for every later rule.
 *  1. Input folding, 1 char -> 1 char: C1 controls U+0080-U+009F -> their
 *     cp1252 characters; symbol-font PUA U+F020-U+F0FF -> the byte's cp1252
 *     character; Greek mu μ -> µ (PDF text layers).
 *  2. Mapping, one left-to-right pass, each code -> Unicode "atoms" in
 *     visual order. Sequences first: "Av" -> আ, "i¨" -> র + ZWJ + ্য
 *     (র‍্য, the র-য-ফলা of র‍্যাব). Contextual codes next, decided by the
 *     previous atom (consonant / hasanta / kar / other) and sometimes the next
 *     code (full table in bijoyMap.ts BIJOY_CONTEXTUAL):
 *       ©  -> REF marker after a consonant or post-kar, else "©".
 *       Í  -> ্ত after a hasanta (half form š › ¯), ত্ম after other Bangla.
 *       æ  -> ু after র (র / র-ফলা / র-containing ligature), ম্ন after other Bangla.
 *       ø  -> ্ল after a consonant or hasanta, স্ন otherwise.
 *       Ð  -> ণ্ড after Bangla, "–" otherwise.  Ñ -> "—".
 *       “ – ‚ „ … ƒ ~ -> the kar after a consonant, the literal otherwise.
 *       ‘ ’ — @ -> ্তু ্থ ্ত ্ত after a hasanta (half form), literal otherwise.
 *       ” -> চ্ before চ ছ ঞ codes; • ¤ ® ¯ š › ˜ ™ -> the half form before a
 *       letter code; each is its literal symbol otherwise.
 *       Second-half codes (¨ ª Ö « ^ Ÿ ¡ ¦ ¢ £ ¥ § ¬ œ è ú ‹ Œ ¿ − and soft
 *       hyphen) -> ্X after a consonant or hasanta (¨ also after a vowel
 *       letter, A¨v = অ্যা, and after ু ূ ৃ, Bmy¨ = ইস্যু); the literal otherwise.
 *       & -> ্ after a consonant (+ ZWNJ when a consonant code follows, so the
 *       hasanta stays visible as in Bijoy); "&" otherwise.
 *       × ± ° µ ¹ ² ³ ¼ ½ ¾ -> the symbol right after a digit (and × ÷ between
 *       numbers); · ° ± × ÷ ¹ ² ³ ¼ ½ ¾ » § standing alone between spaces
 *       and ¶ alone -> the symbol. Otherwise the conjunct.
 *     Everything else: BIJOY_TO_UNICODE; unknown characters and real Unicode
 *     already present in the input (Bangla, emoji, other scripts) are copied
 *     as opaque atoms that never take part in reordering.
 *     Two hasantas in a row collapse into one (half form + second half).
 *  3. Reordering, one left-to-right pass over the atoms:
 *     a. Pre-kar: the kar moves after the WHOLE following cluster:
 *        consonant (্ consonant)*, including ya/ra/ba-phala, through
 *        ZWNJ-hasanta and the ZWJ of র‍্য. Chandrabindu typed between the
 *        kar and the cluster moves after the syllable.
 *     b. Split vowels: after the cluster (skipping REF and ঁ), ে + া -> ো and
 *        ে + ৗ -> ৌ.
 *     c. REF: র্ is inserted in front of the most recent cluster of the same
 *        syllable, however many post-kars / ঁ / ং came between (Bijoy
 *        documents store it after the cluster, after ু ূ ৃ ী, or after a
 *        ya-phala start: KZ…©, Dchy©³, Kgx©, ch©šÍ).
 *     d. Chandrabindu typed before a post-kar (Puv`) moves after it.
 *     e. ু ূ ৃ followed by a second-half glyph (Bijoy types them before the
 *        ya-phala: ey¨‡iv = ব্যুরো, we`y¨r = বিদ্যুৎ): the phala joins the
 *        cluster and the kar follows it.
 *     f. A pre-kar with no cluster after it stays where it is (never dropped).
 *  4. Output: ড় ঢ় য় as base + nukta (NFC, the default) or precomposed
 *     (opts.nukta = 'precomposed'); ো ৌ precomposed (NFC). Spaces, tabs and
 *     line breaks are never touched. The result is NFC-stable.
 *
 * UNICODE -> BIJOY (unicodeToBijoy)
 *  1. Fold: য/ড/ঢ + ় -> one letter; ে + া -> ো, ে + ৗ -> ৌ; ত্‍ -> ৎ.
 *  2. Parse syllables: [র্ (ref, when a consonant follows and no ZWJ)]
 *     cluster [vowel sign] [ং ঃ ঁ]*. "র‍্য" (ZWJ) is র + ya-phala, not ref.
 *     A hasanta + ZWNJ, or a hasanta with no consonant after it, is a visible
 *     hasanta "&". An independent vowel may take ্য (অ্যা = A¨v).
 *  3. Cluster -> glyphs, left to right: at a glyph start take the longest
 *     ligature from U2B_CONJUNCTS (up to 4 consonants); after a glyph use the
 *     second-half form (U2B_SECOND_HALF, variant chosen by the glyph before:
 *     ্ব ^/Ÿ/¦/¡, ্ম §/¥, ্র Ö/«/ª); a consonant with no ligature whose next
 *     consonant has no second half uses its first-half form (U2B_FIRST_HALF);
 *     only if none exists is a visible "&" written.
 *  4. Syllable -> Bijoy, in the order the Bijoy keyboard itself stores it:
 *     [pre-kar glyph] cluster glyphs [post-kar glyph] [©] [ং ঃ ঁ] [&].
 *     The ref comes at the END of the syllable, after a post-base kar (as in
 *     the Gazette: KZ…©, cieZx©, A‡_v©‡cwWK); with a trailing ya-phala the
 *     below-base kar and the ref go before it (we`y¨r = বিদ্যুৎ, Kvh©¨).
 *     Pre-kar glyph: † / ˆ at a word start, ‡ / ‰ inside a word. ো = ‡..v,
 *     ৌ = ‡..Š. Kar glyphs: গু ¸, শু ï, হু û, হৃ ü; ্তু ‘ (after š ¯);
 *     ু after র / র-ফলা æ (modern) or “ (classic); ূ after র ƒ; otherwise ু y
 *     after the "wide" consonants (bijoyMap U2B_WIDE_KAR_CONSONANTS) and z
 *     after the rest (judged by the consonant the kar sits under), ূ ~, ৃ „
 *     (wide) / … (other). Flavour 'modern' (default) writes ÿ æ ø Ð šÍ ¯Í
 *     Z¥; 'classic' writes ¶ “ ¬ Ê š— ¯— Í.
 *  5. Digits, । ॥ ৳, curly quotes (“ ” ‘ ’ -> Ò Ó Ô Õ), dashes (– and — ->
 *     Ñ) and the ellipsis (-> ...) are converted. Latin text is passed through
 *     (reported in keptEnglish: it needs an English font). Characters that
 *     SutonnyMJ cannot show are passed through and reported in `unknown`.
 *     The output never contains U+0980-U+09FF, ZWJ, ZWNJ or a nukta.
 *
 * KEEPENGLISH HEURISTIC (Bijoy -> Unicode only; plain Bijoy letters ARE
 * ASCII, so this is a guess and is reported back in keptEnglish):
 *  - URLs, e-mail addresses, file names (name.ext), ordinals (1st) -> English.
 *  - Words in the embedded English list (englishWords.ts, with -s -es -ed
 *    -ing -er -ly forms) and ALL-CAPS acronyms are SURE English when their
 *    Bijoy reading is impossible Bangla (it contains a letter pair that never
 *    occurs in Bangla), WEAK English otherwise.
 *  - Very common Bangla words spelt like English (GB = এই, is = রং, me = সব,
 *    Ask = অংশ, big = নরম, beg = নবম, dig = ফরম...) are BANGLA-FIRST.
 *  - A "run" is a stretch of non-Bijoy tokens on one line. A run with at
 *    least one sure-English word is an English phrase: its weak words and
 *    numbers are kept; Bangla-first words, unknown English-shaped words that
 *    cannot be Bangla, and the letters a / I are kept only inside the phrase
 *    (not at an edge next to a Bijoy word; a line edge counts as inside when
 *    the phrase has two or more sure-English words). "I" (= ও) also needs a
 *    lower-case word after it; a/A needs a word after it; G is never English.
 *    "5 GB" (a size unit after a bare number) is English.
 *  - Anything containing a non-ASCII Bijoy code or ` _ | & ^ ~ $ \ is Bijoy.
 * ============================================================================
 */
export { BIJOY_FONT_NAMES } from './bijoyMap.js';
export type BijoyDirection = 'bijoy-to-unicode' | 'unicode-to-bijoy';
export interface BijoyToUnicodeOptions {
    /** Leave words that look English as they are (default false). */
    keepEnglish?: boolean;
    /** Output form of ড় ঢ় য়: 'nfc' (base + nukta, default) or 'precomposed'. */
    nukta?: 'nfc' | 'precomposed';
    /** Turn a lone "t" (ঃ between spaces, used as a colon) into ":" (default false). */
    visargaColon?: boolean;
}
export interface UnicodeToBijoyOptions {
    /** Code generation to write: 'modern' (default, Bijoy 52 / Gazette) or 'classic' (Bijoy 2000 / Avro). */
    flavour?: 'modern' | 'classic';
}
export type ConvertOptions = BijoyToUnicodeOptions & UnicodeToBijoyOptions;
export interface ConvertReport {
    text: string;
    /** Distinct words left as English (b2u: protected tokens; u2b: Latin words that need an English font). */
    keptEnglish: string[];
    /** Distinct characters that could not be converted; they are kept unchanged in `text`. */
    unknown: string[];
    stats: {
        /** Characters (code points) in the input. */
        chars: number;
        /** Bangla-block characters on the Unicode side (output for b2u, input for u2b). */
        bangla: number;
    };
}
export type EncodingKind = 'bijoy' | 'unicode' | 'english' | 'mixed' | 'empty';
export interface EncodingGuess {
    kind: EncodingKind;
    /** 0..1 */
    confidence: number;
    /** Word counts behind the guess (for the UI; optional to use). */
    detail: {
        unicodeWords: number;
        bijoyWords: number;
        englishWords: number;
    };
}
/** Converts Bijoy (SutonnyMJ ANSI) text to Unicode Bangla. */
export declare function bijoyToUnicode(text: string, opts?: BijoyToUnicodeOptions): string;
/** Converts Unicode Bangla to Bijoy (SutonnyMJ ANSI). Non-Bangla text is left as it is. */
export declare function unicodeToBijoy(text: string, opts?: UnicodeToBijoyOptions): string;
/**
 * Converts and reports what could not be converted.
 * b2u: keptEnglish = tokens protected by opts.keepEnglish; unknown = characters
 *      that are not Bijoy codes (kept unchanged).
 * u2b: keptEnglish = Latin words (set them in an English font); unknown =
 *      characters SutonnyMJ cannot show (kept unchanged).
 */
export declare function convertWithReport(text: string, direction: BijoyDirection, opts?: ConvertOptions): ConvertReport;
/**
 * Guesses whether text is Bijoy, Unicode Bangla, English, or a mix.
 * Looks at up to the first 200 000 characters.
 */
export declare function detectEncoding(text: string): EncodingGuess;
/** True when a font name belongs to the Bijoy (SutonnyMJ, "…MJ") family. */
export declare function isBijoyFont(name: string): boolean;
