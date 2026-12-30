/* Modified by ModelPass 0.2.0 from suzhe-graphite-codex 6835daa4bf. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  (function initOfficialQuotaClean() {
    const removeLegacyRail = () => {
      document.querySelectorAll(".cd-rail, .cd-rail-btn").forEach((el) => el.remove());
      if (_rootEl.hasAttribute("data-cd-rail")) _rootEl.removeAttribute("data-cd-rail");
      if (_rootEl.hasAttribute("data-cd-rail-pad")) _rootEl.removeAttribute("data-cd-rail-pad");
    };

    removeLegacyRail();
    _bus.railKick = removeLegacyRail;

    onClean(() => {
      removeLegacyRail();
    });
  })();
