<template>
    <form @submit.prevent="updatePost" class="mb-3 d-flex flex-column gap-3">
        <h3>Edit Blog Post</h3>

        <label class="form-label">
            <span>Post Title:</span>
            <input 
                v-model="title" 
                class="form-control" 
                :placeholder="isLoading ? 'Loading...' : 'Enter post title...'" 
                required 
            />
        </label>
        
        <label class="form-label">
            <span>Author Name:</span>
            <input 
                v-model="author" 
                class="form-control" 
                :placeholder="isLoading ? 'Loading...' : 'Enter author name...'" 
                required 
            />
        </label>
        
        <label class="form-label">
            <span>Content:</span>
            <textarea
                v-model="content"
                class="form-control"
                :placeholder="isLoading ? 'Loading...' : 'Write your blog content here...'"
                rows="10"
                required
            ></textarea>
        </label>

        <div class="d-flex gap-2 mt-2">
            <button type="submit" class="btn btn-primary flex-grow-1" :disabled="isLoading || !isFormValid">
                {{ isLoading ? "Saving..." : "Update Post" }}
            </button>

            <button type="button" class="btn btn-danger" :disabled="isLoading" @click="deletePost">
                {{ isLoading ? "Deleting..." : "Delete Post" }}
            </button>
        </div>
    </form>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import api from "../api"; 
import { useRouter } from "vue-router";

const router = useRouter()

const props = defineProps({
    id: {
        type: [String, Number],
        required: true,
    }
});

const title = ref("");
const author = ref("");
const content = ref("");

const isLoading = ref(false);
const isFormValid = ref(false);

const fetchPost = async () => {
    isLoading.value = true;
    try {
        const response = await api.get(`/posts/${props.id}`); 
        title.value = response.data.title;
        author.value = response.data.author;
        content.value = response.data.content; 
    } catch (error) {
        console.error("Failed to fetch blog post:", error);
    } finally {
        isLoading.value = false;
    }
};

const updatePost = async () => {
    isLoading.value = true;
    try {
        await api.put(`/posts/${props.id}`, { 
            title: title.value,
            author: author.value,
            content: content.value, 
        });

        router.push("/blog"); 

    } catch (error) {
        console.error("Failed to update blog post:", error);
    } finally {
        isLoading.value = false;
    }
};


const deletePost = async () => {
    isLoading.value = true;

    try {
        const confirmed = confirm('Are you sure you want to delete this blog post?');
        if (!confirmed) {
            isLoading.value = false;
            return
        }
        
        await api.delete(`/posts/${props.id}`); 
        
        router.push("/blog"); 

    } catch (error) {
        console.error("Failed to delete blog post:", error);
    } finally {
        isLoading.value = false;
    }
}

watch(
    [title, author, content],
    ([newTitle, newAuthor, newContent]) => {
        isFormValid.value =
            newTitle !== "" &&
            newAuthor !== "" &&
            newContent !== "";
    },
    { immediate: true } 
);

onMounted(() => {
    fetchPost(); 
});
</script>