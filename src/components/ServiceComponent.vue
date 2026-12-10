<template>
  <section class="service-container" aria-labelledby="service-title">
    <h2 id="service-title" class="section-title">Service</h2>
    <ul class="service-list">
      <li v-for="item in serviceItems" :key="item.venue">
        <strong>{{ item.role }}:</strong> {{ item.venue }}
      </li>
    </ul>
  </section>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { serviceItems } from "@/data/profile";

export default defineComponent({
  name: "ServiceComponent",
  setup() {
    return { serviceItems };
  },
});
</script>

<style scoped>
.service-container {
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

.service-list {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding-left: 1.25em;
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif;
  font-size: var(--font-size-body);
  line-height: 1.6;
  color: var(--text-primary);
}

.service-list strong {
  font-weight: 800;
}
</style>
