import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false
import moment from 'moment'


moment.locale('zh-cn');
//百度统计
var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?0bf401e785f6de0a6f43a33fd39f3427";
  var s = document.getElementsByTagName("script")[0]; 
  s.parentNode.insertBefore(hm, s);
})();

Vue.prototype.$moment = moment
App.mpType = 'app'

const app = new Vue({
    ...App
	
})

Vue.config.ignoredElements = [...Vue.config.ignoredElements, 'wx-open-launch-weapp']
app.$mount()
