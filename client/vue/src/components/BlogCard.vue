<template>
    <div class="d-flex justify-content-between align-items-start p-3 border-bottom blog-post-summary">

        <div class="flex-grow-1 me-3">
            <h4 class="fw-bolder mb-1">{{ post.title }}</h4>
            
            <h6 class="text-muted small">
                By **{{ post.author }}** on {{ formattedDate }}
            </h6>

            <span class="d-block mt-2">
                {{ post.content.substring(0, 150) }}...
            </span>
        </div>
        
        <RouterLink :to="`/editPost/${post._id}`" class="btn btn-sm btn-outline-secondary flex-shrink-0">
            Edit
        </RouterLink> 
        
    </div>
</template>

<script setup>
import { computed, defineProps } from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
    post: {
        type: Object,
        required: true
    }
})


const formattedDate = computed(() => {
    if (props.post.createdAt) {
        return new Date(props.post.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    return 'Date Unavailable';
});
</script>