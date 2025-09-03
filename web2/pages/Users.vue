<template>
  <v-container>
    <h1 class="text-h4 mb-6">ผู้ใช้งานระบบ (Users)</h1>

    <v-card class="elevation-6 pa-5">
      <v-card-title class="d-flex align-center justify-space-between mb-4">
        <span>รายชื่อผู้ใช้งาน</span>
        <v-spacer></v-spacer>
        <v-text-field
          v-model="search"
          append-inner-icon="mdi-magnify"
          label="ค้นหาผู้ใช้งาน"
          single-line
          hide-details
          variant="outlined"
          density="compact"
          class="mr-4"
          style="max-width: 300px;"
        ></v-text-field>
        <v-btn color="primary" @click="addUser">
          <v-icon left>mdi-plus</v-icon>
          เพิ่มผู้ใช้งาน
        </v-btn>
      </v-card-title>

      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="users" :search="search"
          :items-per-page="10"
          class="elevation-1"
          item-value="id"
          no-data-text="ไม่พบข้อมูลผู้ใช้งาน"
          no-results-text="ไม่พบผู้ใช้งานที่ตรงกับการค้นหา"
          :loading="loadingTable" loading-text="กำลังโหลดข้อมูลผู้ใช้งาน..."
        >
          <template v-slot:item.role="{ item }">
            <v-chip
              :color="getRoleColor(item.role)"
              label
              size="small"
              class="text-uppercase"
            >
              {{ item.role }}
            </v-chip>
          </template>

          <template v-slot:item.status="{ item }">
            <v-icon :color="item.isActive ? 'green' : 'red'">
              {{ item.isActive ? 'mdi-check-circle' : 'mdi-close-circle' }}
            </v-icon>
            {{ item.isActive ? 'ใช้งาน' : 'ระงับ' }}
          </template>

          <template v-slot:item.actions="{ item }">
            <v-btn
              icon="mdi-pencil"
              size="small"
              variant="text"
              color="blue"
              class="mr-1"
              @click="editUser(item)"
              title="แก้ไข"
            ></v-btn>
            <v-btn
              icon="mdi-delete"
              size="small"
              variant="text"
              color="red"
              @click="confirmDelete(item)"
              title="ลบ"
            ></v-btn>
          </template>

          <template v-slot:bottom>
            </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title class="headline bg-blue-lighten-5">
          {{ formTitle }}
        </v-card-title>
        <v-card-text class="py-4">
          <v-form ref="userForm" @submit.prevent="saveUser">
            <v-text-field
              v-model="editedUser.firstName"
              label="ชื่อจริง"
              :rules="[v => !!v || 'กรุณากรอกชื่อจริง']"
              variant="outlined"
              density="compact"
              class="mb-3"
            ></v-text-field>
            <v-text-field
              v-model="editedUser.lastName"
              label="นามสกุล"
              :rules="[v => !!v || 'กรุณากรอกนามสกุล']"
              variant="outlined"
              density="compact"
              class="mb-3"
            ></v-text-field>
            <v-text-field
              v-model="editedUser.email"
              label="อีเมล"
              :rules="[v => !!v || 'กรุณากรอกอีเมล', v => /.+@.+\..+/.test(v) || 'อีเมลไม่ถูกต้อง']"
              variant="outlined"
              density="compact"
              type="email"
              class="mb-3"
            ></v-text-field>
            <v-select
              v-model="editedUser.role"
              :items="roles"
              label="บทบาท"
              :rules="[v => !!v || 'กรุณาเลือกบทบาท']"
              variant="outlined"
              density="compact"
              class="mb-3"
            ></v-select>
            <v-checkbox
              v-model="editedUser.isActive"
              label="เปิดใช้งานบัญชี"
              color="primary"
            ></v-checkbox>
            <v-card-actions class="pt-4">
              <v-spacer></v-spacer>
              <v-btn color="blue-grey" @click="closeDialog">ยกเลิก</v-btn>
              <v-btn color="primary" type="submit" :loading="loadingSave">บันทึก</v-btn>
            </v-card-actions>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-dialog v-model="deleteDialog" max-width="400px">
      <v-card>
        <v-card-title class="headline bg-red-lighten-5">ยืนยันการลบ</v-card-title>
        <v-card-text class="py-4">
          คุณต้องการลบผู้ใช้งาน <strong>{{ deletingUser?.firstName }} {{ deletingUser?.lastName }}</strong> ใช่หรือไม่?
          การดำเนินการนี้ไม่สามารถย้อนกลับได้
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue-grey" @click="closeDeleteDialog">ยกเลิก</v-btn>
          <v-btn color="red" @click="deleteUserConfirm" :loading="loadingDelete">ลบ</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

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
import { ref, reactive, computed, onMounted, nextTick } from 'vue';


const search = ref('');
const dialog = ref(false);
const deleteDialog = ref(false);


