<template>
  <div id="blog-home" class="container py-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="text-primary fw-bold">My Blog Posts</h2>
      <button class="btn btn-outline-danger btn-sm rounded-pill px-3 " @click="logout">Logout</button>
    </div>
    <!-- Link to the Add New Blog Post page -->
    <RouterLink to="/addBlog" class="btn btn-primary d-block py-2 fs-4">Create New Post</RouterLink>
    <hr>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center my-5 py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!posts.length && !isLoading">
      <h5 class="text-center">No blog posts published yet.</h5>
    </div>

    
    <div v-if="!isLoading">
      <!-- Loop through posts and display using the summary component -->
      <div class="card p-0 mb-3" v-for="post in posts" :key="post._id">
        <BlogPostSummary :post="post"/>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import { useUserStore } from '../stores/user'
import { RouterLink, useRouter } from 'vue-router'
// Assuming the post summary component is named BlogPostSummary
import BlogPostSummary from '@/components/BlogPostSummary.vue' 

const user = useUserStore()
const router = useRouter()

// Renamed state from jobs to posts
const posts = ref([])
const isLoading = ref(false)

// Renamed function from fetchTodos to fetchPosts
const fetchPosts = async () => {
  isLoading.value = true
  try {
    // Changed API endpoint from /jobs to /posts
    const res = await api.get('/posts') 
    posts.value = res.data
  } catch (error) {
    console.error("Failed to fetch posts:", error)
  } finally {
    isLoading.value = false
  }
}

const logout = () => {
  user.clearToken()
  router.push('/login')
}

onMounted(() => {
  if (!user.token) {
    router.push('/login')
  } else {
    fetchPosts()
  }
})
</script>


<style scoped>
  #blog-home{
    max-width: 800px; /* Adjusted max-width for better blog layout */
  }
</style>