<template>
  <header ref="header" class="site-header">
    <div class="left-section">
      <a class="name" href="#about" @click="setActiveSection('about')">
        Jiawen Zhu
      </a>
    </div>
    <nav class="right-section" aria-label="Primary navigation">
      <div class="breadcrumb">
        <a
          v-for="item in navItems"
          :key="item.id"
          :class="{ active: activeSection === item.id }"
          :href="`#${item.id}`"
          :aria-current="activeSection === item.id ? 'location' : undefined"
          @click="setActiveSection(item.id)"
          >{{ item.label }}</a
        >
      </div>
      <div class="actions">
        <button
          class="btn-theme"
          type="button"
          :aria-label="themeLabel"
          @click="toggleTheme"
        >
          <img
            :src="themeIcon"
            class="theme-icon monochrome-icon"
            alt=""
            aria-hidden="true"
          />
        </button>
      </div>
    </nav>
  </header>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, onUnmounted, ref } from "vue";
import darkIcon from "@/assets/icons/dark.svg";
import lightIcon from "@/assets/icons/light.svg";
import { navItems, type SectionId } from "@/data/profile";

export default defineComponent({
  name: "PageHead",
  setup() {
    const header = ref<HTMLElement | null>(null);
    const activeSection = ref<SectionId>("about");
    const isDarkTheme = ref(false);
    let pendingSection: SectionId | null = null;
    let animationFrame = 0;
    let settleTimer: number | undefined;
    let headerObserver: ResizeObserver | undefined;

    const applyTheme = () => {
      document.documentElement.classList.toggle(
        "dark-theme",
        isDarkTheme.value
      );
      try {
        localStorage.setItem("theme", isDarkTheme.value ? "dark" : "light");
      } catch {
        // Theme switching still works when browser storage is unavailable.
      }
    };

    const toggleTheme = () => {
      isDarkTheme.value = !isDarkTheme.value;
      applyTheme();
    };

    const checkScroll = () => {
      if (pendingSection) return;

      const sections = navItems.flatMap(({ id }) => {
        const element = document.getElementById(id);
        return element ? [{ id, element }] : [];
      });
      if (!sections.length) return;

      const page = document.documentElement;
      if (
        window.scrollY > 0 &&
        window.scrollY + page.clientHeight >= page.scrollHeight - 1
      ) {
        activeSection.value = sections[sections.length - 1].id;
        return;
      }

      const headerBottom = header.value?.getBoundingClientRect().bottom ?? 0;
      let currentSection = sections[0].id;
      for (const { id, element } of sections) {
        // Use the same offset as native anchor scrolling at every breakpoint.
        const anchorOffset =
          Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
        const sectionTop = element.getBoundingClientRect().top;
        if (sectionTop > Math.max(headerBottom, anchorOffset) + 1) break;
        currentSection = id;
      }
      activeSection.value = currentSection;
    };

    const updateAfterScrollSettles = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        pendingSection = null;
        checkScroll();
      }, 150);
    };

    const setActiveSection = (section: SectionId) => {
      activeSection.value = section;
      pendingSection = section;
      updateAfterScrollSettles();
    };

    const onScroll = () => {
      if (pendingSection) updateAfterScrollSettles();
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        checkScroll();
      });
    };

    const onResize = () => {
      window.clearTimeout(settleTimer);
      pendingSection = null;
      onScroll();
    };

    const onHashChange = () => {
      const section = navItems.find(({ id }) => `#${id}` === location.hash);
      if (section) setActiveSection(section.id);
      else onResize();
    };

    onMounted(() => {
      // index.html restores the saved theme before the first paint.
      isDarkTheme.value =
        document.documentElement.classList.contains("dark-theme");
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      window.addEventListener("hashchange", onHashChange);
      headerObserver = new ResizeObserver(onResize);
      if (header.value) headerObserver.observe(header.value);
      checkScroll();
    });

    onUnmounted(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", onHashChange);
      headerObserver?.disconnect();
      window.clearTimeout(settleTimer);
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    });

    const themeIcon = computed(() =>
      isDarkTheme.value ? lightIcon : darkIcon
    );
    const themeLabel = computed(() =>
      isDarkTheme.value ? "Switch to light theme" : "Switch to dark theme"
    );

    return {
      activeSection,
      header,
      navItems,
      setActiveSection,
      themeIcon,
      themeLabel,
      toggleTheme,
    };
  },
});
</script>

<style scoped>
.site-header {
  width: 100%;
  height: 100%;
  padding: 0 clamp(1rem, 3vw, 3rem);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: var(--bg-primary);
  box-sizing: border-box;
}

.left-section {
  font-size: var(--font-size-brand);
  font-weight: 400;
  font-family: "Carattere", "Yaldevi", cursive;
  line-height: 1;
}

.name {
  color: var(--text-primary);
  text-decoration: none;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 1.5vw;
}

.breadcrumb {
  font-family: "Inter", sans-serif;
  display: flex;
  gap: clamp(0.75rem, 1.5vw, 1.3rem);
  font-size: var(--font-size-navigation);
}

.breadcrumb a {
  text-decoration: none;
  color: var(--text-muted);
  position: relative;
  transition: color 0.2s ease;
  font-weight: 400;
}

.breadcrumb a.active,
.breadcrumb a:hover {
  color: var(--text-primary);
  font-weight: 500;
}

.breadcrumb a:not(:last-child):after {
  content: " / ";
  right: calc(clamp(0.75rem, 1.5vw, 1.3rem) / -1.6);
  position: absolute;
  color: var(--text-muted);
}

.actions {
  display: flex;
  gap: 10px;
}

.btn-theme {
  background-color: var(--theme-button-bg);
  cursor: pointer;
  border: 1px solid var(--theme-button-border);
  border-radius: 6px;
  display: grid;
  place-items: center;
  height: 2rem;
  width: 2rem;
  transition: background-color 0.2s ease;
}

.btn-theme:hover {
  background-color: var(--button-hover-bg);
}

.theme-icon {
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
}

@media (max-width: 640px) {
  .site-header {
    padding: 0 1rem;
  }

  .breadcrumb {
    gap: 0.75rem;
  }

  .breadcrumb a:not(:last-child):after {
    right: -0.5rem;
  }
}
</style>
