<template>
    <div id="edit-blog" class="mx-auto my-5 px-2">
        <h1 class="text-center">Edit Blog Post</h1>
        <div class="d-flex justify-content-end">
        <RouterLink to="/blog" class="btn btn-sm btn-dark mb-3">Go to Blog List</RouterLink>
        </div>
        <EditPostForm :id="id"/>
    </div>
</template>

<script setup>
import EditPostForm from "@/components/EditPostForm.vue"; // Changed component name
import { useUserStore } from "@/stores/user";
import { onMounted } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";

const user = useUserStore()
const router = useRouter()

// To get the id from the route (e.g., /editBlog/123)
const route = useRoute();
const id = route.params.id;


onMounted(() => {
  if (!user.token) {
    router.push('/login')
  } 
})

</script>

<style scoped>
#edit-blog {
max-width: 800px; /* Adjusted width for better blog content editing */
}
</style>