const loadingTable = ref(false); 
const loadingSave = ref(false);  
const loadingDelete = ref(false); 

const headers = ref([
  { title: 'ชื่อจริง', key: 'firstName' },
  { title: 'นามสกุล', key: 'lastName' },
  { title: 'อีเมล', key: 'email' },
  { title: 'บทบาท', key: 'role' },
  { title: 'สถานะ', key: 'status' },
  { title: 'การกระทำ', key: 'actions', sortable: false },
]);


const users = ref([]);



const defaultUser = { id: null, firstName: '', lastName: '', email: '', role: 'viewer', isActive: true };
const editedUser = reactive({ ...defaultUser });
const editedIndex = ref(-1); 


const deletingUser = ref(null);


const userForm = ref(null);

const roles = ref(['admin', 'editor', 'viewer']);

const snackbar = reactive({
  show: false,
  message: '',
  color: 'success',
  timeout: 3000,
});


const formTitle = computed(() => {
  return editedIndex.value === -1 ? 'เพิ่มผู้ใช้งานใหม่' : 'แก้ไขผู้ใช้งาน';
});




const getRoleColor = (role) => {
  switch (role) {
    case 'admin': return 'deep-purple';
    case 'editor': return 'blue';
    case 'viewer': return 'grey';
    default: return 'grey';
  }
};


const fetchUsers = async () => {
  loadingTable.value = true;
  try {
  


    await new Promise(resolve => setTimeout(resolve, 500));
    users.value = []; // Initially empty

    showSnackbar('โหลดข้อมูลผู้ใช้งานสำเร็จ', 'success');
  } catch (error) {
    console.error("Error fetching users:", error);
    showSnackbar('ไม่สามารถโหลดข้อมูลผู้ใช้งานได้', 'error');
  } finally {
    loadingTable.value = false;
  }
};

// Add new user
const addUser = () => {
  Object.assign(editedUser, defaultUser);
  editedIndex.value = -1;
  dialog.value = true;
  nextTick(() => {
    userForm.value?.resetValidation();
  });
};

// Edit existing user
const editUser = (userItem) => {
  editedIndex.value = users.value.indexOf(userItem);
  Object.assign(editedUser, userItem);
  dialog.value = true;
  nextTick(() => {
    userForm.value?.resetValidation();
  });
};

// Save user (add or update)
const saveUser = async () => {
  const { valid } = await userForm.value.validate();

  if (valid) {
    loadingSave.value = true;
    try {
      if (editedIndex.value > -1) {
      

        console.log('Simulating update user:', editedUser);
       
        Object.assign(users.value[editedIndex.value], editedUser);

        showSnackbar('อัปเดตข้อมูลผู้ใช้งานเรียบร้อยแล้ว', 'success');
      } else {
        
        console.log('Simulating add new user:', editedUser);
        const newId = Math.max(...users.value.map(u => u.id || 0)) + 1; 
        users.value.push({ ...editedUser, id: newId });

        showSnackbar('เพิ่มผู้ใช้งานใหม่เรียบร้อยแล้ว', 'success');
      }
      closeDialog();
     
    } catch (error) {
      console.error("Error saving user:", error);
      showSnackbar('เกิดข้อผิดพลาดในการบันทึกข้อมูล', 'error');
    } finally {
      loadingSave.value = false;
    }
  } else {
    showSnackbar('กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง', 'warning');
  }
};

// Close Add/Edit dialog
const closeDialog = () => {
  dialog.value = false;
  nextTick(() => {
    Object.assign(editedUser, defaultUser);
    editedIndex.value = -1;
    userForm.value?.reset();
  });
};


const confirmDelete = (userItem) => {
  deletingUser.value = userItem;
  deleteDialog.value = true;
};

const deleteUserConfirm = async () => {
  if (!deletingUser.value) return;

  loadingDelete.value = true;
  try {
    

    console.log('Simulating delete user:', deletingUser.value.id);

    const index = users.value.indexOf(deletingUser.value);
    if (index > -1) {
      users.value.splice(index, 1);
    }

    showSnackbar('ลบผู้ใช้งานเรียบร้อยแล้ว', 'success');
    closeDeleteDialog();
    
  } catch (error) {
    console.error("Error deleting user:", error);
    showSnackbar('เกิดข้อผิดพลาดในการลบผู้ใช้งาน', 'error');
  } finally {
    loadingDelete.value = false;
  }
};


const closeDeleteDialog = () => {
  deleteDialog.value = false;
  deletingUser.value = null;
};


const showSnackbar = (message, color = 'success', timeout = 3000) => {
  snackbar.message = message;
  snackbar.color = color;
  snackbar.timeout = timeout;
  snackbar.show = true;
};


onMounted(() => {
  fetchUsers(); 
});
</script>

<style scoped>
.v-card-title.d-flex {
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}
.v-data-table .v-btn {
  min-width: 32px;
  padding: 0;
}
</style>