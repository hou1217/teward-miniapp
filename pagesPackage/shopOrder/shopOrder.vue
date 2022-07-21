<template>
    <view class="container">
        <!-- <view class='top'>
    <text>所属店铺</text>
    <view class='shopName'>{{'' === shopName ? '全部' : shopName}}</view>
  </view> -->
        <searchTime id="searchTime" :showRelated="false" ref="searchTimeRef" :circle="circle" @timeRange="timeRangeEvent"></searchTime>
		<view class="tips">数据统计范围：已打单取号的订单数据（每隔30分钟更新一次）</view>
        <view class="middle">
            <view class="track" @tap="gotoMyOrder">我的快递</view>
            <view class="track_cont">
                <view class="item">
                    <button @tap.stop.prevent="onTrack" class="track_box open_type" id="0">
                        <view class="til">待揽收</view>
                        <view class="num">{{ recNoTotal }}</view>
                    </button>
                </view>
                <view class="item">
                    <button @tap.stop.prevent="onTrack" class="track_box open_type" id="1">
                        <view class="til">运输中</view>
                        <view class="num">{{ transTotal }}</view>
                    </button>
                </view>
                <view class="item">
                    <button @tap.stop.prevent="onTrack" class="track_box open_type" id="2">
                        <view class="til">已签收</view>
                        <view class="num">{{ signTotal }}</view>
                    </button>
                </view>
            </view>
        </view>
        <view class="middle">
            <view class="track">异常快递
				<view class="selfSettings" @tap="goAbnormalSetting">自定义异常配置</view>
			</view>
            <view class="track_cont">
                <view class="item">
                    <button @tap.stop.prevent="onAbnormal" class="abnormal_box open_type" id="0">
                        <view class="til">超时未揽收</view>
                        <view class="sub_til">取号已超过{{noSendSet}}天</view>
                        <view class="num">{{ overTimeNoSendCount }}</view>
                    </button>
                </view>
                <view class="item">
                    <button @tap.stop.prevent="onAbnormal" class="abnormal_box open_type" id="1">
                        <view class="til">超时未签收</view>
                        <view class="sub_til">发货已超过{{noSignSet}}天</view>
                        <view class="num">{{ overTimeNoSignCount }}</view>
                    </button>
                </view>
                <view class="item">
                    <button @tap.stop.prevent="onAbnormal" class="abnormal_box open_type" id="2">
                        <view class="til">拒收(退件)</view>
                        <view class="sub_til"></view>
                        <view class="num">{{ rebackCount }}</view>
                    </button>
                </view>
            </view>
        </view>
        <!-- <view class='middle'>
    <view class='track'>我的问题件
      <text class="set-tips" catchtap="goSetting">设置提醒</text>
    </view>
    <view class='track_cont'>
      <view class='item'>
        <button catchtap="onProblem" class='track_box open_type' data-type="0">
          <view class='til'>待回复</view>
          <view class='num'>{{noReplyNum}}</view>
        </button>
      </view>
      <view class='item'>
        <button catchtap="onProblem" class='track_box open_type' data-type="1">
          <view class='til'>已回复</view>
          <view class='num'>{{yesReplyNum}}</view>
        </button>
      </view>
    </view>
  </view> -->
  <!-- 授权弹窗 -->
  <van-popup :show="authVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeAuthPopup" @click-overlay="closeAuthPopup">
  	<view class="authPrinterTotol">
  		<view class="closePopup" @tap="closeAuthPopup">x</view>
  		<view class="authText">欢迎使用中通快递管家</view>
  		<button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
  			<image src="/static/images/wxIco.png" class="wxIco"></image>
  			<view>微信授权</view>
  		</button>
  	</view>
  </van-popup>
    </view>
		
    <!-- <van-popup show="{{showModal}}" bind:close="closePopup">
  <view class="modal-content">
    <view class="title">提示</view>
    <view class="content">关注“中通快递管家”公众号，及时接收消息</view>
    <view class="button">
      <view>取消</view>
      <view>关注公众号</view>
    </view>
  </view>
</van-popup> -->
</template>

<script>
import searchTime from '../../pages/components/searchTime/searchTime';
import vanPopup from '../../components/popup/index';
import { findWithCountParamsMini, wxGetUserInfo, wxLogin, miniappLogin, getWeChatUserInfo, queryWayBillCountMini, getAbnormalDeploysMini } from '../../utils/service';
import regeneratorRuntime from '../../libs/regenerator';
import { showToast } from '../../utils/util';
const app = getApp();
const attentionUrl =
    'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247484113&idx=1&sn=087bdfcddbb7a16f25e42dd80354df14&chksm=ebe5da6ddc92537b167515d87f4e327cca86a0b201cfa3601e6120dfb419587640db5a16da23&token=1781815802&lang=zh_CN#rd';
