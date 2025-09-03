<template>
  <div>
    <h2>{{ title }}</h2>
    <div>
      step0<input type="number" v-model="counter" />

      <h2>{{ counter }}</h2>
      <p>Counter: {{ counter }}</p>
      <p>Double: {{ doubleCounter }}</p>

      <button @click="increment">Increment</button>

      <div>
        fname: <input type="text" v-model="fname" />
        lname: <input type="text" v-model="lname" />
      </div>

      <div>
        <input v-model="counter" type="number" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "default",
  props: {
    title: {
      type: String,
      required: true,
    },
  },
  emits: {
    counterChanged: (value) => typeof value === "number",
  },
  data() {
    return {
      counter: 4,
      fname: "",
      lname: "",
    };
  },
  computed: {
    doubleCounter() {
      return this.counter * 2;
    },
  },
  watch: {
    counter(newValue, oldValue) {
      console.log(`Counter changed from ${oldValue} to ${newValue}`);
      this.$emit("counterChanged", newValue);
    },
  },
  mounted() {
    console.log("เริ่มโหลด");
  },
  methods: {
    increment() {
      console.log("increment called");
      this.counter++;
      console.log("ชื่อ:", this.fname);
      console.log("นามสกุล:", this.lname);
    },
  },
};
</script>
