"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.L = void 0;
exports.calendar = calendar;
const L = (ptBR, en, es) => ({
    "pt-BR": ptBR,
    en,
    es,
});
exports.L = L;
const MONTHS = {
    JAN: ["JAN", "ENE"],
    FEV: ["FEB", "FEB"],
    MAR: ["MAR", "MAR"],
    ABR: ["APR", "ABR"],
    MAI: ["MAY", "MAY"],
    JUN: ["JUN", "JUN"],
    JUL: ["JUL", "JUL"],
    AGO: ["AUG", "AGO"],
    SET: ["SEP", "SEP"],
    OUT: ["OCT", "OCT"],
    NOV: ["NOV", "NOV"],
    DEZ: ["DEC", "DIC"],
};
/** Localizes Portuguese abbreviated month names while preserving time and date numbers. */
function calendar(ptBR) {
    let en = ptBR;
    let es = ptBR;
    for (const [source, [english, spanish]] of Object.entries(MONTHS)) {
        const token = new RegExp(`\\b${source}\\b`, "g");
        en = en.replace(token, english);
        es = es.replace(token, spanish);
    }
    return (0, exports.L)(ptBR, en, es);
}
