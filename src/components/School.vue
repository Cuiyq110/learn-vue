<template>
    <div class="demo">
        <h2>学校名称:{{ Name }}</h2>
        <h2>学校地址:{{ Address }}</h2>
        <button @click="showName">点我提示学校名称</button>
    </div>
</template>

<script>
export default {
    name: 'SchoolL',
    data() {
        return {
            Name: '尚硅谷',
            Address: '北京'
        }
    },
    methods: {
        showName() {
            alert(this.Name)
        }
    }
}
</script>

<style>
.demo {
    background-color: orange;
}
</style>