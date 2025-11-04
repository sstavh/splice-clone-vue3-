<script lang="ts" setup>
function start(){
    console.log("працює тест");
    
}
</script>
<template>
    <section class="sounds-section">
        <div class="container">
            <div class="sounds-container">

                <div class="singl-box__textComp">
                    <p class="heading-top">SOUNDS</p>
                    <TypeWriter text="A catalog so deep, it’s dangerous." :speed="50" />
                    <div data-aos="flip-up">
                        <p class="text-sub">E
                        xpertly created and curated samples in any style imaginable. Start swimming in sound.
                    </p>
                    </div>
                    <Button type="primary" size="lg" @click="start">Explore Sounds</Button>
                </div>

                <div class="singl-box__imgs">
                    <div data-aos="fade-left">
                        <NuxtPicture src="/imgs/photos/sounds-imgs.png" alt="Hero" sizes="sm:100vw md:50vw lg:800px" />

                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style>

.sounds-section{
    margin-top: 8%;
}

.sounds-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5.6rem;
}


.singl-box__textComp{
    min-width: 440px;
}
</style>