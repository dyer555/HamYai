<template>
  <v-card color="">
    <v-layout>
      <v-navigation-drawer
        v-model="drawer"
        :rail="rail"
        permanent
        @click="rail = false"
      >
        <v-list>
          <v-list-item
            prepend-avatar="https://preview.redd.it/01cixv5szbj71.jpg?width=640&crop=smart&auto=webp&s=b3c8cce83edfce5ce819f0c0da489724a9c16a7b"
            title="Ham Yai"
          >
            <template v-slot:append>
              <v-btn
                icon="mdi-chevron-left"
                variant="text"
                @click.stop="rail = !rail"
              ></v-btn>
            </template>
          </v-list-item>
        </v-list>

        <v-divider></v-divider>

        <v-list density="compact" nav>
          <v-list-item
            prepend-icon="mdi-home"
            title="Home"
            value="Home"
            to="/Home"  ></v-list-item>

          <v-list-item
            prepend-icon="mdi-account"
            title="Account"
            value="account"
            to="/account"  ></v-list-item>

          <v-list-item
            prepend-icon="mdi-cog"  title="Settings"
            value="settings"
            to="/settings"  ></v-list-item>

          <v-list-item
            prepend-icon="mdi-login"  title="Login"
            value="login"
            to="/login"  ></v-list-item>

          <v-list-item
            prepend-icon="mdi-bug"  title="ReportProblem"  value="report_a_problem"  to="/reportproblem"  ></v-list-item>

          <v-list-item
            prepend-icon="mdi-account-group-outline"
            title="Users"
            value="users"
            to="/users" ></v-list-item>
        </v-list>
      </v-navigation-drawer>
      <v-main style="height: 650px"></v-main>
    </v-layout>
  </v-card>
</template>

<script setup>
import { ref } from 'vue';

const drawer = ref(true);
const rail = ref(true);
</script>