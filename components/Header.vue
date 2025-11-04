<script lang="ts" setup>

const menu = [
  { title: 'Sounds', link: '/' },
  { title: 'Skills', link: '/' },
  { title: 'Plugins', link: '/' },
  { title: 'Studio', link: '/' },
  { title: 'Community', link: '/' },
  { title: 'Blog', link: '/' },
  { title: 'Pricing', link: '/' }
]
</script>
<template>
  <header class="heder">
    <div class="container">
      <div class="header-container">
        <div class="header-container__navagation">
        <NuxtPicture src="/logo.svg" alt="Hero" sizes="sm:100vw md:50vw lg:800px" />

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


        <div class="actions">
          <NuxtLink to="/login" class="btn login">Login</NuxtLink>
          <NuxtLink to="/Signup" class="btn signup">Sign up</NuxtLink>
        </div>

      </div>
    </div>
  </header>
</template>

<style scoped>
.header-container {
  display: flex;
  padding: 1.25rem 0;
  gap: 2rem;
}

.header-container__navagation{
  gap: 2rem;
  display: flex;
  flex-grow: 1;
}

.nav{
  gap: 2rem;
}

.nav-link {
  gap: 2rem;
  padding-right: 32px
}


.actions{
  display: flex;
  align-items: center;
}

.btn.signup{
  margin-left: 2rem;
  background: var(--primary-color-tetxt);
  padding: 0.4rem 1.5rem;
  border-radius: 1.25rem;
  color: var(--primary-color-bg);
}


</style>