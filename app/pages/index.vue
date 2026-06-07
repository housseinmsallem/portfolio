<script setup>
import Pfp from '~/components/Pfp.vue';
import Footer from '~/components/Footer.vue'
import Projects from '~/components/Projects.vue'
</script>
<template>
  <div class="app">

    <main class="main">
      <Pfp />
      <div>
        <h1>Houssein Msallem</h1>
        <p>web developer based in <a class="tunisia external" href="https://www.google.com/search?q=tunisia"
            target="_blank">Tunisia↗</a>
        </p>
        <p>
          Fresh Comp-Sci Grad, looking for work!
        </p>
        <p>

          <NuxtLink class="cta-link" target="_blank" external to="https://wa.me/21699874805">
            +216 99 874 805
          </NuxtLink>
        </p>
        <p>
          <NuxtLink class="cta-link" target="_blank" external to="mailto:housseinmsallem.dev@gmail.com">
            housseinmsallem.dev@gmail.com
          </NuxtLink>
        </p>
        <a class="cta-link" href="/MSALLEM Houssein.pdf" download target="_blank">Resume</a>

        <!-- <NuxtLink class="cta-link" to="projects">
          <div class="cta-button">
            check out my projects!! <div class="cta-arrow">></div>
          </div>
        </NuxtLink> -->

      </div>
    </main>
    <Projects />
    <Footer />
  </div>

</template>
<style scoped>
.app {
  height: 100vmin;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
}

.main {
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
}

.cta-button {
  margin: 2em 0;
  padding: 1em;
  text-align: center;
  text-decoration: none;
  text-decoration-color: black;
  background-color: #D7CF07;
  border-radius: 4px;
}

.cta-link {
  text-decoration: underline;
  color: #efefef;
}

.tunisia {
  color: #efefef;
}

.cta-arrow {
  display: inline-block;
  transition: transform 0.2s ease-in;

}

.cta-link:hover .cta-arrow {
  transform: translateX(15px);
}

.socials {
  width: 20px;
}

main>* {
  margin: 0 1em;
}
</style>