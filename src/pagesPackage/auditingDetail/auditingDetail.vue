<template>
  <block v-if="statusCode !== null">
    <view v-if="statusCode === 1">
      <view class="staff-info">
        <image class="staff-bg"
               src="/static/pages/images/staff-bg.png" />
        <view class="avatar-name">
          <image class="avatar-big"
                 src="/static/pages/images/staff-big.png" />
          <text class="name">{{ staffName }}</text>
        </view>
        <image class="cooperation"
               src="/static/pages/images/cooperation.png" />
      </view>

      <view class="content">
        <view class="cell">
          <text class="label">手机号</text>
          <text class="value"
                style="color: #0659EE"
                :data-value="staffMobile"
                @tap.stop.prevent="makePhoneCallEvent(staffMobile)">{{ staffMobile }}</text>
        </view>

        <view class="cell">
          <text class="label">工号</text>
          <text class="value">{{ staffCode }}</text>
        </view>

        <view class="cell">
          <text class="label">网点名称</text>
          <text class="value">{{ staffSiteName }}</text>
        </view>
      </view>
    </view>

    <view class="content"
          v-else>
      <view class="status">
        <!-- 等待通过 -->
        <block v-if="statusCode === 0">
          <image class="status-icon"
                 src="/static/pages/images/wait.png" />
          <text class="status-text">等待通过</text>
        </block>
        <!-- 等待通过 -->

        <!-- 终止合作 -->
        <block v-else-if="statusCode === 2">
          <image class="status-icon"
                 src="/static/pages/images/warning.png" />
          <text class="status-text">终止合作</text>
        </block>
        <!-- 终止合作 -->

        <!-- 申请失败 -->
        <block v-else-if="statusCode === 3">
          <image class="status-icon"
                 src="/static/pages/images/fail.png" />
          <text class="status-text">申请失败</text>
        </block>
        <!-- 申请失败 -->

        <text class="reason"
              v-if="statusCode !== 0">原因：{{ reason }}</text>
      </view>
      <view class="x-line"></view>
      <view class="cell click"
            style="height: 94rpx"
            @tap.stop.prevent="toStaffDetail">
        <view class="value">
          <image class="avatar"
                 src="/static/pages/images/staff.png" />
          <text>{{ staffName }}</text>
        </view>
        <image class="arrow"
               src="/static/pages/images/right-arrow.png" />
      </view>
    </view>

    <view class="content">
      <view class="cell click"
            @tap.stop.prevent="toUserInfo">
        <text class="label">申请人</text>
        <view class="value">
          <text>{{ customerName }}</text>
          <image class="arrow"
                 src="/static/pages/images/right-arrow.png" />
        </view>
      </view>

      <view class="cell">
        <text class="label">店铺/公司名称</text>
        <text class="value"
              v-if="shopName">{{ shopName }}</text>
        <text class="value"
              v-else
              style="color: #999">无</text>
      </view>

      <view class="cell">
        <text class="label">件量</text>
        <text class="value">{{ avgCountValue }}</text>
      </view>

      <view class="cell">
        <text class="label">结算方式</text>
        <text class="value">{{ payWayValue }}</text>
      </view>
    </view>

    <view class="content">
      <view class="cell">
        <text class="label">申请时间</text>
        <text class="value">{{ applyDate }}</text>
      </view>

      <view class="cell"
            v-if="statusCode != 0">
        <text class="label">审核时间</text>
        <text class="value">{{ approveDate }}</text>
      </view>

      <view class="cell"
            v-if="statusCode == 2">
        <text class="label">终止时间</text>
        <text class="value">{{ stopDate }}</text>
      </view>
    </view>

    <view class="notify click"
          v-if="statusCode == 0"
          @tap="onNotifyStaff">提醒快递员审核</view>

    <view class="apply click"
          v-if="statusCode == 2 || statusCode == 3"
          @tap.stop.prevent="againApply">重新申请</view>
    <view class="stop"
          v-if="statusCode == 1">
      <view class="stop-btn"
            @tap.stop.prevent="stopCooperation">终止合作</view>
    </view>
    <van-popup :show="stopVisible"
               borderClass="pop-border-radius"
               customClass="pop-important"
               position="center"
               @touchmove.prevent="onTouchMove"
               @close="closeStopPop">
      <view class="stop-pop">
        <view class="stop-header">不合作原因</view>
        <!-- 	<image class="close-btn" @tap.stop="onClosePhone" src="/pagesPackage/static/image/shanchu@2x.png"></image> -->
        <view class="stop-input-volumn">
          <view class="stop-box">
            <!-- 	<input class="stop-input" placeholder-class="placeholder32" type="digit" v-model.trim="money" :placeholder="incrementPlaceholder" />
						<view class="stop-unit">元</view> -->
            <textarea class="stop-input"
                      placeholder="请输入不合作原因，不超过30字"
                      v-model="remark"
                      maxlength="30"
                      placeholder-class="placeholder32"
                      type="text"
                      style="height: 120rpx !important;" />
          </view>
        </view>

        <view class="bottom-btn">
          <view class="cancel-btn"
                @tap="closeStopPop">取消</view>
          <view class="confirm-btn"
                @tap="sureStopPop">完成</view>
        </view>
      </view>
    </van-popup>
  </block>
