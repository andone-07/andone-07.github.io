<template>
  <section class="publication-container" aria-labelledby="publication-title">
    <h2 id="publication-title" class="section-title">Publications</h2>
    <p class="publication-note">* Corresponding author</p>
    <div class="publication-content">
      <article
        v-for="publication in publications"
        :key="publication.title"
        class="publication-item"
      >
        <figure class="publication-image">
          <a
            :href="publication.paperHref"
            :aria-label="`Read ${publication.title}`"
            class="publication-image-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              :src="publication.image"
              :srcset="publication.imageSrcset"
              sizes="(max-width: 400px) calc(100vw - 2rem), (max-width: 760px) 92vw, 23rem"
              :alt="`${publication.title} thumbnail`"
              :width="publication.imageWidth"
              :height="publication.imageHeight"
              loading="lazy"
              decoding="async"
            />
          </a>
        </figure>
        <div class="publication-info">
          <h3 class="pub-title">
            <a
              :href="publication.paperHref"
              class="pub-title-link"
              target="_blank"
              rel="noopener noreferrer"
              >{{ publication.title }}</a
            >
          </h3>
          <p class="pub-authors">
            <template
              v-for="(author, index) in publication.authors"
              :key="author"
            >
              <span
                class="pub-author"
                :class="{ 'author-myself': isHighlighted(publication, author) }"
              >
                <span>{{ author }}</span>
                <sup
                  v-if="isCorrespondingAuthor(publication, author)"
                  class="corresponding-author-mark"
                  aria-label="corresponding author"
                  >*</sup
                >
              </span>
              <span v-if="index < publication.authors.length - 1">, </span>
            </template>
          </p>
          <p class="pub-venue">
            <span class="venue-tag">{{ publication.venueTag }}</span>
            <span class="venue-detail">
              {{ publication.venue }}, {{ publication.year }}
            </span>
          </p>
          <div class="pub-links" aria-label="Publication resources">
            <component
              :is="link.href ? 'a' : 'span'"
              v-for="link in publication.links"
              :key="link.label"
              :href="link.href"
              :target="link.href ? '_blank' : undefined"
              :rel="link.href ? 'noopener noreferrer' : undefined"
              :class="['link-item', { disabled: !link.href }]"
              :aria-disabled="!link.href"
            >
              [
              <img
                :src="link.icon"
                class="link-icon"
                :class="{ 'monochrome-icon': link.label === 'Code' }"
                alt=""
                aria-hidden="true"
              />
              {{ link.label }} ]
            </component>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { publications, type Publication } from "@/data/profile";

const isHighlighted = (publication: Publication, author: string) =>
  publication.highlightedAuthors.includes(author);

const isCorrespondingAuthor = (publication: Publication, author: string) =>
  publication.correspondingAuthors.includes(author);

export default defineComponent({
  name: "PublicationComponent",
  setup() {
    return {
      isCorrespondingAuthor,
      isHighlighted,
      publications,
    };
  },
});
</script>

<style scoped>
.publication-container {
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

.publication-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.publication-note {
  margin: -0.4rem 0 1.2rem;
  font-size: var(--font-size-detail);
  color: var(--text-secondary);
}

.publication-item {
  display: grid;
  grid-template-columns: minmax(16rem, 23rem) 1fr;
  gap: clamp(1rem, 2vw, 1.6rem);
  padding: 0.4rem 0 1rem;
}

.publication-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  margin: 0;
  background-color: #fff;
  overflow: hidden;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  box-sizing: border-box;
}

.publication-image-link {
  display: block;
  width: 100%;
  height: 100%;
}

.publication-image-link:hover {
  opacity: 0.85;
}

.publication-image-link:focus-visible {
  outline: 3px solid var(--highlight-blue);
  outline-offset: -3px;
}

.publication-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.publication-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pub-title {
  margin: 0;
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif;
  font-size: var(--font-size-paper-title);
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.35;
}

.pub-authors {
  margin: 0;
  font-family: "Abhaya Libre", Georgia, serif;
  font-size: var(--font-size-byline);
  color: var(--text-primary);
  line-height: 1.5;
}

.pub-title-link {
  color: inherit;
  text-decoration: none;
}

.pub-title-link:hover {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.pub-title-link:focus-visible,
.link-item:focus-visible {
  outline: 2px solid var(--highlight-blue);
  outline-offset: 3px;
  border-radius: 2px;
}

.pub-author {
  white-space: nowrap;
}

.author-myself {
  font-family: "Abhaya Libre", Georgia, serif;
  font-weight: 600;
  text-decoration: underline;
}

.corresponding-author-mark {
  font-size: 0.75em;
  line-height: 0;
  margin-left: 0;
  vertical-align: baseline;
  position: relative;
  top: -0.35em;
}

.pub-venue {
  margin: 0;
  font-family: "Roboto", "Inter", sans-serif;
  font-size: var(--font-size-detail);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.venue-tag {
  border: 1px solid var(--border-color);
  padding: 0.2rem 0.5rem;
  border-radius: 5px;
  font-family: "Roboto", "Inter", sans-serif;
  color: var(--text-primary);
}

.venue-detail {
  font-family: "Roboto", "Inter", sans-serif;
  color: var(--text-primary);
  font-style: italic;
}

.pub-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 0.1rem;
}

.link-item {
  font-family: "Roboto", "Inter", sans-serif;
  font-size: var(--font-size-detail);
  color: var(--text-primary);
  text-decoration: none;
}

.link-item:not(.disabled):hover {
  text-decoration: underline;
}

.link-item.disabled {
  cursor: not-allowed;
  color: var(--text-muted);
}

.link-icon {
  width: 1.1rem;
  height: 1.1rem;
  vertical-align: -0.2rem;
}

@media (max-width: 760px) {
  .publication-item {
    grid-template-columns: 1fr;
  }
}
</style>
