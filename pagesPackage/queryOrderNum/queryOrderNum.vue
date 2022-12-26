<template>
  <view class="container">
    <view class="queryOrderNum">
      <view class="radiusContainer">
        <image class="searchImage"
               src="/static/pages/images/searchImage@3x.png"></image>
        <input type="text"
               class="searchInput"
               :focus="focusInput"
               @focus="searchInput"
               v-model.trim="inputValue"
               placeholder="请输入或扫描运单号" />
        <image class="scanImage"
               src="https://fscdn.zto.com/fs21/M02/BC/A1/CgRRhWOZqJaAc732AAAGwGbWk44414.png"
               @tap.stop="getOrderNumByCode"></image>
      </view>
      <text class="searchBtn"
            @tap="imediateOrder">搜索</text>
    </view>
    <!-- 提示，仅支查询中通快递 -->
    <view class="tips">支持查询中通、圆通、申通、韵达、顺丰、宅急送、百世、EMS</view>

    <!-- 查询历史 -->
    <view v-if="showHistory"
          class="queryHistory">
      <view class="history-header"
            v-if="historyList.length > 0">
        <view class="historyTitle">查询历史</view>
        <uni-icons type="trash-filled"
                   @tap="clearHistory"
                   size="22"></uni-icons>
      </view>
      <!-- 历史单号列表 -->
      <view class="history-list">
        <view class="scrollItem"
              @tap="selectCurrent(item)"
              v-for="(item, index) in historyList"
              :key="index">
          <view class="history-num">{{ item.text }}</view>
          <image class="delete-icon"
                 src="/static/pages/images/cancel.png"
                 @tap.stop="deleteHistory(index)"></image>
        </view>
      </view>
    </view>
    <view v-else
          class="null-content">
      <image src="../static/image/kong_wss@2x.png"
             class="null-image"></image>
      <view class="null-text">没有匹配到搜索结果，请重新查询～</view>
    </view>
    <!-- 手机号验证 -->
    <van-popup :show="phoneVisible"
               custom-class="popup"
               position="center"
               @touchmove.native.stop.prevent="touchmove"
               @click-overlay="onClosePhone">
      <view class="phone-box">
        <view class="phone-header">身份验证</view>
        <image class="close-btn"
               @tap.stop="onClosePhone"
               src="/pagesPackage/static/image/shanchu@2x.png"></image>
        <view class="phone-input-volumn"><input class="phone-input"
                 type="number"
                 maxlength="11"
                 v-model.trim="phone"
                 placeholder="请输入寄件人或收件人的手机号再次确认" /></view>
        <view class="bottom-btn">
          <view class="cancel-btn"
                @tap="onClosePhone">取消</view>
          <view class="confirm-btn"
                @tap="phoneSearch">确认</view>
        </view>
      </view>
    </van-popup>
  </view>
</template>

