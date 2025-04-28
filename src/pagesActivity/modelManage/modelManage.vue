<template>
  <view class="ticket-container">
    <mescroll-uni
      ref="mescrollRef"
      :page="pageName"
      :up="upOptions"
      :down="downOptions"
      :top="0"
      :safearea="true"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <view v-if="Number(listData.length)" class="tab_list">
        <!-- 内容布局 -->
        <view class="items_card">
          <view v-for="(item, index) in listData" :key="index" class="record-item">
            <view class="record-item-top">
              <view class="record-item-name">
                <view class="record-item-name-header">
                  <view class="flex-c">{{ item.templateName }} </view>
                </view>
                <view v-if="item.sendProv" class="adresswrap">
                  寄件地址：{{ item.sendProv }}{{ item.sendCity }}{{ item.sendCountry }}{{ item.sendAddress }}
                </view>
                <view class="labelwrap">
                  <text v-if="item.downOrderType === 1" class="pickup-type"
                    >中通优惠寄｜{{
                      item.pickupOptionDateType ? pickupOptionDateOptions[item.pickupOptionDateType].label : ''
                    }}</text
                  >
                  <text v-if="item.weight">{{ item.weight }}kg</text>
                  <text v-if="item.goodsTitle">{{ item.goodsTitle }}</text>
                  <text v-if="item.topayMoney">到付（￥{{ item.topayMoney }}）</text>
                  <text v-if="item.insureMoney">保价（￥{{ item.insureMoney }}）</text>
                  <text v-if="item.collectionMoney">代收（￥{{ item.collectionMoney }}）</text>
                </view>
                <view class="btnwrap">
                  <label class="radio" @click="onDefault(item)"
                    ><radio
                      color="#006aff"
                      style="transform:scale(0.75);"
                      value="r1"
                      :checked="item.isDefault === 1"
                    />默认模版</label
                  >
                  <view class="btnlist">
                    <view class="btns">
                      <text @click="onMore(item)">更多</text>
                      <view v-if="item.showMore" class="morebtns">
                        <view class="sanjiao"></view>
                        <view class="ebtn" @click="onEdit(item)">编辑</view>
                        <view class="ebtn" @click="onDelete(item)">删除</view>
                      </view>
                    </view>
                    <button v-if="wxUer" class="btns" plain="true" open-type="share" @click="onShare(item)">
                      分享
                    </button>
                    <button v-else class="btns" plain="true" @click="getShareUserInfo">分享</button>
                    <view class="btns" @click="showPrint(item)">打印</view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <view class="btnwraps">
      <view class="btntext" @click="onAddModel">添加模版（{{ Number(listData.length) }}/50）</view>
    </view>
    <print-code v-if="printPopVisible" ref="printPop" :info="printInfo" @close="printClose"></print-code>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import PrintCode from './printSendCode.vue'
import { querySendCodeListApi, updateSendingCodeApi } from '@/api/optimize/optimize'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { showTip } from '@/utils/util.js'

