<template>
  <v-container>
    <h1 class="text-h4 mb-6">แจ้งปัญหา / รายงานข้อผิดพลาด (Report a Problem)</h1>

    <v-card class="elevation-6 pa-5">
      <v-card-title class="text-h6 mb-4">
        กรุณากรอกรายละเอียดปัญหาของคุณ
      </v-card-title>
      <v-card-text>
        <v-form @submit.prevent="submitReport" ref="reportForm">
          <v-select
            v-model="problemCategory"
            :items="categories"
            label="หมวดหมู่ปัญหา"
            variant="outlined"
            density="compact"
            prepend-inner-icon="mdi-format-list-bulleted"
            :rules="[v => !!v || 'กรุณาเลือกหมวดหมู่']"
            required
            class="mb-4"
          ></v-select>

          <v-text-field
            v-model="problemTitle"
            label="หัวข้อปัญหา (สรุปสั้นๆ)"
            variant="outlined"
            density="compact"
            prepend-inner-icon="mdi-text-box-outline"
            :rules="[v => !!v || 'กรุณากรอกหัวข้อปัญหา', v => (v && v.length <= 100) || 'หัวข้อต้องไม่เกิน 100 ตัวอักษร']"
            counter
            maxlength="100"
            required
            class="mb-4"
          ></v-text-field>

          <v-textarea
            v-model="problemDescription"
            label="รายละเอียดของปัญหา"
            variant="outlined"
            prepend-inner-icon="mdi-comment-text-multiple-outline"
            rows="5"
            :rules="[v => !!v || 'กรุณากรอกรายละเอียด', v => (v && v.length <= 500) || 'รายละเอียดต้องไม่เกิน 500 ตัวอักษร']"
            counter
            maxlength="500"
            required
            class="mb-4"
          ></v-textarea>

          <v-file-input
            v-model="attachments"
            label="แนบไฟล์ (รูปภาพ, วิดีโอ, เอกสาร)"
            prepend-inner-icon="mdi-paperclip"
            variant="outlined"
            multiple
            chips
            show-size
            accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx"
            hint="รองรับไฟล์รูปภาพ, วิดีโอ, PDF, Word, Excel (สูงสุด 3 ไฟล์)"
            persistent-hint
            class="mb-4"
          ></v-file-input>

          <v-checkbox
            v-model="allowContact"
            label="อนุญาตให้เราติดต่อกลับเพื่อสอบถามข้อมูลเพิ่มเติม"
            color="primary"
            hide-details
            class="mb-6"
          ></v-checkbox>

          <v-btn type="submit" color="error" block large :loading="loading">
            <v-icon left>mdi-send</v-icon>
            ส่งรายงานปัญหา
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>

    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
      top
      right
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn text @click="snackbar.show = false">ปิด</v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router'; // If you want to redirect after submission

const router = useRouter();

// Form fields
const problemCategory = ref(null);
const problemTitle = ref('');
const problemDescription = ref('');
const attachments = ref([]);
const allowContact = ref(true); // Default to true

// Select options
const categories = ref([
  'ข้อผิดพลาดทางเทคนิค (Technical Bug)',
  'ประสิทธิภาพของแอป (Performance Issue)',
  'ปัญหาการเข้าสู่ระบบ (Login Issue)',
  'ฟีเจอร์ไม่ทำงาน (Feature Malfunction)',
  'การแสดงผลผิดปกติ (Display Glitch)',
  'คำแนะนำ/ข้อเสนอแนะ (Suggestion/Feedback)',
  'อื่นๆ (Other)'
]);

// UI state
const loading = ref(false); // For submit button loading state
const reportForm = ref(null); // Reference to the v-form component for validation

// Snackbar state
const snackbar = reactive({
  show: false,
  message: '',
  color: 'success',
  timeout: 3000,
});

// --- Methods ---

const submitReport = async () => {
  // Validate the form first
  const { valid } = await reportForm.value.validate();

  if (valid) {
    loading.value = true;
    errorMessage.value = ''; // Clear previous errors

    console.log('Sending problem report...');
    console.log('Category:', problemCategory.value);
    console.log('Title:', problemTitle.value);
    console.log('Description:', problemDescription.value);
    console.log('Attachments:', attachments.value.map(file => file.name));
    console.log('Allow contact:', allowContact.value);

    // Simulate API call to send report
    try {
      // In a real application, you would send this data to your backend API
      // Example using fetch (you might use Axios or similar for more complex cases):
      // const formData = new FormData();
      // formData.append('category', problemCategory.value);
      // formData.append('title', problemTitle.value);
      // formData.append('description', problemDescription.value);
      // attachments.value.forEach((file, index) => {
      //   formData.append(`attachment${index}`, file);
      // });
      // formData.append('allowContact', allowContact.value);

      // const response = await fetch('/api/report-problem', {
      //   method: 'POST',
      //   body: formData, // Use formData for file uploads
      // });

      // if (!response.ok) {
      //   throw new Error('Failed to submit report');
      // }

      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

      showSnackbar('รายงานปัญหาของคุณถูกส่งเรียบร้อยแล้ว! ขอบคุณสำหรับข้อมูล', 'success', 5000);

      // Reset form fields after successful submission
      resetForm();
      
      // Optionally redirect user
      // router.push('/dashboard'); 

    } catch (error) {
      console.error("Error submitting report:", error);
      showSnackbar(`เกิดข้อผิดพลาดในการส่งรายงาน: ${error.message}`, 'error', 5000);
    } finally {
      loading.value = false;
    }
  } else {
    showSnackbar('กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง', 'warning', 3000);
  }
};

const resetForm = () => {
  problemCategory.value = null;
  problemTitle.value = '';
  problemDescription.value = '';
  attachments.value = [];
  allowContact.value = true;
  reportForm.value.resetValidation(); // Clear validation errors
};

// Utility function for Snackbar
const showSnackbar = (message, color = 'success', timeout = 3000) => {
  snackbar.message = message;
  snackbar.color = color;
  snackbar.timeout = timeout;
  snackbar.show = true;
};
</script>

<style scoped>
/* Optional: Custom styling if needed */
.v-card-title {
  font-weight: bold;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  padding-bottom: 16px;
}
</style>