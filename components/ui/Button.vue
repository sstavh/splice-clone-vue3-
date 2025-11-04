<script lang="ts" setup>
console.log("dd");

</script>


<template>
    <button 
    class="button-basis"
    @click="$emit('click')"
    >
    <slot />
    </button>
</template>

<style>
.button-basis {
    background: var(--primary-color-button);
    color: var(--primary-color-tetxt);
    padding: var(--padding-size-basis);
    font-size: var(--font-size-main);
    border-radius: 5px;
    border: none;   
    font-weight: 400;
    transition: background 0.3s transform 0.1s ease;
}

.button-basis:hover{
    background: var(--primary-color-button-hover);
    transform: translateY(-2px);
}

.button-basis:active{
    transform: translateY(0px);
}
</style>