<script>
// pages/deployFunctions/queryOrderNum.js
import { isNumber, isMobile } from '../../utils/util.js';
import { setBuriedPoint, getTraceInfo } from '../../utils/service.js';
import vanPopup from '../../components/popup/index';
export default {
  components: {
    vanPopup
  },
  data() {
    return {
      historyList: [],
      allHistoryList: {},
      // 单号查询历史
      // 输入框中的当前值
      inputValue: '',
      focusInput: false,
      toView: '',
      scrollTop: 0,
      showHistory: false,
      phoneVisible: false,
      phone: '',
      openId: ''
    };
  },
	/**
	 * 生命周期函数--监听页面加载
	 */ onLoad: function (options) {
    // 如果是从其它页面进入页面，获取传入的单号参数
    let billCode = options.billCode || '';

    if (billCode) {
      this.setData({
        inputValue: billCode
      });
      this.imediateOrder()
    } // 埋点

    let params = {
      eventId: '45005'
    };
    try {
      setBuriedPoint(params).catch(err => {
        console.log('埋点异常：' + err)
      });
    } catch (e) {
      console.log('埋点异常：' + e)
      //TODO handle the exception
    }

  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    const that = this;
    that.phone = ''
    this.focusInput = true
    this.openId = getApp().globalData.store.getters ? getApp().globalData.store.getters.mobile : null
    console.log(getApp().globalData.store.getters)
    try {
      // 加载磁盘中存储的单号查询历史列表
      console.log(uni.getStorageSync('historyList'))
      this.allHistoryList = uni.getStorageSync('historyList') || {}

      that.setData({
        historyList: this.allHistoryList[this.openId] || []
      });
      // uni.getStorage({
      // 	key: 'historyList',

      // 	success(res) {
      // 		const historyList = res.data;
      // 		that.setData({
      // 			historyList
      // 		});
      // 	}
      // });
    } catch (e) {
      that.setData({
        historyList: []
      });
    }
  },
  methods: {
    clearInput() {
      this.$nextTick(() => {
        this.inputValue = ''
      })
    },
    phoneSearch() {
      if (!isMobile(this.phone)) {
        uni.showToast({
          title: '请输入正确的手机号',
          icon: 'none',
          duration: 1500
        });
        return;
      }
      this.imediateOrder()
    },
    onClosePhone() {
      this.phone = '';
      this.phoneVisible = false;
    },
    touchmove(e) {
      console.log(e);
    },
    deleteHistory(index) {
      const that = this
      uni.showModal({
        title: '',
        cancelColor: '#999999',
        confirmColor: '#0659EE',
        content: '你确定要删除本条搜索历史吗？',
        success: function (res) {
          if (res.confirm) {
            that.historyList.splice(index, 1);
            that.allHistoryList[that.openId] = that.historyList
            uni.setStorageSync('historyList', that.allHistoryList);
          } else if (res.cancel) {
            console.log('用户点击取消');
          }
        }
      })

    },
    /**
     * 点击输入的input值
     * @param e
     */
    searchInput() {
      this.showHistory = true;
      this.focusInput = true
    },

    /**
     *  清空输入的单号
     */
    clearInput() {
      this.setData({
        inputValue: ''
      });
    },

    /**
     * 搜索
     */
    async imediateOrder() {
      // 将当前搜索记录存入缓存
      const self = this; // 校验运单号是否符合规则
      const reg = /^[A-Za-z0-9]+$/
      this.inputValue = this.inputValue.replace(/\s*/g, "")
      if (!this.inputValue) {
        uni.showToast({
          title: '请输入运单号',
          icon: 'none',
          mask: true
        });
        return false
      }
      if (!reg.test(this.inputValue)) {
        uni.showToast({
          title: '请输入正确的运单号',
          icon: 'none',
          mask: true
        });
        return false
      }
      // 跳转到‘订单轨迹’页面
      const historyList = [...this.historyList];
      // 如果列表中已经存在，删除旧值，重新插入容器顶部
      const historyIndex = historyList.findIndex((item) => item.text === this.inputValue)
      try {
        uni.showLoading();
        const res = await getTraceInfo({
          billCode: this.inputValue,
          phone: this.phone
        });
        uni.hideLoading();
        if (res.status) {
          this.phoneVisible = false;
          if (res.result) {
            if (historyIndex === -1) {
              historyList.unshift({
                text: this.inputValue,
                phone: this.phone
              });
            } else {
              if (historyList[historyIndex].phone === this.phone) {
                historyList.splice(historyIndex, 1);
              }
              historyList.unshift({
                text: this.inputValue,
                phone: this.phone
              });
            }
            // if (historyList.indexOf(this.inputValue) !== -1) {
            // 	historyList.splice(historyList.indexOf(this.inputValue), 1);
            // }

            // historyList.unshift(this.inputValue); // 最多保存4条检索记录

            if (historyList.length > 10) {
              historyList.splice(historyList.length - 1, 1);
            } // 保存到磁盘
            this.historyList = historyList;
            this.allHistoryList[this.openId] = historyList
            uni.setStorage({
              key: 'historyList',
              data: this.allHistoryList
            });
            console.log(uni.getStorageSync('historyList'))
            uni.navigateTo({
              url: `/pagesPackage/orderWay/index?billCode=${res.result.billCode}&expressNo=${res.result.expressNo}&phone=${this.phone}`
            });
          } else {
            this.phone = ''
            this.showHistory = false
          }

        } else {
          if (res.statusCode === '110' || res.statusCode === 110) {
            this.phone = ''
            this.phoneVisible = true;
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            });
          }
        }
      } catch (err) {
        console.warn('查询运单', err);
      }

      // 埋点

      // let params = {
      //     eventId: '45006'
      // };
      // setBuriedPoint(params);
    },

    /**
     * 简单校验运单号是否符合规则
     * 长度为 5～14 位的字符串
     * @param {String} param0
     */
    validBillCode({ code = '' }) {
      return code && code.length > 4 && code.length <= 14;
    },

    /**
     * 清楚历史记录
     */
    clearHistory() {
      let that = this;
      try {
        uni.showModal({
          title: '',
          cancelColor: '#999999',
          confirmColor: '#0659EE',
          content: '你确定要清空搜索历史吗？',
          success: function (res) {
            if (res.confirm) {
              console.log('用户点击确定');
              that.setData({
                historyList: []
              });
              that.allHistoryList[that.openId] = []
              uni.setStorage({
                key: 'historyList',
                data: that.allHistoryList
              });
              // uni.removeStorageSync('historyList');
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        });
      } catch (e) { }
    },

    /**
     * 选择当前记录
     * @param e
     */
    selectCurrent(item) {
      this.inputValue = item.text
      this.phone = item.phone
      this.imediateOrder()
    },

    /**
     * 通过扫一扫获取运单号
     */
    getOrderNumByCode() {
      const self = this;
      uni.scanCode({
        success(res) {
          console.log(res);

          if (isNumber(res.result)) {
            self.setData({
              inputValue: res.result
            });
          } else {
            uni.showToast({
              title: '未识别到运单号',
              icon: 'none'
            });
          }
        }
      });
    },

    upper() {
      console.log('占位：函数 upper 未声明');
    },

    lower() {
      console.log('占位：函数 lower 未声明');
    },

    scroll() {
      console.log('占位：函数 scroll 未声明');
    }
  }
};
</script>
<style lang="scss">
.phone-box {
  background: #ffffff;
  border-radius: 16rpx;
  width: 640rpx;
  position: relative;
  .close-btn {
    position: absolute;
    right: 20rpx;
    top: 37rpx;
    width: 34rpx;
    height: 34rpx;
  }
  .phone-header {
    padding-top: 30rpx;
    font-size: 34rpx;
    text-align: center;
    font-weight: 500;
    color: #333333;
  }
  .phone-input-volumn {
    padding: 40rpx 20rpx;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.1);
    .phone-input {
      font-size: 30rpx;
      font-weight: 400;
      height: 80rpx;
      border-radius: 8rpx;
      border: 2rpx solid #979797;
      text-align: center;
    }
  }
  .bottom-btn {
    display: flex;
    width: 100%;
    .cancel-btn {
      width: calc(50% - 2rpx);
      font-size: 34rpx;
      font-weight: 500;
      color: #999999;
      text-align: center;
      padding: 30rpx 0;
      border-right: 2rpx solid rgba(0, 0, 0, 0.1);
    }
    .confirm-btn {
      width: 50%;
      font-size: 34rpx;
      font-weight: 500;
      color: #0659ee;
      text-align: center;
      padding: 30rpx 0;
    }
  }
}
.null-content {
  padding-top: 230rpx;
  text-align: center;
  .null-image {
    width: 280rpx;
    height: 240rpx;
  }
  .null-text {
    padding-top: 20rpx;
    font-size: 26rpx;
    font-weight: 400;
    color: #9b9b9b;
  }
}
.history-list {
  display: flex;
  align-items: center;
  padding: 0 20rpx;
  flex-wrap: wrap;
}
.history-header {
  padding: 28rpx 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .historyTitle {
    font-size: 30rpx;
    font-weight: 500;
    color: #333333;
  }
}
.tips {
  background-color: #ffffff;
  padding: 0 20rpx 15rpx 20rpx;
  font-size: 26rpx;
  font-weight: 400;
  color: #999999;
}
.queryOrderNum {
  background-color: #ffffff;
  padding: 15rpx 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .radiusContainer {
    position: relative;
    width: 630rpx;
    .searchImage {
      position: absolute;
      top: 20rpx;
      left: 30rpx;
      width: 30rpx;
      height: 30rpx;
    }
    .searchInput {
      border-radius: 36rpx;
      border: 2rpx solid #0659ee;
      height: 68rpx;
      padding-left: 70rpx;
      font-size: 28rpx;
    }
    .scanImage {
      position: absolute;
      width: 32rpx;
      height: 32rpx;
      top: 50%;
      right: 32rpx;
      transform: translateY(-50%);
      z-index: 1000;
    }
  }
  .searchBtn {
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
  }
}
.title {
  font-size: 30rpx;
  color: #333333;
}
.inputBox {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.QRImg {
  width: 40rpx;
  height: 40rpx;
  margin-top: 30rpx;
}

.rowLine {
  width: 690rpx;
  border-bottom: 1px solid #e6e6e6;
}

.queryBtn {
  width: 690rpx;
  height: 80rpx;
  line-height: 80rpx;
  color: #ffffff;
  margin: 10rpx auto;
  background-color: #0659ee;
  margin-top: 60rpx;
  font-size: 32rpx;
}

.queryHistory {
}

.historyBox {
  padding: 0 20rpx;
}
.scrollItem {
  background: #efefef;
  border-radius: 34rpx;
  border: 2rpx solid #e5e5e5;
  padding: 10rpx 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-right: 24rpx;
  margin-bottom: 28rpx;
  .history-num {
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
    padding-right: 16rpx;
  }
  .delete-icon {
    background: #d0d0d0;
    border-radius: 50%;
    width: 30rpx;
    height: 30rpx;
  }
}

.historyArrow {
  width: 30rpx;
  height: 30rpx;
}

.deleteImg {
  width: 26rpx;
  height: 30rpx;
}
.clearHistory {
  text-align: center;
  background-color: #ffffff;
  justify-content: center;
}
</style>
