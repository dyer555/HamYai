<template>
  <v-container>
    <h1 class="text-h4 mb-4">การตั้งค่า (Settings)</h1>

    <v-card class="mb-6" elevation="4">
      <v-card-title class="text-h6 bg-green-lighten-4">ตั้งค่าทั่วไป</v-card-title>
      <v-card-text>
        <v-list density="compact">
          <v-list-item>
            <v-list-item-title>โหมดกลางวัน/กลางคืน (Theme)</v-list-item-title>
            <template v-slot:append>
              <v-switch
                v-model="darkMode"
                color="green"
                hide-details
                inset
                @change="toggleTheme"
              ></v-switch>
            </template>
          </v-list-item>

          <v-list-item>
            <v-list-item-title>ภาษา (Language)</v-list-item-title>
            <template v-slot:append>
              <v-select
                v-model="selectedLanguage"
                :items="languages"
                density="compact"
                hide-details
                variant="outlined"
                style="max-width: 150px;"
              ></v-select>
            </template>
          </v-list-item>

          <v-list-item>
            <v-list-item-title>การแจ้งเตือน (Notifications)</v-list-item-title>
            <template v-slot:append>
              <v-switch
                v-model="receiveNotifications"
                color="green"
                hide-details
                inset
              ></v-switch>
            </template>
          </v-list-item>
        </v-list>
      </v-card-text>
    </v-card>

    <v-card class="mb-6" elevation="4">
      <v-card-title class="text-h6 bg-blue-lighten-4">ตั้งค่าบัญชี</v-card-title>
      <v-card-text>
        <v-list density="compact">
          <v-list-item
            prepend-icon="mdi-account-edit"
            title="แก้ไขโปรไฟล์"
            @click="navigateTo('/profile')"
          ></v-list-item>
          <v-list-item
            prepend-icon="mdi-lock"
            title="เปลี่ยนรหัสผ่าน"
            @click="navigateTo('/change-password')"
          ></v-list-item>
          <v-list-item
            prepend-icon="mdi-logout"
            title="ออกจากระบบ"
            @click="logout"
          ></v-list-item>
        </v-list>
      </v-card-text>
    </v-card>

    <v-card class="mb-6" elevation="4">
      <v-card-title class="text-h6 bg-orange-lighten-4">ความเป็นส่วนตัว</v-card-title>
      <v-card-text>
        <v-list density="compact">
          <v-list-item>
            <v-list-item-title>แชร์ข้อมูลการใช้งาน</v-list-item-title>
            <template v-slot:append>
              <v-switch
                v-model="shareUsageData"
                color="orange"
                hide-details
                inset
              ></v-switch>
            </template>
          </v-list-item>
          <v-list-item
            prepend-icon="mdi-file-document-multiple"
            title="นโยบายความเป็นส่วนตัว"
            @click="navigateTo('/privacy-policy')"
          ></v-list-item>
        </v-list>
      </v-card-text>
    </v-card>

    <v-card elevation="4">
      <v-card-title class="text-h6 bg-grey-lighten-3">เกี่ยวกับ</v-card-title>
      <v-card-text>
        <v-list density="compact">
          <v-list-item>
            <v-list-item-title>เวอร์ชันแอปพลิเคชัน</v-list-item-title>
            <template v-slot:append>
              <v-list-item-subtitle>1.0.0</v-list-item-subtitle>
            </template>
          </v-list-item>
          <v-list-item
            prepend-icon="mdi-information-outline"
            title="ข้อมูลแอปพลิเคชัน"
            @click="navigateTo('/about-app')"
          ></v-list-item>
        </v-list>
      </v-card-text>
    </v-card>

    <div class="text-center mt-6">
      <v-btn color="primary" @click="saveSettings">บันทึกการตั้งค่า</v-btn>
    </div>

  </v-container>
</template>

<script setup>
import { ref } from 'vue';
import { useTheme } from 'vuetify'; // For theme switching (Vuetify 3)
import { useRouter } from 'vue-router'; // If you're using Vue Router

// Initialize Vuetify theme and Vue Router
const theme = useTheme();
const router = useRouter();

// --- Reactive State for Settings ---
const darkMode = ref(theme.global.current.value.dark); // Initial state from current theme
const selectedLanguage = ref('ไทย'); // Default language
const languages = ref(['ไทย', 'English']);
const receiveNotifications = ref(true);
const shareUsageData = ref(false);

// --- Methods / Functions ---

// Function to toggle Dark/Light mode
const toggleTheme = () => {
  theme.global.name.value = darkMode.value ? 'dark' : 'light';
  // You might want to save this preference to localStorage for persistence
  localStorage.setItem('vuetify-theme', theme.global.name.value);
};

// Function to navigate to other pages
const navigateTo = (path) => {
  router.push(path);
  console.log(`Navigating to: ${path}`);
  // In a real app, this would use router.push(path)
};

// Function for logout action
const logout = () => {
  console.log('Logging out...');
  // In a real app, you would handle authentication state here
  // e.g., clear tokens, redirect to login page
  router.push('/login');
};

// Function to simulate saving settings
const saveSettings = () => {
  console.log('Saving settings...');
  console.log('Dark Mode:', darkMode.value);
  console.log('Language:', selectedLanguage.value);
  console.log('Notifications:', receiveNotifications.value);
  console.log('Share Usage Data:', shareUsageData.value);
  // In a real app, you would send this data to a backend API
  alert('การตั้งค่าถูกบันทึกแล้ว!');
};

// --- Lifecycle Hooks (Optional) ---
// If you want to load settings when the component mounts
// import { onMounted } from 'vue';
// onMounted(() => {
//   // Load saved theme preference
//   const savedTheme = localStorage.getItem('vuetify-theme');
//   if (savedTheme) {
//     theme.global.name.value = savedTheme;
//     darkMode.value = savedTheme === 'dark';
//   }
//   // Load other settings from local storage or API if applicable
// });
</script>

<style scoped>
/* Optional: Custom styling if needed */
.v-card-title {
  font-weight: bold;
  padding: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12); /* subtle separator */
}

/* Adjustments for compact list items */
.v-list-item {
  min-height: 48px; /* Standard height for list items */
}
</style>