</template>

<script>
import { queryProtocolInfo, getCustomerUserInfo, terminateRelation, approveRemind, setBuriedPoint } from '../../utils/service';
import { makePhoneCall } from '../../utils/util.js';
import vanPopup from '../../components/popup/index';
const app = getApp();
export default {
  components: {
    vanPopup
  },
  data() {
    return {
      /**
       * 0-等待通过（申请中），1-申请成功（已合作），2-终止合作，3-申请失败
       */
      statusCode: null,
      reason: '',
      staffCode: '',
      staffName: '',
      staffMobile: '',
      staffSiteName: '',
      customerName: '',
      shopName: '',
      avgCount: null,
      avgCountValue: '',
      payWay: null,
      payWayValue: '',
      applyDate: '',
      approveDate: '',
      stopDate: '',
      tipVisible: true,
      amounts: {
        10: '0~50 件/天',
        15: '50~100 件/天',
        20: '100~200 件/天',
        25: '200~500 件/天',
        30: '大于 500 件/天'
      },

      /**
       * 结算方式，10：现结，20：月结
       */
      ways: {
        10: '现结',
        20: '月结'
      },
      stopVisible: false,
      remark: ''
    };
  },
	/**
	 * 生命周期函数--监听页面加载
	 */ onLoad: function (options) {
    this.setData(
      {
        staffCode: decodeURIComponent(options.staffCode),
        statusCode: options.status
      },
      () => {
        this.queryProtocolInfo();
      }
    );
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () { },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () { },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {
    uni.stopPullDownRefresh();
    this.queryProtocolInfo();
  },
  methods: {
    sureStopPop() {
      if (!this.remark) {
        uni.showToast({
          title: '请输入不合作原因',
          icon: 'none',
          mask: true
        });
        return;
      }
      terminateRelation({
        optReason: this.remark,
        empCode: this.staffCode
      })
        .then(res => {
          console.log('----res:', res)
          if (res.status) {
            this.stopVisible = false
            this.queryProtocolInfo()
          } else {
            uni.showToast({
              title: res.message || '网络错误，请稍后重试',
              icon: 'none',
              mask: true
            });
          }

        })
        .catch(err => {
          uni.showToast({
            title: err.message || '网络错误，请稍后重试',
            icon: 'none',
            mask: true
          });
        });
    },
    closeStopPop() {
      this.stopVisible = false
    },
    // 终止合作
    stopCooperation() {
      console.log('终止合作');
      this.remark = ''
      this.stopVisible = true
    },
    /**
     * 查询协议详情
     */
    queryProtocolInfo: function () {
      queryProtocolInfo({
        staffCode: this.staffCode
      })
        .then(res => {
          if (res.status && res.result) {
            const result = res.result;
            this.setData({
              statusCode: result.status,
              reason: result.remark,
              staffName: result.staffName,
              staffMobile: result.staffMobile,
              staffSiteName: result.siteName,
              customerName: result.userName,
              shopName: result.shopName,
              avgCount: result.avgCount,
              avgCountValue: this.amounts[`${parseInt(result.avgCount)}`],
              payWay: result.payWay,
              payWayValue: this.ways[`${parseInt(result.payWay)}`],
              applyDate: result.applyDate,
              approveDate: result.approveDate,
              stopDate: result.stopDate
            });
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            });
          }
        })
        .catch(err => {
          console.warn('根据业务员Code查询对应的协议详细信息出错', err);
        });
    },

    /**
     * 跳转到业务员详情页面
     */
    toStaffDetail: function () {
      uni.navigateTo({
        url: `/pages/staffDetail/staffDetail?staffCode=${encodeURIComponent(this.staffCode)}&staffName=${encodeURIComponent(this.staffName)}&staffMobile=${encodeURIComponent(
          this.staffMobile
        )}&staffSiteName=${encodeURIComponent(this.staffSiteName)}`
      });
    },

    /**
     * 跳转到用户信息界面
     */
    toUserInfo: function () {
      uni.navigateTo({
        url: '/pages/realName/realName?from=auditing'
      });
    },

    /**
     * 提醒业务员审核
     */
    onNotifyStaff: function () {
      approveRemind({
        staffCode: this.staffCode
      })
        .then(res => {
          if (res.statusCode == 'S200') {
            let params = {
              eventId: '00009'
            };
            setBuriedPoint(params);
            uni.showModal({
              title: '',
              content: '已短信提醒快递员，请耐心等待~',
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            });
          } else if (res.statusCode == 'S101') {
            uni.showModal({
              title: '',
              content: `你今天已经提醒过快递员了哦~\r\n若申请还未审核，你可选择直接联系快递员 ${this.staffName}（${this.staffMobile}）。`,
              cancelText: '再等等',
              confirmText: '拨打电话',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success: res => {
                if (res.confirm) {
                  uni.makePhoneCall({
                    phoneNumber: this.staffMobile
                  });
                }
              }
            });
          } else {
            uni.showToast({
              icon: 'none',
              title: res.message,
              mask: true
            });
          }
        })
        .catch(err => {
          console.warn(err);
        });
    },

    /**
     * 重新申请协议
     */
    againApply: function () {
      app.globalData.putPreloadData(
        'againApply',
        Promise.all([
          queryProtocolInfo({
            staffCode: this.staffCode
          }),
          getCustomerUserInfo()
        ])
      );
      uni.redirectTo({
        url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${this.staffCode}&again=true`
      });
    },

    makePhoneCallEvent(value) {
      makePhoneCall(value);
      console.log('占位：函数 makePhoneCall 未声明');
    },
    onTouchMove(e) {

    }
  }
};
</script>
<style lang="scss" scoped>
/* views/auditingDetail/auditingDetail.wxss */
.stop-pop {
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
  .stop-header {
    padding-top: 30rpx;
    font-size: 34rpx;
    text-align: center;
    font-weight: 500;
    color: #333333;
  }
  .stop-input-volumn {
    padding: 40rpx 20rpx;
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
    .increment-tips {
      font-size: 26rpx;
      font-weight: 400;
      color: #b3b3b3;
      padding-top: 10rpx;
    }
    .stop-box {
      position: relative;
      .stop-input {
        width: 538rpx;
        font-size: 30rpx;
        border-radius: 8rpx;
        border: 1rpx solid #979797;
        padding: 20rpx 30rpx;
      }
      .stop-unit {
        position: absolute;
        top: 20rpx;
        right: 0;
        font-size: 34rpx;
        font-weight: 400;
        color: #333333;
      }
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
      border-right: 1rpx solid rgba(0, 0, 0, 0.1);
    }
    .confirm-btn {
      width: 50%;
      font-size: 34rpx;
      font-weight: 500;
      color: #0659EE;
      text-align: center;
      padding: 30rpx 0;
    }
  }
}
.staff-info {
  height: 276rpx;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.staff-bg {
  position: absolute;
  width: 100%;
  height: 276rpx;
  top: 0;
  left: 0;
}

.avatar-name {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  top: 35rpx;
  left: 0;
  right: 0;
  margin: 0 auto;
}

.avatar-big {
  width: 140rpx;
  height: 140rpx;
}

.cooperation {
  position: absolute;
  width: 180rpx;
  height: 100rpx;
  right: 0;
  bottom: 16rpx;
}

.name {
  color: #fff;
  font-size: 34rpx;
  margin-top: 10rpx;
}

.content {
  margin-bottom: 20rpx;
  box-shadow: 0 0 7rpx 1rpx #e6e6e6 inset;
  background: #fff;
}

.status {
  width: 100%;
  min-height: 430rpx;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.status-icon {
  width: 200rpx;
  height: 200rpx;
  margin: 70rpx 0 30rpx 0;
}

.status-text {
  color: #000;
  font-size: 36rpx;
}

.reason {
  color: #666;
  font-size: 28rpx;
  margin: 20rpx 30rpx 40rpx 30rpx;
  text-align: justify;
}

.x-line {
  width: 690rpx;
  height: 1px;
  background: #d9d9d9;
  margin: 0 auto;
}

.avatar {
  width: 72rpx;
  height: 72rpx;
  margin-right: 30rpx;
}

.cell {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 88rpx;
  padding: 0 30rpx;
  background: #fff;
}

.cell .label {
  display: flex;
  align-items: center;
  font-size: 30rpx;
  color: #666;
}

.cell .value {
  display: flex;
  align-items: center;
  font-size: 30rpx;
  color: #000;
}

.arrow {
  width: 14rpx;
  height: 24rpx;
  margin-left: 30rpx;
}

.notify {
  width: 330rpx;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  box-sizing: border-box;
  border: 2rpx solid #0659EE;
  border-radius: 8rpx;
  margin: 0 auto;
  margin-top: 60rpx;
  font-size: 32rpx;
  color: #0659EE;
}
.stop {
  padding: 20rpx 30rpx 40rpx 30rpx;
  background-color: #ffffff;
}
.stop-btn {
  width: 690rpx;
  height: 80rpx;
  line-height: 80rpx;
  text-align: center;
  border-radius: 8rpx;
  background: #0659EE;
  color: #fff;
  font-size: 34rpx;
}
.apply {
  width: 690rpx;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  border-radius: 8rpx;
  background: #0f92f4;
  margin: 20rpx auto;
  color: #fff;
  font-size: 32rpx;
}

.click:active {
  background-color: rgba(0, 0, 0, 0.1);
  opacity: 0.7;
}
</style>
