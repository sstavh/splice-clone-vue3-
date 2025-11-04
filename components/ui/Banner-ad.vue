<template>
    <div class="banner-section">
        <div class="container">
            <div class="banner-container">
                <p class="banner-text">
                    🤘 Get free Sounds when you start a trial & 4 months off a Sounds+ annual plan.
                </p>
                <NuxtLink to="/pricing" class="benner-btn" >Click here</NuxtLink>
            </div>
        </div>
    </div>
</template>

<style scoped>
.banner-section{
    padding: 0.50rem;
    background: var(--primary-color-button);
    transform: translateY(-10px);
    animation: fadeInDown 0.50s ease forwards;
}

.banner-container {
    justify-content: center;
    align-items: center;
    display: flex;
    gap: 2rem;
}

.benner-btn {
    color: var(--primary-color-tetxt);
}

.benner-btn:hover{
    color: var(--primary-color-bg);
}

@keyframes fadeInDown{
    from{
        opacity: 0;
        transform: translateY(-10px);
    }
    to{
        opacity: 1;
        transform: translateY(0px);
    }
}
</style>