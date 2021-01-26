/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/25
* @Description:收件人手机号搜索
*/
<template>
	<view>
		<view class="list" v-for="item in list" :key='item'>
		  <view class="information">
		    <view class="time">
		      {{item.order_time}}
		    </view>
		    <view class="number">
		      订单编号: {{item.logistic_code}}
		    </view>
		  </view>
		  <view class="inquire" :data-code='item.logistic_code' @tap="goParticulars">
		    <image src="../../../static/images/cha.png"></image>
		  </view>
		</view>
		<view v-if="list.length == 0 ? true : false" class='no-data'>最近1月没有包裹信息</view>
	</view>
</template>

<script>
	import Http from '../../../static/utils/http.js'
	export default {
		onLoad:function(options){
			this.list = JSON.parse(options.list)
		},
		data() {
			return {
				list: []
			}
		},
		methods: {
			goParticulars: function (e) {
			    let logistic_code = e.currentTarget.dataset.code
			    console.log(logistic_code)
			    uni.showLoading({
			      title: '请求中...',
			    }),
			      Http.get('logistics100', { "logistic_code": logistic_code }).then((res) => {
			        uni.hideLoading()
			        if (res.data.success) {
			          let data = res.data.data;
			          if (data.State == -1) { // 提示没有订单信息
			            uni.showModal({
			              title: '提示',
			              content: res.data.message,
			              showCancel: false,
			            })
			          } else if (data.State == 1) {
			            let exprsslist = data.exprsslist;
			            let exprsslistIndex = 0;
			            if (exprsslist.length > 1) {
			              let exprsslistArr = [];
			              for (let i = 0; i < exprsslist.length && i < 6; i++) {
			                exprsslistArr.push(exprsslist[i].abbre_name)
			              }
			              uni.showActionSheet({
			                itemList: exprsslistArr,
			                success: function (res) {
			                  exprsslistIndex = res.tapIndex;
			                  uni.navigateTo({
			                    url: '/pages/checkExpress/searchExpress-info/searchExpress-info?state=1&&eps_shipper_code='
			                      + exprsslist[exprsslistIndex].en_abbre
			                      + "&&logistic_code=" + data.logistic_code
			                      + "&&logistic_name=" + exprsslist[exprsslistIndex].abbre_name
			                  })
			                },
			                fail: function (res) {
			                }
			              })
			            } else {
			              uni.navigateTo({
			                url: '/pages/checkExpress/searchExpress-info/searchExpress-info?state=1&&eps_shipper_code='
			                  + exprsslist[0].en_abbre
			                  + "&&logistic_code=" + data.logistic_code
			                  + "&&logistic_name=" + exprsslist[0].abbre_name
			              })
			            }
			          } else if (res.data.data.State == 2) {//自己的快递
			            uni.navigateTo({
			              url: '/pages/checkExpress/searchExpress-info/searchExpress-info?state=2&&eps_shipper_code='
			                + res.data.data.param.eps_shipper_code
			                + "&&logistic_code=" + res.data.data.param.logistic_code
			                + "&&logistic_name=" + res.data.data.param.abbre_name
			            })
			          }
			        } else {
			          uni.showModal({
			            title: '提示',
			            content: res.data.message,
			            showCancel: false,
			          })
			        }
			      })
			  }
		}
	}
</script>

<style>
page {
  background-color: rgb(242, 246, 250)
}
.list {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 710rpx;
  height: 136rpx;
  border-radius: 20rpx;
  background-color: white;
  margin: 20rpx 20rpx 0 20rpx;
  padding: 0 30rpx;
  box-sizing: border-box;
}
.information {
  display: flex;
  flex-direction:column;
  justify-content:space-between;
  height: 100%;
  padding: 30rpx 0;
  box-sizing: border-box;
}
.inquire {
  width: 114rpx;
  height: 114rpx;
}
.inquire image {
  width: 100%;
  height: 100%;
}
.time {
  font-size: 30rpx;
  color: rgb(51, 51, 51)
}
.number {
  font-size: 24rpx;
  color: rgb(102, 102, 102)
}

</style>
