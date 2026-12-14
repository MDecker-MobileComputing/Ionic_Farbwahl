import {
  Storage
} from "./chunk-3XSRUJM3.js";
import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-XT3BO2EK.js";

// src/app/farbe.ts
var Farbe = class {
  /**
   * Erstellt ein neues Farbobjekt.
   *
   * @param hexcode RGB-Farbcode als Hex-String, z.B. `#f04c0a`
   *
   * @param farbname Name der Farbe, den der Benutzer selbst vergeben hat, z.B. "himmelblau"
   *                 oder "Hintergrundfarbe für neue Homepage".
   */
  constructor(hexcode, farbname) {
    this.hexcode = hexcode;
    this.farbname = farbname;
  }
};

// src/app/speicher.service.ts
var _SpeicherService = class _SpeicherService {
  /**
   * Konstruktor für *Dependency Injection*.
   */
  constructor(storage) {
    this.storage = storage;
    this.storage.create();
  }
  /**
   * Methode zum Speichern eines Farbcodes.
   *
   * @param farbcode  Farbcode als Hex-String, der gespeichert werden soll,
   *                  z.B. `#f04c0a`.
   *
   * @param farbname  Vom Benutzer der Farbe gegebener Name, z.B. "himmelblau"
   *                  oder "Hintergrundfarbe für neue Homepage".
   *
   * @return  Anzahl der Farbcodes, die jetzt gespeichert ist.
   */
  async speichereFarbcode(farbe) {
    await this.storage.set(farbe.hexcode, farbe.farbname);
    const anzahlFarben = await this.getAnzahlGespeicherteFarben();
    return anzahlFarben;
  }
  /**
   * Abfrage, ob bestimmter Farbcode schon gespeichert ist.
   *
   * @param farbcode  Farbcode, für den nachgeschaut werden soll,
   *                  ob er schon gespeichert ist.
   *
   * @return  Wenn der Farbcode schon gespeichert ist, dann wird
   *          der Name zurückgegeben; ist der Farbcode noch nicht
   *          gespeichert wird ein leerer String (aber nie null!)
   *          zurückgegeben.
   */
  async istFarbeSchonGespeichert(farbcode) {
    const nameFuerFarbcode = await this.storage.get(farbcode);
    console.log(`nameFarbcode=${nameFuerFarbcode}`);
    if (nameFuerFarbcode === null) {
      return "";
    }
    return nameFuerFarbcode;
  }
  /**
   * Methode liefert alle Farbobjekte zurück.
   *
   * @return  Promise auf einen Array von Farbobjekten. Die Farbojekte
   *          haben die beiden Attribute `farbcode` und `farbname`.
   */
  async holeAlleFarbcodes() {
    const ergebnisArray = [];
    await this.storage.forEach((farbname, farbschluessel) => {
      const farbe = new Farbe(farbschluessel, farbname);
      ergebnisArray.push(farbe);
    });
    ergebnisArray.sort((farbe1, farbe2) => {
      let farbname1 = farbe1.farbname;
      let farbname2 = farbe2.farbname;
      if (farbname1 < farbname2) {
        return -1;
      }
      if (farbname1 > farbname2) {
        return 1;
      }
      return 0;
    });
    return ergebnisArray;
  }
  /**
   * Getter für Gesamtanzahl der gespeicherten Farben.
   *
   * @return  Anzahl der aktuell gespeicherten Farben.
   */
  async getAnzahlGespeicherteFarben() {
    const anzahl = await this.storage.length();
    return anzahl;
  }
};
_SpeicherService.\u0275fac = function SpeicherService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _SpeicherService)(\u0275\u0275inject(Storage));
};
_SpeicherService.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SpeicherService, factory: _SpeicherService.\u0275fac, providedIn: "root" });
var SpeicherService = _SpeicherService;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SpeicherService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: Storage }], null);
})();

export {
  Farbe,
  SpeicherService
};
//# debugId=c2c79512-d56e-51c5-b9bb-8906d30a5848
//# sourceMappingURL=chunk-DYSRTRSY.js.map
