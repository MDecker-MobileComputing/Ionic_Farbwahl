export class Farbe {

    /**
     * Erstellt ein neues Farbobjekt.
     *
     * @param hexcode RGB-Farbcode als Hex-String, z.B. `#f04c0a`
     *
     * @param farbname Name der Farbe, den der Benutzer selbst vergeben hat, z.B. "himmelblau"
     *                 oder "Hintergrundfarbe für neue Homepage".
     */
    constructor( public hexcode  : string,
                 public farbname : string ) {}
}
