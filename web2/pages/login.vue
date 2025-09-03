<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-12 pa-5">
          <v-card-title class="text-h5 text-center mb-4">
            เข้าสู่ระบบ (Login)
          </v-card-title>
          <v-card-text>
            <v-form @submit.prevent="Login">
              <v-text-field
                v-model="firstName"
                label="ชื่อจริง (First name)"
                prepend-inner-icon="mdi-account"
                variant="outlined"
                clearable
                required
                class="mb-3"
              ></v-text-field>

              <v-text-field
                v-model="lastName"
                label="นามสกุล (Last name)"
                prepend-inner-icon="mdi-account-details"
                variant="outlined"
                clearable
                required
                class="mb-3"
              ></v-text-field>

              <v-btn type="submit" color="primary" block large class="mt-4">
                ส่งข้อมูล (Submit)
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>

        <v-card v-if="apiFirstName" class="mt-6 pa-4 elevation-6">
          <v-card-title class="text-h6">
            ผลลัพธ์จาก API:
          </v-card-title>
          <v-card-text>
            <v-alert
              type="success"
              variant="tonal"
              border="start"
              icon="mdi-check-circle"
            >
              ชื่อผู้ใช้: **{{ apiFirstName }}**
            </v-alert>
          </v-card-text>
        </v-card>

        <v-card v-if="errorMessage" class="mt-6 pa-4 elevation-6">
          <v-card-title class="text-h6">
            เกิดข้อผิดพลาด:
          </v-card-title>
          <v-card-text>
            <v-alert
              type="error"
              variant="tonal"
              border="start"
              icon="mdi-alert-circle"
            >
              {{ errorMessage }}
            </v-alert>
          </v-card-text>
        </v-card>

      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from "vue";

const firstName = ref('');
const lastName = ref('');
const apiFirstName = ref('');
const errorMessage = ref(''); // Added for error handling

async function Login() {
  // Clear previous messages
  apiFirstName.value = '';
  errorMessage.value = '';

  console.log("ชื่อจริง:", firstName.value);
  console.log("นามสกุล:", lastName.value);

  try {
    const response = await fetch(`http://localhost:7000/list?username=${firstName.value}`);

    if (!response.ok) {
      // If the response status is not 2xx (e.g., 404, 500)
      let errorData = await response.json(); // Try to parse error message from API
      errorMessage.value = errorData.message || `API Error: ${response.status} - ${response.statusText}`;
      console.error("API Response not OK:", response.status, response.statusText, errorData);
      return; // Stop execution
    }

    const data = await response.json();
    console.log('ข้อมูลจาก API:', data);

    // Basic validation for API response structure
    if (data && data.user && data.user.username) {
      apiFirstName.value = data.user.username;
    } else {
      errorMessage.value = "รูปแบบข้อมูล API ไม่ถูกต้องหรือไม่พบ username";
      console.error("Unexpected API response structure:", data);
    }

  } catch (error) {
    errorMessage.value = `ไม่สามารถเชื่อมต่อกับ API ได้: ${error.message}`;
    console.error("เกิดข้อผิดพลาดในการเรียก API:", error);
  }
}
</script>

<style scoped>
/* Optional: Basic styling for centering if fill-height doesn't fully work in your layout */
.fill-height {
  min-height: 100vh; /* Ensure it takes full viewport height */
  display: flex;
  align-items: center; /* Center vertically */
  justify-content: center; /* Center horizontally */
}
</style>