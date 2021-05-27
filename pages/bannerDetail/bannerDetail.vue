/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/20
* @Description:搜索
*/
<template>
	<view>
		 <web-view :src="url"></web-view> 
			<dragBall2></dragBall2>
	</view>
</template>

<script>
	import dragBall2 from '../../components/geek-cat-dragball/drag_ball2.vue'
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
		components: {
		  dragBall2
		},
		mounted() {
			var a = document.getElementsByClassName('uni-page-head')[0]
			var b = document.getElementsByClassName('uni-placeholder')[0]
			a.style.display = 'none';
			b.style.display = 'none';
			var c = document.getElementsByTagName('iframe')[0]
			c.className = 'snow-container'; //设置为新的
			
		},
		methods: {
				//返回选择寄件点
				returnPoint() {
					uni.redirectTo({
						url: '../express/SelectDeliveryPoint'
					})
				}
		}
	}
</script>

<style>
.returnPoint {
	      z-index: 9999;
	          position: fixed;
	              right: 25px;
	          bottom: 10%;
	          font-size: 16px;
		   
	}
	.returnPoint .img{
		    width: 150rpx;
		    height: 150rpx;
		
		}

	.returnPoint .returnPoint-icon {
		font-family: iconfont;
		transform: rotate(180deg);
		font-size: 16px;
		margin-right: 2px;
	}
	
</style>
