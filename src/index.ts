export default class RegexToolkit {
  //cleaning & formatting
  static removeSpaces(str: string): string {
    // Remove ALL whitespace (spaces, tabs, newlines)
    return str.replace(/\s+/g, "");
  }

  static removeExtraSpaces(str: string): string {
    // Collapse multiple spaces/tabs/newlines into a single space
    return str.replace(/\s+/g, " ");
  }

  static removeSpecialChars(str: string): string {
    return str.replace(/[^a-zA-Z0-9\s]/g, "");
  }

  static removeLetters(str: string): string {
    return str.replace(/[a-zA-Z]/g, "");
  }

  static removeNumbers(str: string): string {
    return str.replace(/\d/g, "");
  }
  static normalizeWhitespace(str: string): string {
    return str.trim().replace(/\s+/g, " ");
  }

  // validation & checking
  static isNumeric(str: string): boolean {
    let pattern = /^\d+$/g;
    return pattern.test(str);
  }
  static isAlpha(str: string): boolean {
    return /^[a-zA-Z]+$/.test(str);
  }
  static isAlphaNumeric(str: string): boolean {
    return /^\w*$/.test(str);
  }
  static isEmail(str: string): boolean {
    return /^(?!.*\.\.)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      str
    );
  }

  static isPhoneNumber(str: string): boolean {
    return /^[0-9]{10}$/.test(str);
  }

  static isUrl(str: string): boolean {
    return /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/[a-zA-Z0-9]+\.[^\s]{2,}|[a-zA-Z0-9]+\.[^\s]{2,})$/i.test(
      str
    );
  }
  static isHexColor(str: string): boolean {
    return /^#([a-fA-F0-9]{3}|[a-fA-F0-9]{6})$/.test(str);
  }
  static isStrongPassword(str: string): boolean {
    return /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/.test(
      str
    );
  }

  static extractNumbers(str: string): string[] {
    const match = str.match(/\d+(\.\d+)?/g);
    return match ? match : [];
  }
  static extractEmail(str: string): string[] {
    const pattern = /^[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const matches = str.match(pattern);
    return matches ? matches : [];
  }
  static capitalizeWords(str: string): string {
    return str
      .split(" ")
      .map((word) => (word ? word[0]?.toUpperCase() + word.slice(1) : ""))
      .join(" ");
  }
  static capitalizeFirst(str: string): string {
    if (!str) return ""; // handle empty string
    return str[0]?.toUpperCase() + str.slice(1);
  }

  static maskEmail(str: string): string {
    str = str.trim();
    if (!str) return "";
    const atIndex = str.indexOf("@");
    if (atIndex <= 0) return "Invalid Email";
    const local = str.slice(0, 2) + "***";
    const domain = str.slice(atIndex + 1);
    return `${local}@${domain}`;
  }
  static maskPhoneNumber(str: string): string {
    const phone = str.trim();
    if (!phone) return "";
    if (!this.isPhoneNumber(str)) return "Invalid Numbers";
    const masked = "*".repeat(6) + phone.slice(-4);
    return masked;
  }
  static reverseEachWord(str: string) {
    const newStr = str
      .split(" ")
      .map((w) => w.split("").reverse().join(""))
      .join(" ");
    return newStr;
  }
}
