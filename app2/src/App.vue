<script setup>
import HelloWorld from './components/HelloWorld.vue'
const params = new URLSearchParams(location.search)
const token = params.get('token')
if (!token) {
  fetch(`http://localhost:3000/login?appId=9LQ8Y3mB`).then(res => {
    location.href = res.url
  })
}else{
  localStorage.setItem('token',token)
}
</script>

<template>

  <HelloWorld/>
</template>

<style scoped>

</style>
