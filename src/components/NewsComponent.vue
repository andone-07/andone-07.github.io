<template>
  <section class="news-container" aria-labelledby="news-title">
    <h2 id="news-title" class="section-title">News</h2>
    <div class="news-content">
      <article
        v-for="item in formattedNews"
        :key="`${item.date}-${item.content}`"
        class="news-item"
      >
        <time class="news-item-time">{{ item.date }}</time>
        <p class="news-item-content">
          <template
            v-for="(part, index) in item.parts"
            :key="`${item.date}-${index}`"
          >
            <a
              v-if="part.href"
              :href="part.href"
              class="news-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong v-if="part.highlight">{{ part.text }}</strong>
              <span v-else>{{ part.text }}</span>
            </a>
            <strong v-else-if="part.highlight">{{ part.text }}</strong>
            <span v-else>{{ part.text }}</span>
          </template>
        </p>
      </article>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { newsItems, type NewsItem } from "@/data/profile";

interface NewsTextPart {
  text: string;
  highlight: boolean;
  href?: string;
}

const formatNewsContent = (item: NewsItem): NewsTextPart[] => {
  const highlights = new Set(item.highlights);
  const links = new Map(item.links?.map((link) => [link.label, link.href]));
  const labels = [...new Set([...highlights, ...links.keys()])]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  if (!labels.length) {
    return [{ text: item.content, highlight: false }];
  }

  const escaped = labels.map((text) =>
    text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const matcher = new RegExp(`(${escaped.join("|")})`, "g");

  return item.content
    .split(matcher)
    .filter(Boolean)
    .map((text) => ({
      text,
      highlight: highlights.has(text),
      href: links.get(text),
    }));
};

const formattedNews = newsItems.map((item) => ({
  ...item,
  parts: formatNewsContent(item),
}));

export default defineComponent({
  name: "NewsComponent",
  setup() {
    return {
      formattedNews,
    };
  },
});
</script>

<style scoped>
.news-container {
  width: min(100%, 1080px);
  margin: 0 auto;
  text-align: left;
  padding-top: clamp(1.2rem, 2vh, 1.8rem);
}

.section-title {
  font-family: "Abhaya Libre", Georgia, serif;
  font-size: var(--font-size-section-title);
  font-weight: 600;
  margin: 0 0 1.2rem;
  color: var(--text-primary);
}

.news-content {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.news-item {
  display: grid;
  grid-template-columns: minmax(4.5rem, 7rem) 1fr;
  gap: clamp(1rem, 2vw, 2rem);
  align-items: start;
}

.news-item-time {
  font-family: "Abhaya Libre", Georgia, serif;
  font-size: var(--font-size-byline);
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
}

.news-item-content {
  margin: 0;
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif;
  font-size: var(--font-size-body);
  color: var(--text-primary);
  line-height: 1.6;
}

strong {
  color: var(--text-primary);
  font-weight: 800;
}

.news-link {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--border-color);
  text-underline-offset: 0.15em;
}

.news-link:hover {
  text-decoration-color: currentColor;
}

.news-link:focus-visible {
  outline: 2px solid var(--highlight-blue);
  outline-offset: 3px;
  border-radius: 2px;
}

@media (max-width: 520px) {
  .news-item {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>
