<script setup>
import {ref} from "vue";

const side = ref(false);
</script>

<template>

  <header class="navbar">
    <div class="nav-container">
      <!-- Brand Logo -->
      <a href="#" class="nav-brand" aria-label="Playground Home">
                <span class="brand-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"
                         stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                    </svg>
                </span>
        <span>PlayGround</span>
      </a>

      <!-- Mobile Hamburger Button -->
      <button id="navToggle"
              :aria-expanded="side"
              aria-label="Toggle navigation menu"
              class="nav-toggle"
              :class="[side && 'is-active']"
              @click="side = !side">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>

      <!-- Navigation Links & Action Button -->
      <nav id="navMenu"
           :class="side && 'is-open'"
           class="nav-menu">
        <ul class="nav-links">
          <li><a href="#features" class="nav-link">Features</a></li>
          <li><a href="#solutions" class="nav-link">Solutions</a></li>
          <li><a href="#pricing" class="nav-link">Pricing</a></li>
          <li><a href="#docs" class="nav-link">Docs</a></li>
        </ul>
        <a href="https://andre-basilio.netlify.app/"
           class="nav-cta"
           target="_blank"
           rel="noopener noreferrer"
        >My Portfolio</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>

/* ==========================================================================
   3. Navbar Layout & Glassmorphism
   ========================================================================== */
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  height: var(--nav-height);
  background-color: var(--bg-nav);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
  transition: background-color var(--transition-speed) ease;
}

.nav-container {
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* ==========================================================================
   4. Brand Logo
   ========================================================================== */
.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  transition: opacity 0.2s ease;
}

.nav-brand:hover {
  opacity: 0.9;
}

.brand-icon {
  width: 28px;
  height: 28px;
  background: linear-gradient(135deg, var(--accent-color), #8b5cf6);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ==========================================================================
   5. Navigation Links & CTA Button (Desktop)
   ========================================================================== */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  position: relative;
  font-size: 0.925rem;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 0.5rem 0;
  transition: color var(--transition-speed) ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--text-primary);
}

/* Subtle underline hover indicator */
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--accent-color);
  border-radius: 2px;
  transition: width var(--transition-speed) ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

/* Primary Action Button */
.nav-cta {
  background-color: var(--accent-color);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.55rem 1.15rem;
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: background-color 0.2s ease, transform 0.15s ease;
  cursor: pointer;
}

.nav-cta:hover {
  background-color: var(--accent-hover);
  transform: translateY(-1px);
}

.nav-cta:active {
  transform: translateY(0);
}

/* ==========================================================================
   6. Mobile Hamburger Toggle Button
   ========================================================================== */
.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  gap: 5px;
  transition: border-color 0.2s ease;
}

.nav-toggle:hover {
  border-color: var(--border-subtle);
}

.hamburger-line {
  width: 22px;
  height: 2px;
  background-color: var(--text-primary);
  border-radius: 2px;
  transition: transform var(--transition-speed) ease, opacity var(--transition-speed) ease;
}

/* Hamburger to X Animation */
.nav-toggle.is-active .hamburger-line:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.nav-toggle.is-active .hamburger-line:nth-child(2) {
  opacity: 0;
}

.nav-toggle.is-active .hamburger-line:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* ==========================================================================
   7. Responsive Media Queries (Mobile & Tablet)
   ========================================================================== */
@media (max-width: 768px) {
  .nav-toggle {
    display: flex;
  }

  .nav-menu {
    position: fixed;
    top: var(--nav-height);
    left: 0;
    width: 100%;
    background-color: var(--bg-nav-mobile);
    border-bottom: 1px solid var(--border-subtle);
    flex-direction: column;
    align-items: flex-start;
    padding: 1.5rem;
    gap: 1.25rem;
    /* Smooth slide & fade transition */
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: opacity var(--transition-speed) ease,
    transform var(--transition-speed) ease,
    visibility var(--transition-speed) ease;
  }

  .nav-menu.is-open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .nav-links {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 0.75rem;
  }

  .nav-links li {
    width: 100%;
  }

  .nav-link {
    display: block;
    width: 100%;
    padding: 0.6rem 0;
    font-size: 1rem;
  }

  .nav-link::after {
    display: none;
  }

  .nav-cta {
    width: 100%;
    text-align: center;
    padding: 0.75rem;
    margin-top: 0.25rem;
  }
}
</style>