export default {
    components: {
        searchTime,
        vanPopup
    },
    data() {
        return {
            normal: '输入运单号/订单号/收件人/手机号查询',
            isTime: false,
            circle: '/static/pages/images/info_circle.png',
            shopList: [],

            //  店铺列表
            shopId: '',

            //选择查询的店铺ID
            shopName: '',

            //选择查询的店铺
            shopIdList: [],

            //选择查询的店铺ID列表
            beforeDate: '',

            //查询起始时间
            afterDate: '',

            //查询结束时间
            recNoTotal: 0,

            //待揽收
            transTotal: 0,

            //运输中
            signTotal: 0,

            //已签收
            blProbTotal: 0,

            //问题件
            overTimeNoRecCount: 0,

            //超时未揽收
            overTimeNoSignCount: 0,

            //超时未签收
            overTimeNoSendCount: 0,

            //超时未发货
            noReplyNum: 0,

            //未回复问题件数量
            //已回复问题件数量
            yesReplyNum: 0,

            authVisible: false,
            searchValue: '',
			noSendSet: 1,
			noSignSet: 1,
			rebackCount: 0,
			firstLoading: true
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '快件跟踪'
        });
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {
        //获得searchTime组件
        // this.searchTime = this.$mp.page.selectComponent('#searchTime');
		
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function (e) {
		if (!this.handleUserAuth()) return false
		this.getAbnormalDays()
		this.$refs.searchTimeRef.searchBlock({
		    curr: 1
		});
		this.firstLoading = false
		if (!this.firstLoading) {
			this.queryVariousIndices();
			this.countMiniProblemInfo();
		}
		
    },
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {
        uni.stopPullDownRefresh();
		if (!this.handleUserAuth()) return false
		this.getAbnormalDays()
        this.queryVariousIndices();
        this.countMiniProblemInfo();
    },
    methods: {
		goAbnormalSetting() {
			if (!this.handleUserAuth()) return false
		    uni.navigateTo({
		        url: `/pagesPackage/abnormal/abnormalSettings`
		    });
		},
		// 小程序端异常配置查询
		getAbnormalDays() {
			if (!this.handleUserAuth()) {
			    return;
			}
			getAbnormalDeploysMini({
				deployTypes: JSON.stringify([1, 2])
			}).then(res => {
				if (!res.status) {
					uni.showToast({
					    title: '查询异常配置失败',
					    icon: 'none',
					    duration: 2000
					});
				    return;
				}
				const abnormalList = res.result || []
				abnormalList.forEach(item => {
					if (item.deployType === 1) {
						this.noSendSet = item.deployValue
					}
					if (item.deployType === 2) {
						this.noSignSet = item.deployValue
					}
				})
			})
		},
        // checkAccount(){
        //   wxLogin().then(res =>
        //     getWeChatUserInfo({code:res.code})).then((data) => {
        //       if (data.status && !data.result) {
        //         this.showFollowModal()
        //       }
        //   })
        // },
        // showFollowModal () {
        //   wx.showModal({
        //     title: '提示',
        //     content: '关注“中通快递管家”公众号，及时接收消息',
        //     cancelText: '取消',
        //     confirmText: '去关注',
        //     confirmColor: '#3B95FA',
        //     success (res) {
        //       console.log(res)
        //       if (res.confirm) { // 点击确认
        //         wx.navigateTo({
        //           url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(attentionUrl)}`,
        //         })
        //       }
        //     }
        //   })
        // },
        // closePopup () {
        //   this.setData({
        //     showModal: false
        //   })
        // },
        // 判断登录授权
        handleUserAuth: function () {
            if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        if (!app.globalData.store.getters || !app.globalData.store.getters.mobile) {
                            wxLogin()
                                .then((res) => miniappLogin(res))
                                .then((res) => {
                                    if (!res) {
                                        uni.showModal({
                                            title: '温馨提示',
                                            content: '登录后才可进行更多操作，请登录',
                                            cancelText: '暂不登录',
                                            confirmText: '立即登录',
                                            cancelColor: '#333333',
                                            confirmColor: '#3B95FA',
                                            success: function (res) {
                                                uni.hideLoading();

                                                if (res.confirm) {
                                                    uni.navigateTo({
                                                        url: '/pages/authorization/authorization'
                                                    });
                                                } else if (res.cancel) {
                                                    //
                                                }
                                            }
                                        });
                                        return false;
                                    } else {
                                        return true;
                                    }
                                });
                        } else {
                            return true;
                        }
                    }
                });
                return false;
            }

            return true;
        },
