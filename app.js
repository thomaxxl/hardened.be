(() => {
  "use strict";

  const SERVICES = {
    NetSec: {
      category: "Security",
      tone: "security",
      title: "Network Security",
      description:
        "Perimeter and internal network hardening: firewall policy design, zero-trust segmentation, encrypted tunnels, and continuous monitoring to limit lateral movement.",
      points: [
        "Firewall rule reviews, VLAN/zone segmentation, and least-privilege routing",
        "Encrypted site-to-site and remote access tunnels (WireGuard, IPsec, OpenVPN)",
        "TLS posture hardening, DNS filtering, and egress traffic controls"
      ]
    },
    AppSec: {
      category: "Security",
      tone: "security",
      title: "Application Security",
      description:
        "Securing web applications, APIs, and authentication flows against real-world exploit classes before code reaches production.",
      points: [
        "Threat modeling, secure code reviews, and OWASP Top 10 remediation",
        "Authentication, session, RBAC, and API authorization hardening",
        "Dependency hygiene, CSP/security headers, and CI/CD security checks"
      ]
    },
    Audits: {
      category: "Security",
      tone: "security",
      title: "Security Audits",
      description:
        "Independent technical reviews of your infrastructure, configurations, and applications with prioritized, reproducible findings.",
      points: [
        "Configuration & architecture audits across cloud, on-prem, and hybrid stacks",
        "Attack-surface mapping, privilege review, and secret management checks",
        "Actionable remediation roadmap ordered by real operational risk"
      ]
    },
    Linux: {
      category: "Infrastructure",
      tone: "infra",
      title: "Linux Systems",
      description:
        "Hardened, reproducible Linux servers built for longevity, predictable upgrades, and minimal operational overhead.",
      points: [
        "CIS-aligned OS hardening, SSH lockdown, MAC (SELinux/AppArmor), and kernel tuning",
        "Automated provisioning, patching workflows, and backup/recovery verification",
        "Troubleshooting performance bottlenecks, systemd services, and storage"
      ]
    },
    Networking: {
      category: "Infrastructure",
      tone: "infra",
      title: "Networking",
      description:
        "Clean, resilient network architecture for offices, data centers, and multi-site cloud environments.",
      points: [
        "Routing, switching, VLAN design, and high-availability failover",
        "Reverse proxies, load balancing, DNS architecture, and IPv6 readiness",
        "Traffic diagnostics, latency profiling, and clean network documentation"
      ]
    },
    Virtualization: {
      category: "Infrastructure",
      tone: "infra",
      title: "Virtualization",
      description:
        "Isolated compute platforms using modern hypervisors and containers with strong host boundaries and repeatable deployments.",
      points: [
        "KVM/QEMU, Proxmox, and hypervisor cluster design & workload isolation",
        "Hardened container runtimes, rootless deployments, and resource quotas",
        "Snapshot strategies, live migration planning, and disaster recovery drills"
      ]
    },
    Python: {
      category: "Development",
      tone: "dev",
      title: "Python",
      description:
        "Maintainable backend services, APIs, automation tooling, and security utilities built with modern Python.",
      points: [
        "REST/async APIs, data pipelines, and internal platform tooling",
        "Infrastructure automation, monitoring integrations, and CLI utilities",
        "Clean test suites, type checking, and secure dependency management"
      ]
    },
    ReactJS: {
      category: "Development",
      tone: "dev",
      title: "ReactJS",
      description:
        "Fast, accessible web interfaces and dashboards with lean bundles and safe client-side state handling.",
      points: [
        "Modern component architectures with strict performance budgets",
        "XSS-safe rendering, token/session hygiene, and API integration",
        "Refactoring legacy React apps for speed, clarity, and maintainability"
      ]
    },
    CPP: {
      category: "Development",
      tone: "dev",
      title: "C / C++",
      description:
        "Low-level, performance-critical software engineered with defensive memory practices and rigorous tooling.",
      points: [
        "Systems services, network utilities, and performance-sensitive components",
        "Static analysis, sanitizers (ASan/UBSan), and fuzz-testing integration",
        "Hardened compiler flags, clean interfaces, and safe native integrations"
      ]
    }
  };

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link[data-nav]"));
  const serviceLinks = Array.from(document.querySelectorAll(".service-item[data-service]"));

  const detailPanel = document.getElementById("service-detail-panel");
  const detailCategory = document.getElementById("detail-category");
  const detailHash = document.getElementById("detail-hash");
  const detailTitle = document.getElementById("detail-title");
  const detailDesc = document.getElementById("detail-desc");
  const detailPoints = document.getElementById("detail-points");
  const detailDiscussBtn = document.getElementById("detail-discuss-btn");

  const contactForm = document.getElementById("contact-form");
  const topicInput = document.getElementById("contact-topic");
  const messageInput = document.getElementById("contact-message");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit");
  const yearEl = document.getElementById("copyright-year");

  let activeServiceKey = "NetSec";

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header elevation on scroll
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  // Mobile nav drawer
  const closeNav = () => {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  // Render active service into the interactive detail panel
  const selectService = (key, { scrollToPanel = false } = {}) => {
    const svc = SERVICES[key];
    if (!svc || !detailPanel) return;

    activeServiceKey = key;
    detailPanel.dataset.tone = svc.tone;
    detailCategory.textContent = svc.category;
    detailHash.textContent = "#" + key;
    detailTitle.textContent = svc.title;
    detailDesc.textContent = svc.description;

    detailPoints.textContent = "";
    for (const point of svc.points) {
      const li = document.createElement("li");
      li.textContent = point;
      detailPoints.appendChild(li);
    }

    detailDiscussBtn.textContent = "Discuss " + svc.title;

    for (const link of serviceLinks) {
      const isCurrent = link.dataset.service === key;
      link.classList.toggle("is-active", isCurrent);
      link.setAttribute("aria-selected", String(isCurrent));
    }

    if (scrollToPanel) {
      detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  for (const link of serviceLinks) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const key = link.dataset.service;
      if (!key) return;
      if (window.location.hash !== "#" + key) {
        history.replaceState(null, "", "#" + key);
      }
      selectService(key, { scrollToPanel: window.innerWidth <= 960 });
    });
  }

  if (detailDiscussBtn) {
    detailDiscussBtn.addEventListener("click", () => {
      const svc = SERVICES[activeServiceKey];
      if (svc && topicInput) {
        topicInput.value = svc.category + " — " + svc.title;
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      if (messageInput) {
        setTimeout(() => messageInput.focus({ preventScroll: true }), 350);
      }
    });
  }

  // Hash-based SPA routing for direct links (e.g. /#Linux, /#AppSec, /#about)
  const applyHash = () => {
    const hash = window.location.hash.replace(/^#\/?/, "");
    if (hash && SERVICES[hash]) {
      selectService(hash);
      const servicesEl = document.getElementById("services");
      if (servicesEl) {
        servicesEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  window.addEventListener("hashchange", applyHash);
  selectService("NetSec");
  applyHash();

  // Highlight active navigation link based on scroll position
  const sections = ["top", "services", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        for (const link of navLinks) {
          link.classList.toggle("is-active", link.dataset.nav === id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4] }
    );
    for (const section of sections) observer.observe(section);
  }

  // Contact form UI validation + optional future static endpoint support
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      formStatus.className = "form-status";

      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const honeypot = String(data.get("_gotcha") || "").trim();

      if (honeypot) return;

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in your name, email, and message.";
        formStatus.classList.add("is-error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("is-error");
        return;
      }

      const endpoint = (contactForm.dataset.endpoint || "").trim();
      if (!endpoint) {
        formStatus.textContent =
          "Message validated — contact endpoint is not configured yet (set data-endpoint on #contact-form to activate submissions).";
        formStatus.classList.add("is-success");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            topic: String(data.get("topic") || "").trim(),
            message
          })
        });

        if (!response.ok) throw new Error("Request failed");

        contactForm.reset();
        formStatus.textContent = "Thanks! Your message has been sent. We will get back to you shortly.";
        formStatus.classList.add("is-success");
      } catch (_err) {
        formStatus.textContent = "Unable to send right now. Please try again in a moment.";
        formStatus.classList.add("is-error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    });
  }
})();
