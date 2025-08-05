import Vue from 'vue'
// import Vue from 'vue/dist/vue.js' // 使用本地的vue.js
import App from './App.vue'

Vue.config.productionTip = false

// new Vue({
//     el: '#app',
//     render: h => h(App),
// })

new Vue({
    el: '#app',
    render: h => h(App),
    data: {
        msg: 'hello world'
    }
})
console.log('hello world')
