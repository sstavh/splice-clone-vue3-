<script lang="ts" setup>
import { onMounted, ref } from 'vue'

function start(){
    console.log("працює тест");
    
}


const show = ref(false);

onMounted(() => {
  setTimeout(() => {
    show.value = true
  }, 200)
})

</script>

<template>
    <section class="hero-section">
        <BannerAd/>
        <div class="container">
            <div class="hero_box">
                <h1 :class="['hero-title', { show: show }]">Step into the<br/>producer’s<br/>playground</h1>
                <p class="hero-subtitile">Explore the world’s best sample library and an unmatched marketplace of plugins and DAWs.</p>
                <Button type="primary" size="lg" @click="start">Try free</Button>
            </div>
        </div>
    </section>
</template>

<style scoped>
.hero-section{
    background-image: url(/public/imgs/bg/horo-bg.png);
    width: 100%;
    height: 744px;
    background-repeat: no-repeat;
    background-size: cover;
}

.hero_box {
    margin-top: 20%;
}

.hero-title{
    font-size: var(--font-size-titleHero);
    opacity: 0;
    transform: translateX(-40px);
    transition: opacity 1.40s ease, transform 1.40s ease;
    padding-bottom: 5px;
}
.hero-title.enter-active,
.hero-title.show {
  opacity: 1;
  transform: translateX(0);
}

.hero-subtitile {
    padding-bottom: 2rem;
    width: 412px;
    font-size: 20px;
}
</style>