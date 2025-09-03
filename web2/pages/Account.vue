<template>
  <v-container>
    <h1 class="text-h4 mb-6">ข้อมูลบัญชีผู้ใช้ (Account Information)</h1>

    <v-card class="elevation-6 mb-6">
      <v-card-title class="text-h6 bg-blue-lighten-4">
        ข้อมูลส่วนตัว (Personal Details)
        <v-btn
          icon="mdi-pencil"
          variant="text"
          size="small"
          class="ml-2"
          @click="isEditingPersonal = !isEditingPersonal"
        ></v-btn>
      </v-card-title>
      <v-card-text class="py-4">
        <v-row v-if="!isEditingPersonal">
          <v-col cols="12" md="6">
            <p class="text-subtitle-1"><strong>ชื่อจริง:</strong> {{ user.firstName }}</p>
          </v-col>
          <v-col cols="12" md="6">
            <p class="text-subtitle-1"><strong>นามสกุล:</strong> {{ user.lastName }}</p>
          </v-col>
          <v-col cols="12" md="6">
            <p class="text-subtitle-1"><strong>อีเมล:</strong> {{ user.email }}</p>
          </v-col>
          <v-col cols="12" md="6">
            <p class="text-subtitle-1"><strong>เบอร์โทรศัพท์:</strong> {{ user.phone || 'ยังไม่ได้ระบุ' }}</p>
          </v-col>
        </v-row>

        <v-form v-else @submit.prevent="savePersonalDetails">
          <v-text-field
            v-model="editedUser.firstName"
            label="ชื่อจริง"
            variant="outlined"
            density="compact"
            class="mb-3"
          ></v-text-field>
          <v-text-field
            v-model="editedUser.lastName"
            label="นามสกุล"
            variant="outlined"
            density="compact"
            class="mb-3"
          ></v-text-field>
          <v-text-field
            v-model="editedUser.email"
            label="อีเมล"
            variant="outlined"
            density="compact"
            type="email"
            class="mb-3"
            disabled
            hint="ไม่สามารถแก้ไขอีเมลได้"
            persistent-hint
          ></v-text-field>
          <v-text-field
            v-model="editedUser.phone"
            label="เบอร์โทรศัพท์"
            variant="outlined"
            density="compact"
            class="mb-3"
          ></v-text-field>
          <v-btn type="submit" color="success" class="mr-2">บันทึก</v-btn>
          <v-btn color="grey" @click="cancelEditPersonal">ยกเลิก</v-btn>
        </v-form>
      </v-card-text>
    </v-card>

    <v-card class="elevation-6 mb-6">
      <v-card-title class="text-h6 bg-orange-lighten-4">
        การตั้งค่าความปลอดภัย (Security Settings)
      </v-card-title>
      <v-card-text class="py-4">
        <v-list density="compact">
          <v-list-item
            prepend-icon="mdi-lock-reset"
            title="เปลี่ยนรหัสผ่าน"
            subtitle="ตั้งรหัสผ่านใหม่เพื่อความปลอดภัย"
            @click="changePassword"
          ></v-list-item>
          <v-list-item
            prepend-icon="mdi-shield-account"
            title="การยืนยันตัวตนสองชั้น (2FA)"
            subtitle="เพิ่มความปลอดภัยอีกระดับ"
            @click="toggleTwoFactor"
          >
            <template v-slot:append>
              <v-switch
                v-model="user.twoFactorEnabled"
                color="primary"
                hide-details
                inset
                @click.stop="toggleTwoFactor"
              ></v-switch>
            </template>
          </v-list-item>
        </v-list>
      </v-card-text>
    </v-card>

    <v-card class="elevation-6">
      <v-card-title class="text-h6 bg-red-lighten-4">
        การจัดการบัญชี (Account Management)
      </v-card-title>
      <v-card-text class="py-4">
        <v-list density="compact">
          <v-list-item
            prepend-icon="mdi-account-cancel-outline"
            title="ปิดบัญชี"
            subtitle="ข้อมูลของคุณจะถูกลบออกจากระบบ (ไม่สามารถย้อนกลับได้)"
            class="text-red"
            @click="deleteAccount"
          ></v-list-item>
        </v-list>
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
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router'; // สำหรับการนำทางไปยังหน้าอื่น

