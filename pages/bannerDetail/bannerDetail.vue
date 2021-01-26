/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/20
* @Description:搜索
*/
<template>
	<view>
		 <web-view :src="url"></web-view> 
	</view>
</template>

<script>
	export default {
		onLoad:function(options){
		    let _this = this
			if (options.url) {
			  this.url = options.url
			}			
		},
		data() {
			return {
				url:''
			}
		},
		methods: {
			
		}
	}
</script>

<style>

</style>
