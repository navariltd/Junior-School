(() => {
  const DEFAULT_LOGO = "/assets/nl_school/images/junior-school.svg";

  function getActiveCustomLogo() {
    const app = (frappe.boot?.app_data || []).find(
      (row) => row.app_name === "nl_school",
    );
    const logo = app?.app_logo_url;
    if (!logo || logo === DEFAULT_LOGO) return null;
    return logo;
  }

  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!img || img.tagName !== "IMG") return;
      if (img.dataset.nlSchoolFallbackApplied === "1") return;

      const customLogo = getActiveCustomLogo();
      if (!customLogo) return;

      const srcAttr = img.getAttribute("src") || "";
      if (srcAttr === customLogo || img.src.endsWith(customLogo)) {
        img.dataset.nlSchoolFallbackApplied = "1";
        img.src = DEFAULT_LOGO;
      }
    },
    true,
  );
})();