const router = useRouter();

// --- Reactive State for User Data ---
// ข้อมูลผู้ใช้จำลอง (ในแอปจริงจะดึงมาจาก API)
const user = reactive({
  firstName: 'สมชาย',
  lastName: 'ใจดี',
  email: 'somchai.jaidee@example.com',
  phone: '081-234-5678',
  twoFactorEnabled: true,
});

// ข้อมูลที่ใช้สำหรับการแก้ไข (จะถูก copy มาจาก user)
const editedUser = reactive({ ...user });

const isEditingPersonal = ref(false); // สถานะการแก้ไขข้อมูลส่วนตัว

// --- Snackbar State ---
const snackbar = reactive({
  show: false,
  message: '',
  color: 'success',
  timeout: 3000,
});

// --- Methods / Functions ---

// โหลดข้อมูลผู้ใช้เมื่อ Component ถูก Mount
onMounted(() => {
  // ในสถานการณ์จริง: ดึงข้อมูลผู้ใช้จาก API และอัปเดต 'user' reactive object
  console.log('Fetching user data...');
  // Simulate API call delay
  setTimeout(() => {
    // สมมติว่านี่คือข้อมูลที่ได้จาก API
    // user.firstName = 'ข้อมูลใหม่จาก API';
    // Object.assign(user, { ...newDataFromApi });
    console.log('User data loaded.');
  }, 500);
});

// บันทึกข้อมูลส่วนตัวที่แก้ไข
const savePersonalDetails = () => {
  // ในสถานการณ์จริง: ส่ง editedUser ไปยัง API เพื่ออัปเดตข้อมูล
  console.log('Saving personal details:', editedUser);
  // Simulate API call
  setTimeout(() => {
    Object.assign(user, editedUser); // อัปเดตข้อมูล user หลัก
    isEditingPersonal.value = false;
    showSnackbar('บันทึกข้อมูลส่วนตัวเรียบร้อยแล้ว!', 'success');
  }, 700);
};

// ยกเลิกการแก้ไขข้อมูลส่วนตัว
const cancelEditPersonal = () => {
  Object.assign(editedUser, user); // ย้อนข้อมูล editedUser กลับไปเป็น user หลัก
  isEditingPersonal.value = false;
};

// เปลี่ยนรหัสผ่าน (นำทางไปยังหน้าเปลี่ยนรหัสผ่าน)
const changePassword = () => {
  console.log('Navigating to change password page...');
  router.push('/change-password'); // สมมติว่ามี route /change-password
  showSnackbar('กำลังนำทางไปหน้าเปลี่ยนรหัสผ่าน', 'info');
};

// สลับสถานะ 2FA
const toggleTwoFactor = () => {
  // ในสถานการณ์จริง: ส่งสถานะ 2FA ไปยัง API เพื่ออัปเดต
  console.log('Toggling 2FA to:', user.twoFactorEnabled);
  // Simulate API call
  setTimeout(() => {
    // ถ้า API ตอบกลับสำเร็จ
    showSnackbar(`การยืนยันตัวตนสองชั้นถูก ${user.twoFactorEnabled ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}`, 'info');
  }, 500);
};

// ปิดบัญชี
const deleteAccount = () => {
  if (confirm('คุณแน่ใจหรือไม่ว่าต้องการปิดบัญชี? การดำเนินการนี้ไม่สามารถย้อนกลับได้!')) {
    // ในสถานการณ์จริง: ส่งคำขอปิดบัญชีไปยัง API
    console.log('Deleting account...');
    // Simulate API call
    setTimeout(() => {
      showSnackbar('บัญชีของคุณถูกปิดแล้ว', 'error', 5000);
      // หลังปิดบัญชี อาจจะ redirect ไปหน้า Login หรือ Home
      router.push('/login');
    }, 1000);
  }
};

// ฟังก์ชันสำหรับแสดง Snackbar
const showSnackbar = (message, color = 'success', timeout = 3000) => {
  snackbar.message = message;
  snackbar.color = color;
  snackbar.timeout = timeout;
  snackbar.show = true;
};
</script>

<style scoped>
.v-card-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  padding: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12); /* subtle separator */
}
.v-list-item {
  min-height: 48px; /* Standard height for list items */
}
</style>