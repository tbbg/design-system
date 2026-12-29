<script setup lang="ts">
import SessionBanner from "./SessionBanner.vue";
import { ref } from "vue";
import { ForumEntry, SessionCharacter, PlayerProfile } from "../index";
const atlas = new URL("./portraits.png", import.meta.url).href;
const cast = [
  {
    name: "Mistrz Gry",
    role: "Narracja",
    player: "Wędrowiec",
    bio: "Prowadzę opowieści z pogranicza jawy i snu.",
    about:
      "Prowadzi wyprawę przez mokradła. Opisuje świat, jego mieszkańców i konsekwencje decyzji drużyny.",
    face: "0% 100%",
    time: "20:14",
    text: "Po trzech dniach wędrówki docieracie do zatopionego traktu. Z wieży po drugiej stronie jeziora dobiega bicie dzwonu. Na waszej mapie w tym miejscu jest tylko las.",
  },
  {
    name: "Mira Rudolistna",
    role: "Tropicielka z Północy",
    player: "Płomykówka",
    bio: "Lubię stare mapy i historie bez oczywistych zakończeń.",
    about:
      "Zna każdy szlak w dolinie. Na szyi nosi mosiężny liść, jedyną pamiątkę po bracie, który zaginął nad jeziorem.",
    face: "0% 0%",
    time: "20:19",
    text: "Klękam na skraju traktu. W błocie widać ślady bosych stóp.\n— Kael, spójrz. Wszystkie prowadzą do wody. Ani jeden nie wraca.",
  },
  {
    name: "Kael Varn",
    role: "Przewoźnik",
    player: "Północnik",
    bio: "Gram po zmroku. Zawsze wybieram drogę przez wodę.",
    about:
      "Od dziecka przeprawia ludzi przez rzekę. Znajdzie bezpieczną drogę nawet we mgle, ale od lat omija to jezioro.",
    face: "100% 0%",
    time: "20:23",
    text: "— Znam ten dzwon. Słyszałem go w noc, kiedy zatonęła wieś.\nZdejmuję linę z ramienia i podaję Mirze jeden koniec.",
  },
];
const active = ref<number | null>(1);
function portrait(position: string) {
  return {
    backgroundImage: "url(" + atlas + ")",
    backgroundPosition: position,
  };
}
</script>
<template>
  <main class="scene">
    <div class="page">
      <SessionBanner />
      <div class="layout">
        <template v-for="(person, i) in cast" :key="person.name">
          <ForumEntry
            :author="person.name"
            :role="person.role"
            :time="person.time"
            :narrator="i === 0"
            :selected="active === i"
            @inspect="active = active === i ? null : i"
          >
            <template #portrait
              ><span class="image" :style="portrait(person.face)" /></template
            >{{ person.text }}
          </ForumEntry>
          <aside v-if="active === i" aria-live="polite">
            <SessionCharacter
              :label="i === 0 ? 'Prowadzący' : 'Karta postaci'"
              :name="person.name"
              :role="person.role"
              :description="person.about"
            >
              <template #portrait
                ><div class="crop">
                  <div class="image" :style="portrait(person.face)" /></div
              ></template>
              <div class="divider" />
              <PlayerProfile
                label="Profil gracza"
                :name="person.player"
                :bio="person.bio"
              >
                <template v-if="i === 1" #portrait
                  ><span class="image" :style="portrait('100% 100%')"
                /></template>
              </PlayerProfile>
            </SessionCharacter>
          </aside>
        </template>
      </div>
    </div>
  </main>
</template>
<style scoped>
.scene {
  background:
    radial-gradient(ellipse at 60% 0%, #1d3136, transparent 65%),
    var(--ds-color-canvas);
  color: var(--ds-color-text);
  min-height: 100vh;
  padding: clamp(0.8rem, 3vw, 2.7rem);
  font-family: system-ui, sans-serif;
}
.page {
  max-width: 1120px;
  margin: auto;
}
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 1rem 1.4rem;
  align-items: start;
}
article {
  grid-column: 1;
}
aside {
  grid-column: 2;
  grid-row: 1/5;
  min-width: 0;
}
.image {
  display: block;
  width: 100%;
  height: 100%;
  background-size: 200% 200%;
}
.crop {
  aspect-ratio: 1.35;
  overflow: hidden;
}
.crop .image {
  height: auto;
  aspect-ratio: 1;
}
.divider {
  height: 1px;
  margin: 1.3rem 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--ds-color-frame-highlight),
    transparent
  );
}
@media (max-width: 850px) {
  .layout {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }
  .crop {
    max-width: 340px;
    margin: auto;
  }
}
</style>
