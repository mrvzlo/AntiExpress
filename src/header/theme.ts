import { Notifier } from "../models/notifier";

const themes: string[] = ["light", "dark", "cloudy", "snowy"];
const icons: string[] = ["fa-solid fa-sun", "fa-solid fa-moon", "fa-solid fa-cloud-rain", "fa-solid fa-snowflake"];

class Theme extends Notifier {
  private theme = 0;

  constructor() {
    super();
    const saved = Number(localStorage.getItem("theme"));
    if (saved >= 0 && saved < themes.length) this.theme = saved;
  }

  getTheme = () => themes[this.theme];
  getIcon = () => icons[this.theme];
  change = () => {
    this.theme++;
    this.theme %= themes.length;
    localStorage.setItem("theme", this.theme + "");
    this.notify();
  };
}

export const siteTheme = new Theme();
