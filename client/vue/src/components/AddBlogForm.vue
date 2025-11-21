<template>
    <form @submit.prevent="addPost" class="mb-3 d-flex flex-column gap-3">
        <h3>Create New Blog Post</h3>
        
        <label class="form-label">
            <span>Post Title:</span>
            <input
                v-model="title"
                class="form-control"
                placeholder="Enter the title of your post..."
                required
            />
        </label>
        
        <label class="form-label">
            <span>Author Name:</span>
            <input
                v-model="author"
                class="form-control"
                placeholder="Enter your name/alias..."
                required
            />
        </label>

        <label class="form-label">
            <span>Post Content:</span>
            <textarea
                v-model="content"
                class="form-control"
                placeholder="Write your blog content here..."
                rows="10"
                required
            ></textarea>
        </label>

        <button class="btn btn-primary" :disabled="isLoading || !isFormValid">
            {{ isLoading ? "Publishing..." : "Publish Post" }}
        </button>
    </form>
</template>

<script setup>
import { ref, watch } from "vue";
import api from "../api"; 
import { useRouter } from "vue-router";

const router = useRouter();


const title = ref("");
const author = ref(""); 
const content = ref("");

const isFormValid = ref(false);
const isLoading = ref(false);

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

const addPost = async () => {

    const currentUserId = "60c728b9d99d3d00155b46e3";

    try {
        isLoading.value = true;

        const res = await api.post("/posts", { 
            userId: currentUserId, 
            title: title.value,
            author: author.value,
            content: content.value,
        });

        title.value = "";
        author.value = "";
        content.value = "";
        
        isLoading.value = false;

        router.push("/blog"); 

    } catch (error) {
        console.error("Failed to add blog post:", error);
        isLoading.value = false;
    }
};

</script>