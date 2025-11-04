<template>
    <section class="technologt-section">
        <div class="container">
            <div class="technology-container">

                <div class="singl-box__imgs">
                    <div data-aos="fade-left">
                        <NuxtPicture src="/imgs/photos/Technology.png" alt="Hero" sizes="sm:100vw md:50vw lg:800px" />

                    </div>
                </div>

                <div class="singl-box__textComp">
                    <p class="heading-top">TECHNOLOGY</p>
                    <TypeWriter text="Crate dig without the dust." :speed="200" />
                    <div data-aos="flip-up">
                        <p class="text-sub">
                            Our intelligent search tools help you discover sounds you would normally have to dig to find. Tech breaks the sweat, not you.
                    </p>
                    <Button type="primary" size="lg" >Discover CoSo</Button>
                    </div>
                </div>

                
            </div>
        </div>
    </section>
</template>

<style scoped>
.technology-section{
    margin-top: 8%;
}

.technology-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5.6rem;
}


.singl-box__textComp{
    min-width: 440px;
}

</style>