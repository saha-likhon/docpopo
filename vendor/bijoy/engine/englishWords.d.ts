/**
 * Data for the keepEnglish heuristic of bijoy.ts.
 *
 *  - EN_WORDS: ~5000 common English words (base forms; inflections are
 *    recognised by isEnglishWordForm) plus office / computing vocabulary and
 *    brand names that appear inside Bangladeshi office text. One string,
 *    space-separated, lower case, parsed lazily on first use.
 *  - ACRONYMS: upper-case abbreviations common in Bangladeshi documents.
 *  - BN_PAIRS: which Bangla letter pairs occur in real Bangla words (a bit
 *    set over BN_ALPHABET, with ^ = word start and $ = word end), generated
 *    from the ~8400 Bangla strings of messages/bn.json, the research corpus,
 *    ~700 hand-listed frequent Bangla words and the certainly-Bangla tokens of
 *    a 2015 Gazette issue (pairs seen at least twice). A Bijoy token
 *    whose Bangla reading contains a pair outside this set cannot be a Bangla
 *    word, so if it is also an English word it is kept as English.
 */
/** Bijoy token that is first of all a common Bangla word (see BANGLA_FIRST_LIST). */
export declare function isBanglaFirst(token: string): boolean;
/** Upper-case abbreviation in the embedded list (BRAC, NID, PDF...). */
export declare function isKnownAcronym(s: string): boolean;
/**
 * True for an English word or a regular inflection of one (lower case in):
 * -s -es -ies -ed -ied -d -ing -er -ers -est -ly -ily -'s, with doubled
 * final consonants (stopped, running) and a restored silent e (making).
 */
export declare function isEnglishWordForm(lower: string): boolean;
/** ^ = word start, $ = word end, then vowels, consonants, ড় ঢ় য়, signs, kars. */
export declare const BN_ALPHABET = "^$\u0985\u0986\u0987\u0988\u0989\u098A\u098B\u098F\u0990\u0993\u0994\u0995\u0996\u0997\u0998\u0999\u099A\u099B\u099C\u099D\u099E\u099F\u09A0\u09A1\u09A2\u09A3\u09A4\u09A5\u09A6\u09A7\u09A8\u09AA\u09AB\u09AC\u09AD\u09AE\u09AF\u09B0\u09B2\u09B6\u09B7\u09B8\u09B9\u09DC\u09DD\u09DF\u09CE\u0982\u0983\u0981\u09CD\u09BE\u09BF\u09C0\u09C1\u09C2\u09C3\u09C7\u09C8\u09CB\u09CC";
/** Generated bit set (base64), row-major [first][second]. See the notes file for how it was built. */
export declare const BN_PAIRS_B64 = "XO+99/8fAAAAAAAAAAAAAACotPxvgwQACt0b6nVXASAEai3xnygAAAAAAAAAAABIgFBKDS4GAAAAAAAAAAAAAAAACAAAAAAJdEyp3xQMAAAAAQAAAABAAgwwarIUAAAAAAAAAAAA0ECHndtdhX8LgCJiJCbApSRAsLL+Q+BbAACACKAgUCkBAAAIAAC4hAAqIER6IP1aAAAAKjEULCWBCgm1ugmfEgADgFAAAEMAAABACADAIDTQASH2E+BSAiAAEAEAYAgNVECAnQW4FAAAAAAAAEhKAhUQYg0BHiGBjgnXm0DfFwAlhEgJgE9JoAIirC7C/yVAASECAeBfUqiQcruv9nsJVG79/lf4twAAIEBgAlxaCpxTen/XvicAAgCACAi/lkAl1l7NjF9LoEPC7SrCpS3QvfH/N+1XEqiYELuJ8CkBUECI1Qj4lwAqJBYqIXxKAtV66j9nfi2FQpGRngj/EgAAgEAAAEsIAAAAAAAAACRAITF2EeRRAiAAABIIAAABcAAA5U0AgAAAAAASAABAAIQTGhAUACAA3r2//wAA0EL33f//fwBIoX/u/38eACRQAbB2EwkAEui82P+/CQAAEAKo0RwAAACIAJSIBQBAC91b+/cXAQAAABAdCAAAkEDn1f/tZQAIAEDAhm4gAAA=";
/**
 * Could this (precomposed-nukta) Unicode string be a Bangla word? False when
 * it contains a letter pair (or start/end pair) that does not occur in real
 * Bangla text. Characters outside the alphabet (digits, ZWJ) split the word.
 */
export declare function banglaWordPlausible(uni: string): boolean;
