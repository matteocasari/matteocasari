// Sistemi costruttivi (Light Steel Frame e Isotex): src/data/contenuti/sistemi.json, modificabile dal pannello (/admin).
import type { Block } from "./servizi";
import dati from "./contenuti/sistemi.json";
import { blocco, conId, senzaVuoti } from "../lib/contenuti";

export const lsf: Block[] = conId(senzaVuoti(dati.lsf ?? [])).map(blocco) as Block[];
export const isotex: Block[] = conId(senzaVuoti(dati.isotex ?? [])).map(blocco) as Block[];
