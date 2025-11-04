<script lang="ts" setup>
function start(){
    console.log("працює тест");
    
}
</script>
<template>
    <section class="gear-section">
        <div class="container">
            <div class="gear-container">

                <div class="singl-box__textComp">
                    <p class="heading-top">GEAR</p>
                    <TypeWriter class="gear_title" text="Build a drool-worthy studio, affordably." :speed="160" />
                    <div data-aos="flip-up">
                        <p class="text-sub">The industry’s top software, all in one place, on payment plans built to work for you.
                    </p>
                    </div>
                    <Button type="primary" size="lg" @click="start">Explore Gear</Button>
                </div>

                <div class="singl-box__imgs">
                    <div data-aos="fade-left">
                        <NuxtPicture src="/imgs/photos/Gear.png" alt="Hero" sizes="sm:100vw md:50vw lg:800px" />

                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style>

.gear-section{
    margin-top: 8%;
}

.gear-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5.6rem;
}

.gear_title{
    width: 363px;
}


.singl-box__textComp{
    min-width: 440px;
}
</style>