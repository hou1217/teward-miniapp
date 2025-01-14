<script>
export default {
  name: 'search',
  components: {},
  data() {
    return {
      search: '',
      isFocus: false,
      selectH: 0,
      isShaiXuan: false,
      isInputSearch: false,
      channelArr: [
        {
          name: '全部',
          channel: null,
          selected: true
        },
        {
          name: '共享中',
          channel: 1,
          selected: false
        },
        {
          name: '停止共享',
          channel: 2,
          selected: false
        }
      ],
      searchList: []
    }
  },
  methods: {
    handleSearch(e) {
      console.log(e)
      this.isInputSearch = true
      this.selectH = 340
    },
    selectChannel(e) {
      const index = e.currentTarget.dataset.index
      const arr = this.channelArr
      let channel = null
      for (let i = 0; i < arr.length; i++) {
        if (i === index) {
          arr[i].selected = true
          channel = arr[i].channel
        } else {
          arr[i].selected = false
        }
      }
      this.selectH = 0
      this.isShaiXuan = !this.isShaiXuan
      this.$emit('selectChannel', { channel, search: this.search })
    },
    onSelect() {
      this.isFocus = false
      this.isShaiXuan = !this.isShaiXuan
      if (this.isShaiXuan) {
        this.selectH = 340
      } else {
        this.selectH = 0
      }
    },
    confirm() {
      console.log('confirm====')
      this.$emit('confirm', this.search)
    },
    clearSearch() {
      this.search = ''
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.selectH = 0
      this.isInputSearch = false
      this.isShaiXuan = false
    },
    selectSheet(item) {
      this.hideDropdownList()
      this.search = 'ZTO201691458630004'
      const channel = this.channelArr.filter(item => item.selected).map(i => i.channel)
      this.$emit('selectChannel', { channel: channel[0], search: this.search })
    }
  }
}
</script>

<template>
  <view>
    <view class="search-wrap">
      <view class="search-input-wrap">
        <view class="search">
          <image
            class="search-img"
            src="https://fscdn.zto.com/fs41/M02/8A/25/CgRReWQQQK6AS0KrAAAFsPKuo5s995.png"
            mode="aspectFit"
          />
        </view>
        <input
          v-model="search"
          class="search-input"
          maxlength="500"
          confirm-type="search"
          placeholder="请输入手机号/被共享的面单账号/店铺"
          :enableNative="false"
          placeholder-style="color: #B3B3B3;"
          @confirm="confirm"
        />
        <view v-if="search" class="cancel-wrap" @tap="clearSearch">
          <image
            class="close-img"
            src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
            mode="aspectFit"
          />
        </view>
      </view>
      <view class="focus-btn" @tap="onSelect">
        <image
          class="shaixuan-img"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/筛选.png"
          mode="aspectFit"
        />
      </view>
      <view
        class="tui-dropdownlist"
        :class="[selectH > 0 ? 'tui-dropdownlist-show' : '']"
        :style="{ height: selectH + 'rpx' }"
      >
        <block v-if="isShaiXuan">
          <view
            v-for="(item, index) in channelArr"
            :key="index"
            class="tui-item"
            :data-index="index"
            @tap.stop="selectChannel"
          >
            <text class="tui-item-txt" :class="item.selected ? 'active' : ''">{{ item.name }}</text>
            <image
              v-if="item.selected"
              class="tui-item-img"
              src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"
              mode="aspectFit"
            />
          </view>
        </block>
        <!--        <block v-if="isInputSearch">-->
        <!--          <view-->
        <!--            v-for="(item, index) in searchList"-->
        <!--            :key="index"-->
        <!--            class="sheet-item"-->
        <!--            :data-index="index"-->
        <!--            @tap.stop="selectSheet(item)"-->
        <!--          >-->
        <!--            <image-->
        <!--              class="platform-icon"-->
        <!--              src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"-->
        <!--            ></image>-->
        <!--            <view class="sheet-info">-->
        <!--              <view class="sheet-name">刘璟瑶的小店啊-松江五部</view>-->
        <!--              <view class="sheet-account">ZTO201691458630004 </view>-->
        <!--            </view>-->
        <!--            &lt;!&ndash;            <text class="tui-item-txt" :class="item.selected ? 'active' : ''">{{ item.name }}</text>&ndash;&gt;-->
        <!--            &lt;!&ndash;            <image&ndash;&gt;-->
        <!--            &lt;!&ndash;              v-if="item.selected"&ndash;&gt;-->
        <!--            &lt;!&ndash;              class="tui-item-img"&ndash;&gt;-->
        <!--            &lt;!&ndash;              src="https://fscdn.zto.com/fs41/M09/8D/C1/CgRReWQRkzaAYfcTAAAHI10q32Y713.png"&ndash;&gt;-->
        <!--            &lt;!&ndash;              mode="aspectFit"&ndash;&gt;-->
        <!--            &lt;!&ndash;            />&ndash;&gt;-->
        <!--          </view>-->
        <!--        </block>-->
      </view>
    </view>
    <view class="tui-dropdownlist-mask" :class="selectH > 0 ? 'tui-mask-show' : ''" @tap.stop="hideDropdownList"></view>
  </view>
