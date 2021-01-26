/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/25
* @Description:地区搜索
*/
<template>
	<view>
		<view class="top">地区搜索</view>
		<view class='section'>
		  <view class='section-left'>华东：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='山东'>山东</view>
		    <view class='section-right-view' @tap='goBack' data-place='江苏'>江苏</view>
		    <view class='section-right-view' @tap='goBack' data-place='安徽'>安徽</view>
		    <view class='section-right-view' @tap='goBack' data-place='浙江'>浙江</view>
		    <view class='section-right-view' @tap='goBack' data-place='福建'>福建</view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'></view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='江西'>江西</view>
		    <view class='section-right-view' @tap='goBack' data-place='上海'>上海</view>
		    <view class='section-right-view-none'></view>
		    <view class='section-right-view-none'></view>
		    <view class='section-right-view-none'></view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'>华南：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='广东'>广东</view>
		    <view class='section-right-view' @tap='goBack' data-place='广西'>广西</view>
		    <view class='section-right-view' @tap='goBack' data-place='海南'>海南</view>
		    <view class='section-right-view-none'></view>
		    <view class='section-right-view-none'></view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'>华中：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='湖北'>湖北</view>
		    <view class='section-right-view' @tap='goBack' data-place='湖南'>湖南</view>
		    <view class='section-right-view' @tap='goBack' data-place='河南'>河南</view>
		    <view class='section-right-view-none'></view>
		    <view class='section-right-view-none'></view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'>华北：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='北京'>北京</view>
		    <view class='section-right-view' @tap='goBack' data-place='天津'>天津</view>
		    <view class='section-right-view' @tap='goBack' data-place='河北'>河北</view>
		    <view class='section-right-view' @tap='goBack' data-place='山西'>山西</view>
		    <view class='section-right-view' @tap='goBack' data-place='内蒙古'>内蒙古</view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'>西北：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='宁夏'>宁夏</view>
		    <view class='section-right-view' @tap='goBack' data-place='新疆'>新疆</view>
		    <view class='section-right-view' @tap='goBack' data-place='青海'>青海</view>
		    <view class='section-right-view' @tap='goBack' data-place='陕西'>陕西</view>
		    <view class='section-right-view' @tap='goBack' data-place='甘肃'>甘肃</view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'>西南：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='四川'>四川</view>
		    <view class='section-right-view' @tap='goBack' data-place='云南'>云南</view>
		    <view class='section-right-view' @tap='goBack' data-place='贵州'>贵州</view>
		    <view class='section-right-view' @tap='goBack' data-place='西藏'>西藏</view>
		    <view class='section-right-view' @tap='goBack' data-place='重庆'>重庆</view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'>东北：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='辽宁'>辽宁</view>
		    <view class='section-right-view' @tap='goBack' data-place='吉林'>吉林</view>
		    <view class='section-right-view' @tap='goBack' data-place='黑龙江'>黑龙江</view>
		    <view class='section-right-view-none'></view>
		    <view class='section-right-view-none'></view>
		  </view>
		</view>
		<view class='section'>
		  <view class='section-left'>港澳：</view>
		  <view class='section-right'>
		    <view class='section-right-view' @tap='goBack' data-place='台湾'>台湾</view>
		    <view class='section-right-view' @tap='goBack' data-place='香港'>香港</view>
		    <view class='section-right-view' @tap='goBack' data-place='澳门'>澳门</view>
		    <view class='section-right-view-none'></view>
		    <view class='section-right-view-none'></view>
		  </view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			goBack:function(option){
			    let place = option.currentTarget.dataset.place;
			    console.log(place)
			    uni.setStorageSync('area_search', place);
			    uni.navigateBack({
			      delta: 1,
			    })
			  },
		}
	}
</script>

<style>
page{
  width: calc(100% - 30px);
  padding: 0 15px;
  font-size: 13px;
  color: #333;
}
.top{
  height: 38px;
  line-height: 38px;
}
.section{
  display: flex;
  padding: 5px 0;
}
.section-left{
  flex-shrink: 0;
  width: 46px;
  height: 30px;
  line-height: 30px;
}
.section-right{
  flex-shrink: 1;
  width: 100%;
  display: flex;
  justify-content: space-between;
}
.section-right-view{
  width: 48px;
  height: 30px;
  line-height: 30px;
  border-radius: 4px;
  border: 1px solid #ccc;
  color: #777;
  text-align: center;
}
.section-right-view-none{
  width: 48px;
  height: 30px;
  line-height: 30px;
}
</style>
