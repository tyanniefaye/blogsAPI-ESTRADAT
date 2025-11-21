<template>
    <div id="add-blog" class="mx-auto my-5 px-2">
        <h1 class="text-center">Create New Blog Post</h1>
        <div class="d-flex justify-content-end">
            <RouterLink to="/blog" class="btn btn-sm btn-dark mb-3">Go to Blog List</RouterLink>
        </div>
        <AddBlogPostForm />
    </div>
</template>

<script setup>
import AddBlogPostForm from '@/components/AddBlogPostForm.vue';
import { useUserStore } from '@/stores/user';
import { onMounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';

const user = useUserStore()
const router = useRouter()

onMounted(() => {
  if (!user.token) {
    router.push('/login')
  } 
})
</script>

<style scoped>
  #add-blog {
 	max-width: 800px; /* Increased max-width for better blog content viewing */
  }
</style>