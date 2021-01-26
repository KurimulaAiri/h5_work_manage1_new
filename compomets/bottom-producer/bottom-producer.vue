/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/17
* @Description:出品方面板
*/
<template name='bottom-producer'>
	<view>
		<view class="bottom-illustration-wrap">
			<view class='bottom-illustration-view'>
				<view class='bottom-illustration-line' :style="{borderTopColor:color}"></view>
				<view class='bottom-illustration-text' :style="{backgroundColor:textBgColor,color:color}">由厦门流通宝科技提供技术服务
					<view>{{version}}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name:'bottom-producer',
		/**
		 * 组件的属性列表
		 */
		props: {
			textBgColor: { // 属性名
				type: String, // 类型（必填），目前接受的类型包括：String, Number, Boolean, Object, Array, null（表示任意类型）
				value: 'white', // 属性初始值（可选），如果未指定则会根据类型选择一个
				observer: function(newVal, oldVal) {} // 属性被改变时执行的函数（可选），也可以写成在methods段中定义的方法名字符串, 如：'_propertyChange'
			},
			color: { // 属性名
				type: String, // 类型（必填），目前接受的类型包括：String, Number, Boolean, Object, Array, null（表示任意类型）
				value: '#d47c2f', // 属性初始值（可选），如果未指定则会根据类型选择一个
				observer: function(newVal, oldVal) {} // 属性被改变时执行的函数（可选），也可以写成在methods段中定义的方法名字符串, 如：'_propertyChange'
			},
			version:{
				type: String,
			}	
		},
		data() {
			return {
				// version: 'V2.9.15',
			}
		},
		methods: {
			
		}
	}
</script>

<style>
	.bottom-illustration-wrap {
		height: 80rpx;
		padding: 40rpx 20rpx;
		position: relative;
		padding-top: 80rpx;
	}

	.bottom-illustration-view {
		width: 100%;
		height: 100%;
		position: relative;
	}

	.bottom-illustration-line {
		border-top: 1rpx solid #d47c2f;
	}

	.bottom-illustration-text {
		position: absolute;
		width: 380rpx;
		height: 36rpx;
		right: 50%;
		margin-right: -175rpx;
		margin-top: -18rpx;
		color: #d47c2f;
		background-color: white;
		text-align: center;
		font-size: 26rpx;
	}
</style>
