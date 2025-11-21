<template>
  <div class="container d-flex justify-content-center align-items-center" style="min-height: 100vh;">
    <div class="card p-4" style="width: 100%; max-width: 400px;">

      <h4 class="mb-3 text-center">{{ isRegister ? 'Register' : 'Login' }}</h4>

      <form @submit.prevent="submit">
                <input 
            v-if="isRegister" 
            type="text" 
            v-model="form.username" 
            class="form-control mb-2" 
            placeholder="Username" 
            required
        />
        
        <input 
            type="email" 
            v-model="form.email" 
            class="form-control mb-2" 
            placeholder="Email" 
            required
        />
        
        <input 
            type="password" 
            v-model="form.password" 
            class="form-control mb-3" 
            placeholder="Password" 
            required
        />
        
        <button class="btn btn-primary w-100" :disabled="isLoading">
            {{ isLoading ? 'Processing...' : isRegister ? 'Register' : 'Login' }}
        </button>
      </form>

      <div class="mt-3 text-center">
        <button class="btn btn-link text-primary" @click="toggleMode">
          {{ isRegister ? 'Already have an account? Login' : 'Need an account? Register' }}
        </button>
      </div>

      <p class="text-danger text-center mt-3" v-if="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import { useUserStore } from '../stores/user'

const router = useRouter()
const user = useUserStore()

const isRegister = ref(false)
const isLoading = ref(false)
const form = ref({ username: '', email: '', password: '' })
const error = ref('')

const toggleMode = () => {
    isRegister.value = !isRegister.value;
    error.value = ''; // Clear error when toggling
    form.value = { username: '', email: '', password: '' }; // Clear form when toggling
}

const submit = async () => {
  error.value = '';
  isLoading.value = true;
  
  try {
    const route = isRegister.value ? 'register' : 'login';
    // Only send fields necessary for the current route
    const payload = {
        email: form.value.email,
        password: form.value.password,
        ...(isRegister.value && { username: form.value.username })
    };
    
    const res = await api.post(`/auth/${route}`, payload);
    
    user.setToken(res.data.token);
    router.push('/blog'); // Redirect to blog home

  } catch (err) {
    error.value = err.response?.data?.error || 'An unexpected error occurred.';
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  if (user.token) {
    router.push('/blog'); // Redirect to blog home if already logged in
  } 
})
</script>