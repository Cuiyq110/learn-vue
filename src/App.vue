<template>
    <div>
        <Student></Student>
        <School></School>
        {{ msg }}
    </div>
</template>

<script>
// 引入组件
import Student from './components/Student.vue'
import School from './components/School.vue'

export default {
    name: 'App',

    components: {
        Student,
        School
    },
    data() {
        return {
            msg: 'hello world'
        }
    }
}
</script>

<style></style>