<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import backgroundImg from "@/assets/images/845136.png"; // รูปพื้นหลัง

const baseUrl = "http://localhost:7000"; // API Base URL
const router = useRouter();
const dialog = ref(false);
const isEditing = ref(false);
const books = ref([]);

const DEFAULT_RECORD = {
  id: "",
  email: "",
  password: "",
  status: "",
  image: "imfahuia.jpg", // ค่าเริ่มต้น
};

const record = ref({ ...DEFAULT_RECORD });
const selectedFile = ref(null);
const imagePreview = ref("");

const headers = [
  { title: "ID", key: "id" },
  { title: "Email", key: "email" },
  { title: "Password", key: "password" },
  { title: "Status", key: "status" },
  { title: "Image", key: "image" },
  { title: "Actions", key: "actions", sortable: false },
];

// โหลดข้อมูลผู้ใช้
async function fetchData() {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(baseUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    books.value = res.data.rows;
  } catch (error) {
    alert("โหลดข้อมูลล้มเหลว: " + error.message);
    // redirect ไปหน้า login หาก token ไม่ถูกต้อง
    if (error.response && error.response.status === 403) {
      localStorage.removeItem("token");
      router.push("/login");
    }
  }
}

// Logout
function logout() {
  localStorage.removeItem("token");
  router.push("/login");
}

// เลือกรูปภาพ
function onFileChange(event) {
  const file = event.target.files[0];
  if (file) {
    selectedFile.value = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target.result;
    };
    reader.readAsDataURL(file);
    record.value.image = file.name;
  }
}

// เพิ่มข้อมูล
function add() {
  isEditing.value = false;
  record.value = { ...DEFAULT_RECORD };
  selectedFile.value = null;
  imagePreview.value = "";
  dialog.value = true;
}

// แก้ไขข้อมูล
function edit(id) {
  const found = books.value.find((b) => b.id === id);
  if (found) {
    isEditing.value = true;
    record.value = { ...found };
    selectedFile.value = null;
    imagePreview.value = `${baseUrl}/uploads/${found.image}`;
    dialog.value = true;
  }
}

// ลบข้อมูล
async function remove(id) {
  if (confirm("คุณแน่ใจว่าต้องการลบสมาชิกนี้?")) {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${baseUrl}/delete-user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      await fetchData();
    } catch (error) {
      alert("ลบข้อมูลล้มเหลว: " + error.message);
    }
  }
}

// บันทึกข้อมูล (เพิ่ม/แก้ไข)
async function save() {
  try {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("email", record.value.email);
    formData.append("password", record.value.password);
    formData.append("status", record.value.status);

    if (selectedFile.value) {
      formData.append("photo", selectedFile.value); // ชื่อ field ที่ backend ต้องการ
    } else {
      formData.append("photoName", record.value.image); // ชื่อรูปเดิม
    }

    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    };

    if (isEditing.value) {
      await axios.post(`${baseUrl}/edit-user/${record.value.id}`, formData, config);
    } else {
      await axios.post(`${baseUrl}/add-user`, formData, config);
    }

    dialog.value = false;
    selectedFile.value = null;
    imagePreview.value = "";
    await fetchData();
  } catch (error) {
    alert("บันทึกข้อมูลล้มเหลว: " + error.message);
  }
}

// รีเซต
function reset() {
  dialog.value = false;
  record.value = { ...DEFAULT_RECORD };
  selectedFile.value = null;
  imagePreview.value = "";
  fetchData();
}

// เมื่อโหลดหน้าจอ
onMounted(() => {
  const token = localStorage.getItem("token");
  if (!token) {
    router.push("/login");
    return;
  }
  fetchData();
});
</script>