</template>

<style scoped lang="scss">
.tui-dropdownlist-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 9;
  transition: all 0.2s ease-in-out;
  opacity: 0;
  visibility: hidden;
  overflow: hidden;

  &.tui-mask-show {
    opacity: 1;
    visibility: visible;
  }
}
.search-wrap {
  position: fixed;
  width: 750rpx;
  height: 90rpx;
  top: 0;
  left: 0;
  z-index: 10;
  box-sizing: border-box;
  padding: 11rpx 20rpx;
  display: flex;
  background-color: #ffffff;
  .search-input-wrap {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    height: 68rpx;
    border-radius: 33rpx;
    background: #f3f3f3;
    overflow: hidden;
    padding: 0 28rpx;
    .search {
      width: 32rpx;
      height: 32rpx;
      // #ifdef MP-WEIXIN
      margin-bottom: 7rpx;
      // #endif

      .search-img {
        width: 100%;
        height: 100%;
      }
    }

    .search-input {
      flex: 1;
      height: 68rpx;
      line-height: 68rpx;
      margin-left: 20rpx;
      box-sizing: border-box;
      font-size: 28rpx;
      color: #333;
      background: transparent;
      margin-right: 30rpx;
    }

    .cancel-wrap {
      position: relative;
      width: 48rpx;
      height: 68rpx;

      .close-img {
        position: absolute;
        width: 32rpx;
        height: 32rpx;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }
    }

    .flexCenter {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .scanImage {
      width: 32rpx;
      height: 32rpx;
    }
  }
  .shaixuan-img {
    width: 36rpx;
    height: 36rpx;
  }
  .scan-wrap,
  .focus-btn {
    width: 80rpx;
    height: 68rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
    color: #333;
    margin-left: 10rpx;
  }
  .tui-dropdownlist {
    width: 100%;
    position: absolute;
    background: #fff;
    overflow: hidden;
    box-sizing: border-box;
    // padding-top: 10rpx;
    // padding-bottom: 26rpx;
    left: 0;
    top: 90rpx;
    visibility: hidden;
    transition: all 0.2s ease-in-out;
    z-index: 101;
    overflow-y: auto;
    &.tui-dropdownlist-show {
      visibility: visible;
    }
    .sheet-item {
      display: flex;
      align-items: center;
      border-bottom: 1rpx solid #ededed;
      padding: 24rpx 36rpx;
      .platform-icon {
        width: 36rpx;
        height: 36rpx;
      }
      .sheet-info {
        padding-left: 12rpx;
        .sheet-name {
          color: #1f2835;
          font-size: 28rpx;
        }
        .sheet-account {
          color: #999da3;
          font-size: 24rpx;
          padding-top: 8rpx;
        }
      }
    }
    .tui-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 112rpx;
      border-bottom: 1rpx solid #ededed;
      padding: 0 40rpx;
      font-size: 28rpx;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #333333;
      line-height: 28rpx;
      &:last-child {
        border-bottom: none;
      }
      .tui-item-txt {
        &.active {
          color: #006aff;
        }
      }
      .tui-item-img {
        width: 32rpx;
        height: 32rpx;
      }
    }

    .uni-date-changed {
      padding-top: 12rpx;
      height: 80rpx;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      .regainPay {
        width: 300rpx;
        height: 80rpx;
        box-sizing: border-box;
        border-radius: 40rpx;
        border: 2rpx solid #0659ee;
        background: #fff;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #0659ee;
        line-height: 78rpx;
        text-align: center;
        margin-right: 34rpx;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .uni-datetime-picker--btn {
        width: 300rpx;
        height: 80rpx;
        box-sizing: border-box;
        border-radius: 40rpx;
        background: #0659ee;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #fff;
        line-height: 80rpx;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    .option-list-inner {
      padding: 10rpx 20rpx;
      display: flex;
      justify-content: space-between;
      align-items: center;
      overflow: visible;
    }
    .time-type-btn {
      font-size: 24rpx;
      line-height: 60rpx;
      padding: 0rpx 30rpx;
      box-sizing: border-box;
      text-align: center;
      border-radius: 30rpx;
      color: #333;
      background: #f3f3f3;

      &.fromCheck {
        padding: 0;
        margin: 0 5rpx;
        width: 170rpx;
      }

      &.active {
        color: #006aff;
        background: rgb(238, 246, 255);
      }
    }
  }
}
</style>
