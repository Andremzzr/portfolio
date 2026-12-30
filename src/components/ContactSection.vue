<script setup lang="ts">
import { useI18n } from '@/composables/useI18n'
import { profile } from '@/data/profile'

const { t } = useI18n()
</script>

<template>
  <footer id="contact" class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="footer-handle">{{ profile.handle }}</span>
        <span class="footer-sep" aria-hidden="true">·</span>
        <span class="footer-name">{{ profile.fullName }}</span>
      </div>

      <nav class="social-links" :aria-label="t.contact.ariaLabel">
        <!-- LinkedIn (filled) -->
        <a
          :href="profile.links.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="social-icon"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
            />
          </svg>
        </a>

        <!-- GitHub (filled) -->
        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="social-icon"
          aria-label="GitHub"
          title="GitHub"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"
            />
          </svg>
        </a>

        <!-- Email (filled) -->
        <a
          :href="profile.links.email"
          class="social-icon"
          aria-label="Email"
          :title="profile.email"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M20 4H4a2 2 0 0 0-2 2v.4l10 6.25L22 6.4V6a2 2 0 0 0-2-2Zm2 4.75-9.47 5.92a1 1 0 0 1-1.06 0L2 8.75V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.75Z"
            />
          </svg>
        </a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  width: 100%;
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding-block: 1.75rem calc(1.75rem + env(safe-area-inset-bottom, 0px));
  background:
    radial-gradient(45% 130% at 75% 100%, rgba(86, 240, 146, 0.16) 0%, rgba(255, 255, 255, 0) 72%),
    var(--paper);
  box-shadow: 0 -10px 36px -14px rgba(11, 18, 14, 0.07);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--ink-muted);
}

.footer-handle {
  font-family: var(--font-mono);
  font-weight: 500;
  color: var(--ink);
}

.footer-sep {
  opacity: 0.45;
}

.social-links {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.4rem;
  color: var(--ink-secondary);
  transition:
    transform 0.25s var(--ease-spring),
    color 0.2s ease,
    filter 0.25s ease;
}

.social-icon:hover {
  transform: translateY(-2px);
  color: var(--accent-600);
  filter: drop-shadow(0 4px 10px rgba(86, 240, 146, 0.45));
}

.social-icon:active {
  transform: translateY(0);
}

@media (max-width: 640px) {
  .footer-inner {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    gap: 0.9rem;
  }

  .footer-name,
  .footer-sep {
    display: none;
  }
}
</style>
