<script lang="ts" setup>
const community = [
{ title: 'Ableton Live Projects', link: '/' },
  { title: 'FL Studio Projects', link: '/' },
  { title: 'Logic Pro X Projects', link: '/' },
  { title: 'Garageband Projects', link: '/' },
  { title: 'Remix Contests', link: '/' },
  { title: 'Tiestos Secrets', link: '/' },
  { title: 'Pricing', link: '/' }
]
const soundds = [
{ title: 'Features', link: '/' },
  { title: 'Catalog', link: '/' },
  { title: 'How Jauz Uses Sounds', link: '/' },
  { title: 'deadmau5s Chimaera', link: '/' },
  { title: 'KSHMR Vol. 2', link: '/' }
]
const beatmaker = [
{ title: 'Create Your Own Beat', link: '/' },
  { title: 'Wakapella', link: '/' },
  { title: 'Just Blaze', link: '/' }
]

const menu = [
  { title: '© 2022 Splice.com All Rights Reserved', link: '/' },
  { title: 'Terms of Use', link: '/' },
  { title: 'Privacy Policy', link: '/' },
  { title: 'Jobs', link: '/' },
  { title: 'Contact', link: '/' },
  { title: 'Help', link: '/' }
]
</script>

<template>
    <footer class="footer">
        <div class="container">
            <div class="footer-container__navegetion">
                <div class="navegetoin-box">
                    <h3 class="footer-title">Community</h3>
                    <NuxtLink
                    v-for="(soundds, i) in soundds"
                    :key="i"
                    :to="soundds.link"
                    class="nav-link"
                    >
                    {{ soundds.title }}
                    </NuxtLink>
                </div>
                

                <div class="navegetoin-box">
                    <h3 class="footer-title">Sounds</h3>
                    <NuxtLink
                    v-for="(commu, i) in community"
                    :key="i"
                    :to="commu.link"
                    class="nav-link"
                    >
                    {{ commu.title }}
                    </NuxtLink>
                </div>

                <div class="navegetoin-box">
                    <h3 class="footer-title">Beatmaker</h3>
                    <NuxtLink
                    v-for="(beatmaker, i) in beatmaker"
                    :key="i"
                    :to="beatmaker.link"
                    class="nav-link"
                    >
                    {{ beatmaker.title }}
                    </NuxtLink>
                </div>
            </div>

            <nav class="nav">
          <NuxtLink
            v-for="(item, i) in menu"
            :key="i"
            :to="item.link"
            class="nav-link"
          >
            {{ item.title }}
          </NuxtLink>
        </nav>

        </div>
    </footer>
</template>

<style scoped>

.footer {
    margin-top: 5%;
    margin-bottom: 3%;
}

.footer-container__navegetion {
    display: flex;
    gap: 7rem;
    margin-bottom: 3%;
}

.navegetoin-box {
    display: flex;
  flex-direction: column;
  gap: 0.5rem; 
}

.nav-link{
    margin-right: 2rem;
}
</style>