<template>
  <div
    :style="{
      backgroundImage: `url(${backgroundImg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      position: 'relative',
      padding: '32px',
      boxSizing: 'border-box',
    }"
  >
    <v-sheet
      border
      rounded
      class="pa-4 elevation-3 transparent-sheet"
      style="max-width: 1200px; margin: auto"
    >
      <v-data-table
        :headers="headers"
        :items="books"
        :hide-default-footer="books.length < 11"
        class="rounded-xl transparent-table"
        item-value="id"
      >
        <template #top>
          <v-toolbar flat color="blue-grey-lighten-5" class="rounded-lg mb-4">
            <v-toolbar-title class="text-primary">
              <v-icon
                color="primary"
                icon="mdi-account"
                size="x-small"
                start
              ></v-icon>
              ข้อมูลสมาชิก
            </v-toolbar-title>
            <v-spacer></v-spacer>
            <v-btn
              color="primary"
              variant="elevated"
              prepend-icon="mdi-plus"
              rounded="xl"
              class="text-white"
              @click="add"
            >
              เพิ่มสมาชิก
            </v-btn>
            <v-btn color="warning" @click="logout">Logout</v-btn>
          </v-toolbar>
        </template>

        <template #item="{ item, columns }">
          <tr>
            <td v-for="column in columns" :key="column.key">
              <template v-if="column.key === 'image'">
                <v-img
                  :src="`${baseUrl}/uploads/${item.image}`"
                  width="50"
                  height="50"
                  class="rounded"
                  cover
                />
              </template>
              <template v-else-if="column.key === 'actions'">
                <div class="d-flex ga-2 justify-end">
                  <v-icon
                    color="indigo-darken-1"
                    icon="mdi-pencil"
                    size="small"
                    @click="edit(item.id)"
                    class="me-2 cursor-pointer"
                  ></v-icon>
                  <v-icon
                    color="red-darken-2"
                    icon="mdi-delete"
                    size="small"
                    @click="remove(item.id)"
                    class="cursor-pointer"
                  ></v-icon>
                </div>
              </template>
              <template v-else>
                {{ item[column.key] }}
              </template>
            </td>
          </tr>
        </template>

        <template #no-data>
          <v-btn
            prepend-icon="mdi-backup-restore"
            rounded="lg"
            variant="tonal"
            color="secondary"
            @click="reset"
          >
            โหลดข้อมูลใหม่
          </v-btn>
        </template>
      </v-data-table>
    </v-sheet>

    <v-dialog v-model="dialog" max-width="600">
      <v-card
        :subtitle="isEditing ? 'Update member data' : 'Create new member'"
        :title="isEditing ? 'Edit Member' : 'Add Member'"
        class="rounded-xl"
      >
        <template #text>
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="record.email"
                label="Email"
                outlined
                density="comfortable"
                prepend-inner-icon="mdi-email"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="record.password"
                label="Password"
                type="password"
                outlined
                density="comfortable"
                prepend-inner-icon="mdi-lock"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-select
                v-model="record.status"
                :items="['yes', 'no']"
                label="Status"
                outlined
                density="comfortable"
                prepend-inner-icon="mdi-check-circle"
              />
            </v-col>
            <v-col cols="12" md="6">
              <label class="d-block mb-2">เลือกรูปภาพ</label>
              <input type="file" accept="image/*" @change="onFileChange" />
              <v-img
                v-if="imagePreview"
                :src="imagePreview"
                alt="Preview"
                max-width="150"
                max-height="150"
                class="mt-2 rounded"
                contain
              />
            </v-col>
          </v-row>
        </template>
        <v-divider />
        <v-card-actions class="bg-surface-light pa-4">
          <v-btn variant="tonal" color="grey" @click="dialog = false"
            >ยกเลิก</v-btn
          >
          <v-spacer />
          <v-btn color="primary" class="text-white" @click="save">บันทึก</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style>
.transparent-sheet {
  background-color: transparent !important;
  box-shadow: none !important;
}

.transparent-table {
  background-color: transparent !important;
  box-shadow: none !important;
}

.v-data-table {
  font-size: 0.95rem;
  color: white !important;
}

.cursor-pointer {
  cursor: pointer;
}
</style>

