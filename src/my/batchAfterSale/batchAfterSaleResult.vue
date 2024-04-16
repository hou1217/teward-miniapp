<template>
  <view class="batchresultwraper">
    <view class="batchinner">
      <view v-if="successLen > 0" class="batchresultwrap">
        <view class="batchresult">
          <view class="batchnum fontweight">
            <image src="https://fscdn.zto.com/fs41/M00/5F/E3/CgRRbWSKqXqAB9GdAAAJt8izMRk161.png"></image>
            <text>发起成功{{ successLen }}条</text>
          </view>
          <view class="viewbtn" @click="onViewList">去查看</view>
        </view>
      </view>
      <view class="batchresultwrap">
        <view class="batchresult">
          <view class="batchnum">
            <image src="https://fscdn.zto.com/fs41/M0B/CE/E1/CgRReWSKqZKAVBZkAAAIsAY8GDw153.png"></image>
            <text class="faild">发起失败{{ faildLen }}条</text>
          </view>
        </view>
        <view class="errorlist">
          <view v-for="item in faildList" :key="item.billCode" class="errorone">
            <view v-if="item.statusCode === 502" class="bindsheet" @click="goBindSheet(item)">去绑定</view>
            <view v-if="item.statusCode === 5022" class="bindsheet" @click="goApplySheet(item)">去申请</view>
            <view class="errorinfos">
              <view class="orderno"
                ><text>运单 {{ item.billCode || '暂未识别运单号' }}</text></view
              >
              <view class="worktype">工单类型：{{ item.orderTypeName || '暂未识别诉求' }}</view>
              <view class="errors">失败原因：{{ item.message || '' }}</view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'batchAfterSaleResult',
  data() {
    return {
      successList: [],
      faildList: []
    }
  },
  computed: {
    successLen() {
      return this.successList.length
    },
    faildLen() {
      return this.faildList.length
    }
  },
  onLoad(options) {
    if (options) {
      this.successList = JSON.parse(options.successListStr)
      this.faildList = JSON.parse(options.faildListStr)
    }
  },
  methods: {
    goBindSheet(item) {
      uni.navigateTo({
        url: `/pagesPackage/center/page/eFace/eFace?fromPage=BATCH_SALE&companyId=${item.result}`
      })
    },
    goApplySheet(item) {
      uni.navigateTo({
        url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount?fromPage=BATCH_SALE`
      })
    },
    onViewList() {
      uni.navigateTo({
        url: `/my/afterSalesList/index`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.batchresultwraper {
  width: 100%;
  padding: 20rpx;
  box-sizing: border-box;
  .batchinner {
    width: 100%;
    .batchresultwrap {
      width: 100%;
      background: #ffffff;
      border-radius: 24rpx;
      box-sizing: border-box;
      margin-bottom: 20rpx;
      .batchresult {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 0 28rpx;
        height: 110rpx;
        box-sizing: border-box;
        .batchnum {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          text {
            font-size: 32rpx;
            color: #232b3a;
            margin-left: 18rpx;
            font-weight: bold;
          }
          image {
            width: 36rpx;
            height: 36rpx;
          }
          .faild {
            font-weight: normal;
          }
        }
        .fontweight {
          text {
            font-weight: bold;
          }
        }
        .viewbtn {
          width: 152rpx;
          height: 56rpx;
          line-height: 56rpx;
          text-align: center;
          font-size: 26rpx;
          border-radius: 28px;
          color: #006aff;
          border: 1rpx solid #006aff;
        }
      }
      .errorlist {
        width: 100%;
        .errorone {
          position: relative;
          width: 100%;
          padding: 32rpx 28rpx;
          border-top: 1rpx solid #e6e6e6;
          box-sizing: border-box;
          &:nth-child(1) {
            border-top: 0;
            padding-top: 0;
          }
          .bindsheet {
            position: absolute;
            right: 28rpx;
            top: 22rpx;
            width: 152rpx;
            height: 56rpx;
            line-height: 56rpx;
            text-align: center;
            font-size: 26rpx;
            border-radius: 28px;
            color: #006aff;
            border: 1rpx solid #006aff;
          }
          .errorinfos {
            width: 100%;
            .orderno {
              width: 100%;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
              font-size: 28rpx;
              font-weight: normal;
              line-height: 32rpx;
              color: #232b3a;
            }
            .worktype {
              width: 100%;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
              font-size: 26rpx;
              font-weight: normal;
              line-height: 26rpx;
              color: #576176;
              margin-top: 22rpx;
            }
            .errors {
              width: 100%;
              font-size: 26rpx;
              font-weight: normal;
              line-height: 32rpx;
              margin-top: 22rpx;
              color: #eb2a33;
            }
          }
        }
      }
    }
    .batchtext {
      width: 100%;
      height: auto;
      border-radius: 24rpx;
      background: #ffffff;
      padding: 38rpx 28rpx;
      flex: 1 auto;
      margin-top: -50rpx;
      box-sizing: border-box;
      textarea {
        width: 100%;
        height: 100%;
        font-size: 28rpx;
        color: #232b3a;
      }
      .placeholderClass {
        font-size: 28rpx;
        color: #8b93a4;
      }
    }
  }
  .submitbtnwrap {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 180rpx;
    padding-top: 20rpx;
    background: #ffffff;
    box-sizing: border-box;
    z-index: 10;
    .submitbtn {
      width: 600rpx;
      height: 88rpx;
      border-radius: 44rpx;
      line-height: 88rpx;
      text-align: center;
      margin: 0 auto;
      font-size: 32rpx;
      background: #006aff;
      color: #ffffff;
    }
    .cannotSubmit {
      background: #99c3ff;
    }
  }
}
</style>
