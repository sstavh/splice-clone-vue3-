<script setup lang="ts">
const creators = [{
    image: '/imgs/photos/Huang.png',
    text: 'I can always find what I’m looking for on Splice, whether it’s the exact sound I want or just a bit of inspiration.',
    name: 'Andrew Huang'
},
{
    image: '/imgs/photos/KSHMR.png',
    text: 'Finally a way to buy plugins that works. By paying a little at a time, producers can get legit access to the top VSTs.',
    name: 'KSHMR'
},
{
    image: '/imgs/photos/Lee.png',
    text: 'It’s been fun to dive into Splice’s creator community and explore tools that support my own creative process.',
    name: 'Kesha Lee'
}
]
</script>

<template>
    <section class="creatorsBlock-sectoin">
        <div class="container">
            <div class="creatorsBlock-container">
                <h3 class="creators-title" data-aos="fade-up">What creators are saying about Splice</h3>

                <div class="creators-row">
                    <div v-for="(creator, i) in creators"
                            :key="i"
                            class="creator-card"
                            data-aos="fade-up"
                            :data-aos-delay="i * 200" >

                            <div class="creator-img" data-aos="zoom-in" :data-aos-delay="400 + i * 200">
                            <NuxtPicture
                            :src="creator.image"
                            :alt="creator.name"
                            sizes="sm:100vw md:50vw lg:800px"
                    />
                </div>

        
        <p class="creator-text" data-aos="fade-up" :data-aos-delay="700 + i * 200">
          {{ creator.text }}
        </p>

        <p class="creator-name" data-aos="fade-up" :data-aos-delay="900 + i * 200">
          {{ creator.name }}
        </p>
                        </div>

                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.creatorsBlock-sectoin{
    margin-top: 7%;
}

.creators-title {
    font-size: var(--font-size-titleSec);
    margin-bottom: 3%;
}

.creators-row {
    display: flex;
    gap: 2rem;
    justify-content: center;
}


.creator-card {
    padding: 2.4rem;
    width: 361px;
    height: 453px;
    background: var(--primary-color-cards);
    border-radius: 10px;
}

.creator-img {
    display: flex;
    justify-content: center;
    margin-bottom: 0.78rem;
}

.creator-text {
    color: var(--primary-color-bg);
    font-size: var( --font-size-kards);
    margin-bottom: 5px;
}

.creator-name {
    color: var(--primary-color-link);
}
</style>