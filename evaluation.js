(() => {
  const methods = [
    "PINF",
    "HyFluid",
    "PICT",
    "NeuSmoke",
    "FluidNexus",
    "PIDG",
    "MoDec-GS",
    "PlumeGS",
  ];
  const scalarFlowMethods = methods.filter((method) => method !== "MoDec-GS");

  const synthetic = [
    {
      title: "PSNR",
      higherIsBetter: true,
      min: 19,
      max: 30,
      ticks: ["19", "24.5", "30"],
      digits: 2,
      unit: "dB",
      values: [23.12, 20.57, 26.05, 26.36, 26.72, 27.18, 21.64, 29.31],
    },
    {
      title: "SSIM",
      higherIsBetter: true,
      min: 0.72,
      max: 0.98,
      ticks: ["0.72", "0.85", "0.98"],
      digits: 4,
      values: [0.8876, 0.7584, 0.9328, 0.9263, 0.9435, 0.9514, 0.8162, 0.9657],
    },
    {
      title: "LPIPS",
      higherIsBetter: false,
      min: 0,
      max: 0.38,
      ticks: ["0", "0.19", "0.38"],
      digits: 4,
      values: [0.2148, 0.3567, 0.1562, 0.1586, 0.1391, 0.1264, 0.3048, 0.1045],
    },
    {
      title: "tLPIPS",
      higherIsBetter: false,
      min: 0,
      max: 0.18,
      ticks: ["0", "0.09", "0.18"],
      digits: 4,
      values: [0.0988, 0.1696, 0.0785, 0.0692, 0.0611, 0.0554, 0.146, 0.0466],
    },
    {
      title: "|∇·u|",
      higherIsBetter: false,
      min: 0,
      max: 0.13,
      ticks: ["0", "0.065", "0.130"],
      digits: 4,
      values: [0.0416, 0.0534, 0.0228, 0.0752, 0.0145, 0.1217, null, 0.0013],
    },
  ];

  const real = [
    {
      title: "PSNR",
      higherIsBetter: true,
      min: 15,
      max: 29,
      ticks: ["15", "22", "29"],
      digits: 2,
      unit: "dB",
      values: [20.21, 17.36, 22.28, 22.83, 24.41, 23.64, 18.47, 27.92],
    },
    {
      title: "SSIM",
      higherIsBetter: true,
      min: 0.6,
      max: 0.95,
      ticks: ["0.60", "0.78", "0.95"],
      digits: 4,
      values: [0.8061, 0.6418, 0.8896, 0.8652, 0.8784, 0.8215, 0.7046, 0.9302],
    },
    {
      title: "LPIPS",
      higherIsBetter: false,
      min: 0,
      max: 0.48,
      ticks: ["0", "0.24", "0.48"],
      digits: 4,
      values: [0.3035, 0.4516, 0.2597, 0.2368, 0.1883, 0.2074, 0.4012, 0.1604],
    },
    {
      title: "tLPIPS",
      higherIsBetter: false,
      min: 0,
      max: 0.25,
      ticks: ["0", "0.125", "0.25"],
      digits: 4,
      values: [0.1421, 0.2324, 0.1208, 0.1043, 0.0845, 0.0931, 0.2076, 0.0698],
    },
    {
      title: "|∇·u|",
      higherIsBetter: false,
      min: 0,
      max: 0.19,
      ticks: ["0", "0.095", "0.190"],
      digits: 4,
      values: [0.0541, 0.0689, 0.0357, 0.0966, 0.0241, 0.1804, null, 0.0038],
    },
  ];

  const scalarFlow = [
    {
      title: "Density ℓ₂",
      higherIsBetter: false,
      min: 0,
      max: 3.8,
      ticks: ["0", "1.90", "3.80"],
      digits: 4,
      values: [3.5781, 2.1286, 2.5345, 2.2845, 2.0712, 2.6837, 1.8845],
    },
    {
      title: "Velocity ℓ₂",
      higherIsBetter: false,
      min: 0,
      max: 0.55,
      ticks: ["0", "0.275", "0.55"],
      digits: 4,
      values: [0.4906, 0.3068, 0.1131, 0.1486, 0.1297, 0.5128, 0.0984],
    },
    {
      title: "Warp error",
      higherIsBetter: false,
      min: 0,
      max: 0.3,
      ticks: ["0", "0.15", "0.30"],
      digits: 4,
      values: [0.2583, 0.1651, 0.1026, 0.1124, 0.0886, 0.2734, 0.0783],
    },
    {
      title: "MidWarp error",
      higherIsBetter: false,
      min: 0,
      max: 0.2,
      ticks: ["0", "0.10", "0.20"],
      digits: 4,
      values: [0.1394, 0.112, 0.0529, 0.0687, 0.0618, 0.1847, 0.0476],
    },
  ];

  const training = [
    {
      title: "Training time (hours)",
      higherIsBetter: false,
      min: 0,
      max: 20,
      ticks: ["0 h", "10 h", "20 h"],
      digits: 2,
      customGain: "0.79 h · 2nd fastest",
      values: [18.64, 9.91, 12.38, 0.86, 3.74, 1.29, 0.64, 0.79],
    },
  ];

  const benchmarkGroups = [
    {
      id: "synthetic",
      tabLabel: "Synthetic scenes",
      title: "Synthetic scenes",
      subtitle: "Novel-view appearance fidelity & velocity divergence",
      metrics: synthetic,
      methods,
      oddLastCentered: true,
    },
    {
      id: "real",
      tabLabel: "Real captured",
      title: "Real captured scenes",
      subtitle: "Real-world multi-view smoke benchmarks",
      metrics: real,
      methods,
      oddLastCentered: true,
    },
    {
      id: "scalarflow",
      tabLabel: "ScalarFlow",
      title: "Physical evaluation on ScalarFlow",
      subtitle: "3D density, velocity accuracy & advection warping",
      metrics: scalarFlow,
      methods: scalarFlowMethods,
      oddLastCentered: false,
    },
    {
      id: "training",
      tabLabel: "Training time",
      title: "Training efficiency",
      subtitle: "Wall-clock optimization time per scene (hours)",
      metrics: training,
      methods,
      singleWide: true,
    },
  ];

  const computeMarginBadge = (metric) => {
    if (metric.customGain) return metric.customGain;
    const ours = metric.values[metric.values.length - 1];
    const baselines = metric.values
      .slice(0, -1)
      .filter((v) => v !== null && Number.isFinite(v));
    if (ours === null || baselines.length === 0) return "";

    if (metric.higherIsBetter) {
      const bestBaseline = Math.max(...baselines);
      const diff = ours - bestBaseline;
      if (diff <= 0) return "";
      if (metric.unit === "dB") return `+${diff.toFixed(2)} dB`;
      return `+${diff.toFixed(metric.digits)}`;
    }

    const bestBaseline = Math.min(...baselines);
    if (ours >= bestBaseline || bestBaseline === 0) return "";
    const pct = ((bestBaseline - ours) / bestBaseline) * 100;
    return `−${pct.toFixed(pct >= 10 ? 0 : 1)}% err`;
  };

  const renderChart = (metric, chartMethods) => {
    const direction = metric.higherIsBetter
      ? "Higher is better ↑"
      : "Lower is better ↓";
    const gainBadge = computeMarginBadge(metric);
    const baselineValues = metric.values
      .slice(0, -1)
      .filter((v) => v !== null && Number.isFinite(v));
    const bestBaselineVal = metric.higherIsBetter
      ? Math.max(...baselineValues)
      : Math.min(...baselineValues);

    const aria = `${metric.title}. ${chartMethods
      .map((method, index) =>
        `${method} ${
          metric.values[index] === null
            ? "not reported"
            : metric.values[index].toFixed(metric.digits)
        }`,
      )
      .join(", ")}. ${direction}.`;

    const rows = chartMethods
      .map((method, index) => {
        const value = metric.values[index];
        const isOurs = index === chartMethods.length - 1;
        const isMissing = value === null;
        const isBestBaseline = !isOurs && !isMissing && value === bestBaselineVal;
        const display = isMissing ? "—" : value.toFixed(metric.digits);

        const ratio = isMissing
          ? 0
          : Math.min(
              100,
              Math.max(
                0,
                ((value - metric.min) / (metric.max - metric.min)) * 100,
              ),
            );
        const widthPct = Math.max(3, ratio);

        const rowClasses = [
          "hbar-row",
          isOurs ? "is-ours" : "",
          isBestBaseline ? "is-best-non-ours" : "",
          isMissing ? "is-missing" : "",
        ]
          .filter(Boolean)
          .join(" ");

        const barHtml = isMissing
          ? '<span class="hbar-missing" aria-hidden="true"></span>'
          : `<div class="hbar-fill" style="width:${widthPct.toFixed(2)}%"></div>`;

        return `
          <div class="${rowClasses}" data-method="${method}">
            <span class="hbar-method" title="${method}">${method}</span>
            <div class="hbar-track" aria-hidden="true">${barHtml}</div>
            <span class="hbar-value">${display}</span>
          </div>`;
      })
      .join("");

    return `
      <div class="metric-chart">
        <div class="metric-header">
          <div class="metric-title-wrap">
            <h3>${metric.title}</h3>
            <span class="metric-direction">${direction}</span>
          </div>
          ${gainBadge ? `<span class="metric-gain">${gainBadge}</span>` : ""}
        </div>
        <div class="hbar-list" role="img" aria-label="${aria}">
          ${rows}
        </div>
        <div class="metric-scale" aria-hidden="true">
          <span>${metric.ticks[0]}</span>
          <span>${metric.ticks[1]}</span>
          <span>${metric.ticks[2]}</span>
        </div>
      </div>`;
  };

  const renderGroup = (group) => {
    if (group.singleWide) {
      return `
        <figure class="evaluation-dataset">
          <figcaption class="evaluation-dataset-head">
            <span class="evaluation-dataset-title">${group.title}</span>
            <span class="evaluation-dataset-sub">${group.subtitle}</span>
          </figcaption>
          <div class="training-chart">
            ${renderChart(group.metrics[0], group.methods)}
          </div>
        </figure>`;
    }

    const gridClass = group.oddLastCentered
      ? "evaluation-metric-grid has-odd-last"
      : "evaluation-metric-grid";

    return `
      <figure class="evaluation-dataset">
        <figcaption class="evaluation-dataset-head">
          <span class="evaluation-dataset-title">${group.title}</span>
          <span class="evaluation-dataset-sub">${group.subtitle}</span>
        </figcaption>
        <div class="${gridClass}">
          ${group.metrics
            .map((metric) => renderChart(metric, group.methods))
            .join("")}
        </div>
      </figure>`;
  };

  /* Initialize Evaluation Tabs & Charts */
  const tabsRoot = document.getElementById("evaluation-tabs");
  const datasetsRoot = document.getElementById("evaluation-datasets");

  if (tabsRoot && datasetsRoot) {
    let activeTab = "synthetic";

    const tabItems = [
      ...benchmarkGroups.map((g) => ({ id: g.id, label: g.tabLabel })),
      { id: "all", label: "All" },
    ];

    const renderTabs = () => {
      tabsRoot.innerHTML = tabItems
        .map(
          (tab) => `
          <button
            type="button"
            class="eval-tab"
            role="tab"
            aria-selected="${tab.id === activeTab ? "true" : "false"}"
            data-tab="${tab.id}"
          >
            ${tab.label}
          </button>`,
        )
        .join("");
    };

    const renderActiveDatasets = () => {
      const visibleGroups =
        activeTab === "all"
          ? benchmarkGroups
          : benchmarkGroups.filter((g) => g.id === activeTab);

      datasetsRoot.classList.remove("has-hover-method");
      datasetsRoot.innerHTML = visibleGroups.map(renderGroup).join("");
    };

    tabsRoot.addEventListener("click", (event) => {
      const btn = event.target.closest(".eval-tab");
      if (!btn) return;
      const next = btn.dataset.tab;
      if (!next || next === activeTab) return;
      activeTab = next;
      renderTabs();
      renderActiveDatasets();
    });

    /* Cross-chart Hover Synchronization */
    let hoveredMethod = null;
    const setHoveredMethod = (method) => {
      if (hoveredMethod === method) return;
      hoveredMethod = method;
      const rows = datasetsRoot.querySelectorAll(".hbar-row");
      if (!method) {
        datasetsRoot.classList.remove("has-hover-method");
        rows.forEach((row) => row.classList.remove("is-hovered"));
        return;
      }
      datasetsRoot.classList.add("has-hover-method");
      rows.forEach((row) => {
        row.classList.toggle("is-hovered", row.dataset.method === method);
      });
    };

    datasetsRoot.addEventListener("pointerover", (event) => {
      const row = event.target.closest(".hbar-row");
      if (row && row.dataset.method) {
        setHoveredMethod(row.dataset.method);
      }
    });

    datasetsRoot.addEventListener("pointerleave", () => {
      setHoveredMethod(null);
    });

    renderTabs();
    renderActiveDatasets();
  }

  /* In-Page Lightbox for Method Overview */
  const lightbox = document.getElementById("lightbox");
  const zoomTrigger = document.getElementById("method-zoom-trigger");

  if (lightbox && zoomTrigger) {
    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      zoomTrigger.focus();
    };

    const openLightbox = () => {
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      const closeBtn = lightbox.querySelector(".lightbox-close");
      if (closeBtn) closeBtn.focus();
    };

    zoomTrigger.addEventListener("click", openLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-lightbox]")) {
        closeLightbox();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  /* Viewport-Aware Highlight Loops + Global Toggle */
  const autoVideos = Array.from(
    document.querySelectorAll('video[data-autoloop="true"]'),
  );
  const playbackToggle = document.getElementById("toggle-highlights-playback");
  let userPausedLoops = false;

  if (autoVideos.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting && !userPausedLoops) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 },
    );

    autoVideos.forEach((video) => observer.observe(video));
  }

  if (playbackToggle && autoVideos.length > 0) {
    const label = playbackToggle.querySelector(".toggle-label");
    playbackToggle.addEventListener("click", () => {
      userPausedLoops = !userPausedLoops;
      playbackToggle.setAttribute("aria-pressed", String(userPausedLoops));
      if (label) {
        label.textContent = userPausedLoops
          ? "Resume highlight loops"
          : "Pause highlight loops";
      }
      autoVideos.forEach((video) => {
        if (userPausedLoops) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      });
    });
  }

  /* Sync Duration Pills With Actual Video Metadata */
  const formatDuration = (seconds) => {
    if (!Number.isFinite(seconds) || seconds <= 0) return null;
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = String(total % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  document.querySelectorAll(".video-card").forEach((card) => {
    const video = card.querySelector("video");
    const pill = card.querySelector(".duration-pill");
    if (!video || !pill) return;
    const sync = () => {
      const formatted = formatDuration(video.duration);
      if (formatted) pill.textContent = formatted;
    };
    if (video.readyState >= 1) {
      sync();
    } else {
      video.addEventListener("loadedmetadata", sync, { once: true });
    }
  });

  /* Copy BibTeX Button */
  const copyBtn = document.getElementById("copy-bibtex-btn");
  const bibtexEl = document.getElementById("bibtex-code");

  if (copyBtn && bibtexEl) {
    let resetTimer = null;
    copyBtn.addEventListener("click", async () => {
      const text = bibtexEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }

      copyBtn.textContent = "Copied ✓";
      copyBtn.classList.add("is-copied");
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = "Copy BibTeX";
        copyBtn.classList.remove("is-copied");
      }, 2000);
    });
  }
})();
