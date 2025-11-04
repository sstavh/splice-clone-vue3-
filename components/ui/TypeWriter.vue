<script lang="ts" setup>
import { ref, onMounted } from 'vue';

interface Props{
    text: string,
    speed?: number
}


const props = defineProps<Props>();

const displayText = ref('')
const index = ref(0)

onMounted(() => {
    const type = ()=>{
        if (index.value < props.text.length) {
            displayText.value += props.text.charAt(index.value)
            index.value++
            setTimeout(type, props.speed || 800)
   
        }
    }
    type()
})

</script>
<template>
    <h3 class="typewriter">{{ displayText }}</h3>
</template>

<style scoped>
.typewriter {
    font-size: var(--font-size-titleSec);
    animation: blink-caret 0.75s step-end infinite;
    padding-bottom: 10px;
}

@keyframes blink-caret {
  from, to { border-color: transparent }
  50% { border-color: #0033FF; }
}
</style>
