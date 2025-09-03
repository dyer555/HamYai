<template>
  <v-container fluid class="fill-height">
    <v-row class="fill-height" align="center" justify="center">
      <v-col cols="12" sm="10" md="8" lg="6">
        <v-card class="elevation-12 pa-6 text-center">
          <v-card-title class="text-h4 font-weight-bold mb-4">
            <v-icon size="48" color="primary" class="mr-3">mdi-home-outline</v-icon>
            ยินดีต้อนรับสู่แอปพลิเคชันของเรา!
          </v-card-title>
          <v-card-text class="text-subtitle-1 grey--text text--darken-1 mb-6">
            นี่คือหน้าแรกของระบบจัดการของคุณ ที่คุณสามารถเข้าถึงฟังก์ชันต่างๆ
            และดูภาพรวมของข้อมูลสำคัญได้อย่างรวดเร็ว
          </v-card-text>

          <v-divider class="my-6"></v-divider>

          <v-row justify="center">
            <v-col cols="12" sm="6" md="4">
              <v-card class="elevation-4 pa-4 bg-light-blue-lighten-5">
                <v-icon size="48" color="blue" class="mb-2">mdi-account-multiple</v-icon>
                <div class="text-h5 font-weight-bold">
                  1,250
                </div>
                <div class="text-subtitle-1 text-medium-emphasis">ผู้ใช้งานทั้งหมด</div>
              </v-card>
            </v-col>
            <v-col cols="12" sm="6" md="4">
              <v-card class="elevation-4 pa-4 bg-green-lighten-5">
                <v-icon size="48" color="green" class="mb-2">mdi-check-circle-outline</v-icon>
                <div class="text-h5 font-weight-bold">
                  1,180
                </div>
                <div class="text-subtitle-1 text-medium-emphasis">ผู้ใช้งานที่เปิดใช้งาน</div>
              </v-card>
            </v-col>
            <v-col cols="12" sm="6" md="4">
              <v-card class="elevation-4 pa-4 bg-orange-lighten-5">
                <v-icon size="48" color="orange" class="mb-2">mdi-alert-circle-outline</v-icon>
                <div class="text-h5 font-weight-bold">
                  15
                </div>
                <div class="text-subtitle-1 text-medium-emphasis">รายงานปัญหาค้างอยู่</div>
              </v-card>
            </v-col>
          </v-row>

          <v-divider class="my-6"></v-divider>

          <v-card-actions class="justify-center">
            <v-btn color="primary" variant="flat" size="large" to="/users">
              <v-icon left>mdi-account-group</v-icon>
              จัดการผู้ใช้งาน
            </v-btn>
            <v-btn color="secondary" variant="outlined" size="large" to="/settings">
              <v-icon left>mdi-cog</v-icon>
              ตั้งค่าระบบ
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>