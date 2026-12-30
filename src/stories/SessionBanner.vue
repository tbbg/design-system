<template>
  <header class="banner">
    <svg viewBox="0 0 540 156" aria-hidden="true">
      <defs>
        <linearGradient id="mist">
          <stop stop-color="#18292c" stop-opacity="0" />
          <stop offset="1" stop-color="#335054" />
        </linearGradient>
      </defs>
      <path fill="url(#mist)" d="M0 0H540V156H0Z" />
      <circle
        cx="376"
        cy="71"
        r="52"
        fill="none"
        stroke="#cfac6b"
        opacity=".36"
      />
      <circle cx="376" cy="71" r="44" fill="#dabb80" />
      <path
        fill="#496266"
        d="M0 124L126 89 165 101 230 58 253 77 275 72 337 103 396 71 430 89 483 51 540 79V156H0Z"
      />
      <path
        fill="#273f43"
        d="M0 123L86 109 155 116 242 87 310 109 390 88 427 106 540 66V156H0Z"
      />
      <g fill="#101d22">
        <path
          d="M301 125L342 109 351 106 354 59H351L365 33 379 59H376L381 106 414 121Z"
        />
        <path fill="#f1ca74" d="M363 65h4v11h-4z" />
        <path
          d="M0 121L101 107 220 124 308 134 234 138 330 156H0ZM540 92L415 128 465 134 390 156H540Z"
        />
        <path
          v-for="i in 58"
          :key="i"
          d="M0 0L-5 18 -2 17 -8 29 -4 28 -11 42 11 42 4 28 8 29 2 17 5 18Z"
          :transform="
            'translate(' +
            (i < 31 ? i * 7 : 417 + (i - 31) * 5) +
            ' ' +
            (i < 31 ? 115 - Math.sin(i * 0.1) * 11 : 127 - (i - 31) * 1.1) +
            ') scale(1 ' +
            (0.4 + (i % 7) * 0.12) +
            ') translate(0 -38)'
          "
        />
      </g>
      <path
        stroke="#dabb80"
        opacity=".6"
        d="M344 126h48m-37 5h23m-11 5h31m-48 5h22m5 5h13"
      />
    </svg>
    <div class="chapter">
      <slot name="chapter">Kroniki Północy <span>✦</span> Sesja 04</slot>
    </div>
    <h1><slot>Dzwon pod wodą</slot></h1>
  </header>
</template>
<style scoped>
.banner {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 2.1rem 2rem;
  border: 1px solid var(--ds-color-border-strong);
  background: #142327;
  border-radius: var(--ds-radius-md);
  margin-bottom: 1.35rem;
}
.banner svg {
  position: absolute;
  height: 100%;
  right: 0;
  top: 0;
  z-index: -1;
  mask-image: linear-gradient(90deg, transparent, #000 40%);
}
.chapter {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--ds-color-warning);
  font-weight: 600;
}
.chapter span {
  margin: 0 0.6rem;
}
h1 {
  font:
    normal clamp(2rem, 4vw, 3rem)/1.1 Georgia,
    serif;
  margin: 0.65rem 0 0;
}
@media (max-width: 850px) {
  .banner {
    padding: 1.5rem 1rem;
  }
  .banner svg {
    opacity: 0.42;
    right: -5rem;
  }
  .chapter {
    font-size: 0.64rem;
    letter-spacing: 0.12em;
  }
}
</style>