export default {
  components: {
    MescrollUni,
    PrintCode
  },
  data() {
    return {
      pickupOptionDateOptions: [
        {
          label: '当日取',
          value: 1
        },
        {
          label: '定时取',
          value: 2
        }
      ],
      printPopVisible: false,
      name: 'walletDetail',
      pageName: 'walletDetail',
      pickUpType: '当日取',
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 10 }, // 默认值
        noMoreSize: 9, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局

        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false // 是否启用
        }
      },
      downOptions: {
        auto: false
      },
      listData: [],
      pageNum: 1,
      pageSize: 100,
      isBottom: 0,
      isLogin: false,
      isFistLoading: true,
      printInfo: null,
      wxUer: null,
      templateInfo: null
    }
  },
  onLoad(options) {
    this.wxUer = uni.getStorageSync('shareUserInfo')
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (res) {
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 200)
    }
  },
  methods: {
    onMore(item) {
      // this.$set(item, 'showMore', true)
      const that = this
      uni.showActionSheet({
        itemList: ['编辑', '删除'],
        itemColor: '#333',
        success(res) {
          if (res.tapIndex === 0) {
            that.onEdit(item)
          }
          if (res.tapIndex === 1) {
            that.onDelete(item)
          }
        }
      })
    },
    async onDelete(item) {
      const that = this
      if (item.isDefault === 1) {
        uni.showToast({
          title: '默认模版无法删除',
          icon: 'none'
        })
        return
      }
      this.$set(item, 'showMore', false)
      uni.showModal({
        title: '',
        content: '确定要删除该模版吗？',
        cancelText: '取消',
        confirmText: '确定',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success(res) {
          if (res.confirm) {
            that.deleteModel(item)
          } else if (res.cancel) {
          }
        }
      })
    },
    async deleteModel(item) {
      try {
        const { status, message } = await updateSendingCodeApi({
          updateScene: 'delete',
          deleteStatus: 1,
          encryptId: item.encryptId
        })
        if (status) {
          uni.showToast({
            title: '删除成功',
            icon: 'none'
          })
          this.handleSearch()
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    onEdit(item) {
      this.$set(item, 'showMore', false)
      uni.navigateTo({
        url: `/pagesActivity/modifySendCodeModel/modifySendCodeModel?mode=edit&encryptId=${item.encryptId}`
      })
    },
    async onDefault(item) {
      if (item.isDefault === 1) return
      uni.showLoading()
      try {
        const { status, message } = await updateSendingCodeApi({
          updateScene: 'default',
          isDefault: 1,
          encryptId: item.encryptId
        })
        if (status) {
          uni.showToast({
            title: '操作成功',
            icon: 'none'
          })
          const pages = getCurrentPages()
          const prevPage = pages[pages.length - 2]
          if (prevPage) prevPage.$vm.currentModel = null
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
        this.handleSearch()
      } catch (error) {
        uni.hideLoading()
      }
    },
    onAddModel() {
      uni.navigateTo({
        url: `/pagesActivity/modifySendCodeModel/modifySendCodeModel`
      })
    },
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    printClose() {
      this.printPopVisible = false
    },
    showPrint(item) {
      this.printInfo = item.templateInfo
      this.printPopVisible = true
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.listMyReceiveOrder()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    // 刷新搜索条件
    handleSearch() {
      this.listData = []
      this.mescroll.scrollTo(0)
      this.mescroll.triggerDownScroll()
      setTimeout(() => {
        uni.hideLoading()
      }, 2000)
    },
    //
    listMyReceiveOrder() {
      const params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      querySendCodeListApi(params)
        .then(res => {
          if (!res.status) {
            showTip(res.message || '网络错误，请刷新重试', '', 2000)
            return
          }
          const content = []

          let list = res.result && Array.isArray(res.result) ? res.result : []
          list = list.map(item => {
            item.isOpen = false
            return { ...item }
          })

          this.listData = list
          this.mescroll.endByPage(0, 0)
        })
        .catch(err => {
          this.mescroll.endByPage(0, 0)
        })
    },
    // switchBtn(item) { },
    // 无数据时 展现 点击 跳转返回
    emptyclick() {
      uni.navigateBack({
        delta: 1
      })
    },
    getShareUserInfo() {
      uni.getUserProfile({
        desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
        success: res => {
          console.log(res)
          this.wxUer = res.userInfo
          uni.setStorageSync('shareUserInfo', res.userInfo)
        },
        fail: res => {
          console.log(res)
        }
      })
    },
    onShare(item) {
      this.templateInfo = item.templateInfo
    }
  },
  /**
   * 分享寄件码 - 链接
   * @returns {{path: string, imageUrl: string, title: string}}
   */
  onShareAppMessage() {
    console.log('this.templateInfo', this.templateInfo)
    return {
      title: `${this.wxUer.nickName} 邀请您下单`,
      imageUrl: 'https://fscdn.zto.com/fs8/M00/E9/0D/CgRfYWOYEpCAc-fUAAU0wXdjtMU108.png',
      path: `/pages/index/index?scene=${this.templateInfo}`
    }
  }
}
</script>
<style lang="scss" scoped>
@import './modelManage.scss';
.pickup-type {
  padding: 4rpx;
  color: #7433ff !important;
  font-size: 20rpx;
  line-height: 36rpx !important;
  font-weight: 500;
  border-radius: 4rpx;
  border: 1rpx solid #7433ff;
  background-color: #ffffff !important;
}
</style>
<style lang="scss">
page {
  background: #f5f8fc;
}
.ticket-container {
  .mescroll-uni {
    padding-bottom: 150rpx !important;
  }
}
</style>