getUserInfo: function(e) {
			if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
				uni.hideLoading();
				this.closeAuthPopup();
				console.log('用户拒绝授权');
				return;
			}
		
			login().then(() => {
				wxGetUserInfo().then(() => {
					this.searchOrderList();
					this.setData({
						isLogin: false
					});
				});
				this.closeAuthPopup();
				let params = {
					eventId: '00002'
				};
				setBuriedPoint(params);
			});
		},
		// 关闭授权弹窗
		closeAuthPopup: function() {
			this.setData({
				authVisible: false
			});
		},
		touchmove() {
			console.log('占位：函数 touchmove 未声明');
		},
        // 快件跟踪
        onTrack: function (e) {
            const eventId = ['waiting_collection', 'in_transit', 'logistics_signed'];
            app.mtj.trackEvent(eventId[parseInt(e.currentTarget.id)]);
            const temp = this.$refs.searchTimeRef.$data;
            uni.setStorageSync('searchTime', {
                curr: temp.curr,
                before: temp.date.before,
                after: temp.date.after,
                shopId: temp.shopId,
                shopName: temp.shopName
            });
			if (!this.handleUserAuth()) return false
            uni.navigateTo({
                url: `/pages/order/order?current=${parseInt(e.currentTarget.id)}`
            });
        },

        // 异常订单
        onAbnormal: function (e) {
            const eventId = ['overdue_delivery', 'overdue_collection', 'overdue_no_signed'];
            app.mtj.trackEvent(eventId[parseInt(e.currentTarget.id)]);
            const temp = this.$refs.searchTimeRef.$data;
            uni.setStorageSync('searchTime', {
                curr: temp.curr,
                before: temp.date.before,
                after: temp.date.after,
                shopId: temp.shopId,
                shopName: temp.shopName
            });
			if (!this.handleUserAuth()) return false
            uni.navigateTo({
                url: `/pagesPackage/abnormal/abnormal?current=${parseInt(e.currentTarget.id)}`
            });
        },

        // 问题件
        onProblem: function (e) {
            const temp = this.$refs.searchTimeRef.$data;
            uni.setStorageSync('searchTime', {
                curr: temp.curr,
                before: temp.date.before,
                after: temp.date.after,
                shopId: temp.shopId,
                shopName: temp.shopName
            });
            const param = JSON.stringify({
                before: temp.date.before,
                after: temp.date.after,
                shopId: temp.shopId,
                shopName: temp.shopName,
                noReplyNum: this.noReplyNum,
                yesReplyNum: this.yesReplyNum
            });
            const type = e.target.dataset.type;
            uni.navigateTo({
                url: '/pagesPackage/my-problem/index?param=' + param + '&type=' + type
            });
        },

        // 时间范围查询
        timeRangeEvent: function () {
            app.mtj.trackEvent('logistics_screening');
            const temp = this.$refs.searchTimeRef.$data;
            this.setData({
                beforeDate: temp.date.before,
                afterDate: temp.date.after,
                shopId: temp.shopId,
                shopName: temp.shopName
            });
			if (!this.handleUserAuth()) {
			    return;
			}
            this.queryVariousIndices();
            this.countMiniProblemInfo();
        },

        //统计问题件数量
        countMiniProblemInfo: function () {
			if (!this.handleUserAuth()) {
                return;
            }
			let param = {
                shopIds: JSON.stringify(this.shopId),
				querydate: JSON.stringify([this.beforeDate, this.afterDate])
                // startTime: this.beforeDate,
                // endTime: this.afterDate,
            };

            queryWayBillCountMini(param).then((data) => {
                if (data.status) {
                    this.setData({
                        rebackCount: data.result.backCount,
                        recNoTotal: data.result.noRecCount,
						transTotal: data.result.transportCount,
						signTotal: data.result.signCount
                    });
                }
            });
        },

        //查询各个状态总量
        queryVariousIndices: async function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            let param = {
                shopIds: JSON.stringify(this.shopId),
				querydate: JSON.stringify([this.beforeDate, this.afterDate])
                // startTime: this.beforeDate,
                // endTime: this.afterDate,
            };

            try {
                const res = await findWithCountParamsMini(param);
                uni.hideLoading();

                if (!res.status) {
					uni.showToast({
					    title: res.message,
					    icon: 'none',
					    duration: 2500
					});
                    return;
                }

                const total = res.result || [];
				total.forEach(item => {
					if (item.deployType === 1) {
						this.overTimeNoSendCount = item.deployCount
					}
					if (item.deployType === 2) {
						this.overTimeNoSignCount = item.deployCount
					}
				})
                // this.setData({
                //     recNoTotal: total.recNoTotal,
                //     transTotal: total.transTotal,
                //     signTotal: total.signTotal,
                //     overTimeNoRecCount: total.overTimeNoRecCount,
                //     overTimeNoSignCount: total.overTimeNoSignCount,
                //     overTimeNoSendCount: total.overTimeNoSendCount
                // });
            } catch (e) {
                console.log('系统异常', e);
            }
        },

        // 搜索框查询
        searchEvent: function (e) {
            this.setData({
                searchValue: e.detail
            });
			if (!this.handleUserAuth()) {
			    return;
			}
            this.queryVariousIndices();
			this.countMiniProblemInfo()
        },

        /**
         * 关注公众号设置
         */
        goSetting() {
            uni.navigateTo({
                url: `/pages/reminder-settings/reminder-settings`
            });
        },

        gotoMyOrder() {
            console.log('占位：函数 gotoMyOrder 未声明');
        }
    }
};
</script>
<style scoped lang="scss">
	.tips {
		padding: 14rpx 20rpx;
		color: #FF9700;
		background-color: #FEFAF3;
		font-size: 24rpx;
	}
	.selfSettings {
		color: #3B95FA;
		font-size: 26rpx;
	}
