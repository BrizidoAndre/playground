<script setup>
defineProps({
  image: {type: String, required: true,},
  alt: {type: String, default: '',},
  title: {type: String, required: true,},
  description: {type: String, default: '',},
  badge: {type: String, default: '',},
  slug: {type: String, required: true,},
  id: {required: false,},
  component: {required: false,},
})
</script>

<template>
  <router-link :to="`/projects/${slug}`" class="card">
    <div class="card__thumbnail">
      <img
          :src="image"
          :alt="alt"
          loading="lazy"
      />
      <span class="card__badge" v-if="badge">{{ badge }}</span>
    </div>
    <div class="card__content">
      <h3 class="card__title">{{ title }}</h3>
      <p class="card__description">
        {{ description }}
      </p>
    </div>
  </router-link>
</template>

<style scoped>

.card {
  width: 100%;
  background-color: var(--bg-nav-mobile);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: transform var(--transition-speed) ease,
  border-color var(--transition-speed) ease,
  box-shadow var(--transition-speed) ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-color);
  box-shadow: 0 12px 24px -8px rgba(0, 0, 0, 0.6);
}

.card__thumbnail {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: #1a1e29;
  overflow: hidden;
}

.card__thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform var(--transition-speed) ease;
}

.card:hover .card__thumbnail img {
  transform: scale(1.04);
}

.card__badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: var(--bg-nav);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-subtle);
  color: var(--accent-color);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 4px;
}

.card__content {
  padding: 1.25rem;
}

.card__title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  transition: color var(--transition-speed) ease;
}

.card:hover .card__title {
  color: var(--accent-color);
}

.card__description {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>