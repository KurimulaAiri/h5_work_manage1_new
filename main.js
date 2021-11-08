import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false
import moment from 'moment'

moment.locale('zh-cn');
Vue.prototype.$moment = moment
App.mpType = 'app'

const app = new Vue({
    ...App
	
})

app.$mount()
