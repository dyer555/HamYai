<template>
  <v-sheet class="mx-auto" width="300">
    <v-form ref="form">
      <v-text-field v-model="email" label="E-mail"></v-text-field>
      <v-text-field
        v-model="password"
        label="Password"
        type="password"
      ></v-text-field>
      <div class="d-flex flex-column">
        <v-btn class="mt-4" color="success" block @click="doLogin">
          Login
        </v-btn>
        <v-btn class="mt-4" color="error" block @click="reset">
          Reset Form
        </v-btn>
      </div>
    </v-form>
  </v-sheet>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    async doLogin() {
      if (!this.email || !this.password) {
        alert("กรุณากรอกอีเมลและรหัสผ่าน");
        return;
      }

      try {
        // ใช้ proxy ของ Vite แทน localhost:7000
        const response = await axios.post("http://localhost:7000/login", {
          email: this.email,
          password: this.password,
        });

        if (response.data.status === "ok") {
          localStorage.setItem("token", response.data.token);
          alert("เข้าสู่ระบบสำเร็จ!");
          this.$router.push("/showData");
        } else {
          alert(response.data.message);
          this.reset();
        }
      } catch (error) {
        console.error(error);
        alert("เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
      }
    },
    reset() {
      this.email = "";
      this.password = "";
    },
  },
};
</script>