.top {
    padding: 20rpx 30rpx;
    background-color: #fff;
    font-size: 30rpx;
    color: #333;
    border-bottom: 1px solid #ccc;
}
.shopName {
    float: right;
}
.search {
    position: relative;
    padding: 20rpx 30rpx;
    background-color: #fff;
}
.day {
    display: inline-block;
    width: 116rpx;
    height: 50rpx;
    line-height: 50rpx;
    text-align: center;
    margin-right: 20rpx;
    font-size: 28rpx;
    color: #ccc;
    border-radius: 25rpx;
    border: 1px solid #ccc;
}
.curr {
    color: #fff;
    border-color: #3b95fa;
    background-color: #3b95fa;
}
.time {
    position: absolute;
    right: 30rpx;
    top: 50%;
    margin-top: -17rpx;
    width: 38rpx;
    height: 35rpx;
}

.middle {
    margin-top: 20rpx;
    background-color: #fff;
    font-size: 30rpx;
}
.track {
    padding: 20rpx 30rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.track_cont {
    padding: 20rpx 0;
    font-size: 0;
    border-top: 1px solid #e6e6e6;
}
.item {
    display: inline-block;
    width: calc(100% / 3);
    border-right: 1px solid #e6e6e6;
    box-sizing: border-box;
    vertical-align: top;
    text-align: center;
}
.item:nth-child(3) {
    border-right: none;
}
.track_box {
    padding: 30rpx 0 20rpx 0;
}
.abnormal_box {
    padding: 10rpx 0 20rpx 0;
}
.til,
.sub_til,
.num {
    text-align: center;
}
.til {
    font-size: 28rpx;
    color: #666;
}
.sub_til {
    font-size: 22rpx;
	min-height: 22rpx;
    color: #999;
    margin-top: 8rpx;
}
.num {
    font-size: 56rpx;
    color: #3B95FA;
    margin-top: 15rpx;
}
.set-tips {
    float: right;
    color: #3b95fa;
}

.modal-content {
    width: 560rpx;
    /* height: 324rpx; */
    padding-top: 40rpx;
    border-radius: 10rpx;
}

.modal-content .title {
    color: #333333;
    font-weight: 600;
    text-align: center;
    line-height: 46rpx;
    font-size: 34rpx;
}

.modal-content .content {
    font-size: 30rpx;
    line-height: 45rpx;
    color: #666666;
    padding: 20rpx 90rpx;
    text-align: center;
}

.modal-content .button {
    display: flex;
    /* height: 50rpx; */
    border-top: 1rpx solid #d2d3d5;
}

.modal-content .button view {
    flex: 1;
    text-align: center;
    padding: 20rpx;
    font-size: 32rpx;
    font-weight: 500;
}

.modal-content .button view:first-child {
    border-right: 1rpx solid #d2d3d5;
    color: #333333;
}

.modal-content .button view:last-child {
    color: #3b95fa;
}
</style>
