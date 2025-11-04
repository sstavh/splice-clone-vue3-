<template>
    <section class="experience-section">
        <div class="container">
            <div class="experience-container">

                <div class="singl-box__imgs">
                    <div data-aos="fade-left">
                        <NuxtPicture src="/imgs/photos/experience-imgs.png" alt="Hero" sizes="sm:100vw md:50vw lg:800px" />

                    </div>
                </div>

                <div class="singl-box__textComp">
                    <p class="heading-top">CONNECTED EXPIRIENCE</p>
                    <TypeWriter text="A workflow that actually flows." :speed="100" />
                    <div data-aos="flip-up">
                        <p class="text-sub">
                            Preview samples in your track’s key and tempo, drag and drop sounds into your DAW, and organize your favorite samples, MIDI and presets in one place.
                    </p>
                    </div>
                </div>

                
            </div>
        </div>
    </section>
</template>

<style scoped>
.experience-section{
    margin-top: 8%;
}

.experience-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5.6rem;
}


.singl-box__textComp{
    min-width: 440px;
}

</style>