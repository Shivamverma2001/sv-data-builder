export function ensureHeaderFooterDefaults() {
  if (typeof window !== "undefined") {
    if (!localStorage.getItem("slideHeader")) {
      localStorage.setItem(
        "slideHeader",
        JSON.stringify({
          left: "Valuefy",
          right: "Portfolio Valuation\nQ1 2024\nUSD",
          logo: ""
        })
      );
    }
    if (!localStorage.getItem("slideFooter")) {
      localStorage.setItem(
        "slideFooter",
        JSON.stringify({
          left: "Confidential - For Internal Use Only",
          right: "Page {page} of {total}"
        })
      );
    }
  }
}
