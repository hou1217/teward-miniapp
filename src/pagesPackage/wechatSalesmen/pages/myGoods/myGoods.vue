<template>
  <block>
    <view class="container">
      <!-- 搜索框 -->
      <filter :only-search="true" :normal="normal" @searchValue="searchEvent" />

      <!-- 商品列表 -->
      <view class="content">
        <view v-for="(item, index) in list" :key="index" class="item">
          <view v-if="whereFrom === 'invitation'" :id="index" class="icon-box" @tap.stop.prevent="selectFunc">
            <!-- 勾选/非勾选图标 -->
            <icon v-if="!item.checked" type="circle" size="15"></icon>
            <icon v-if="item.checked" type="success" size="15" color="#0659EE"></icon>
          </view>

          <!-- 商品图片 -->

          <image
            :id="index"
            class="img"
            mode="aspectFit"
            :src="
              item.image === 'null' || !item.image
                ? 'https://fscdn.zto.com/fs21/M01/6F/D4/CgRRhWOX1_KAIo3SAAAj7Stq35g783.png'
                : item.image
            "
            @tap.stop.prevent="selectFunc"
          />

          <!-- 商品描述和价格 -->

          <view :id="index" class="item-box" @tap.stop.prevent="selectFunc">
            <text>{{ item.description }}</text>
            <view class="operation">
              <text class="money">￥{{ item.price }}</text>
              <view style="display: flex;">
                <image
                  class="icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs8/M02/62/4F/CgRUnWOX2zqAYiOoAAAEUwu5okw859.png"
                  @tap.stop.prevent="editFunc(item)"
                ></image>
                <image
                  class="icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M03/35/35/CgRRhGOX2zqAAFHlAAAG3440C_c430.png"
                  @tap.stop.prevent="deleteFunc(item)"
                ></image>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 底部功能区域 -->
      <view class="new" :style="'justify-content: ' + (whereFrom === 'invitation' ? 'space-between' : 'center')">
        <view
          :class="'new-btn ' + (whereFrom === 'invitation' ? 'add_new_btn' : 'only-new-btn')"
          @tap.stop.prevent="addFunc"
          >添加新商品</view
        >
        <view v-if="whereFrom === 'invitation'" class="new-btn" @tap.stop.prevent="handleSubmitShop">确定</view>
      </view>

      <!-- 数据为空时 -->
      <empty :is-empty="isEmpty" :text-top="textTop"></empty>
    </view>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="authPrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
  </block>
</template>

<script>
import filter from '../../../../pages/components/filter/filter'
import empty from '../../../../pages/components/empty/empty'
import vanPopup from '../../../../components/popup/index'
import {
  bbkQueryProductList,
  bbkAddOrUpdateProduct,
  bbkDeleteProduct,
  wxGetUserInfo,
  miniappLogin,
  login,
  setBuriedPoint,
  wxLogin
} from '../../../../utils/service.js'
import regeneratorRuntime from '../../../../libs/regenerator'

const utils = require('../../../../utils/util.js')

const app = getApp()
export default {
  components: {
    filter,
    empty,
    vanPopup
  },
  data() {
    return {
      normal: '输入商品名称或简称',
      list: [],
      extention: '',
      pageNumber: 1,
      currentTotal: 0,
      total: 1,
      isEmpty: true,
      // 列表数据为空时显示提示信息
      textTop: '亲，您的商品记录为空',
      shopList: [],
      // 商品列表
      whereFrom: '',
      // 来自哪个页面
      authVisible: false
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    uni.setNavigationBarTitle({
      title: '我的商品'
    })

    if (options.whereFrom) {
      this.setData({
        whereFrom: options.whereFrom
      })
    }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.onShowClone3389()
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    if (!this.handleUserAuth()) {
      return
    }

    this.reloadData()
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    this.setData({
      pageNumber: this.pageNumber + 1
    })

    if (!this.handleUserAuth()) {
      return
    }

    this.bbkQueryProductList()
  },
  methods: {
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      this.setData({
        list: [],
        pageNumber: 1,
        currentTotal: 0,
        total: 1
      })

      if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
        return
      }

      this.bbkQueryProductList()
    },

    // 判断登录授权
    handleUserAuth() {
      if (!app.globalData.store.getters || !app.globalData.store.getters.userInfo) {
        wxGetUserInfo().then(res => {
          if (!res) {
            this.setData({
              authVisible: true
            })
            return false
          }
          wxLogin()
            .then(res => miniappLogin(res))
            .then(res => {
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()

                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      })
                    } else if (res.cancel) {
                      //
                    }
                  }
                })
                return false
              }

              return true
            })
        })
        return false
      }

      return true
    },

    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.closeAuthPopup()
        const params = {
          eventId: '00002'
        }
        setBuriedPoint(params)
      })
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    // 确认添加商品
    handleSubmitShop() {
      if (!this.handleUserAuth()) {
        return
      }

      if (this.whereFrom === 'invitation') {
        const lastPage = getCurrentPages()[getCurrentPages().length - 2]
        const shopList = lastPage.data.shopList
        lastPage.setData({
          shopList: shopList.concat(this.shopList)
        })
        // uni.setStorageSync('invitationOrderSendGoods', shopList.concat(this.shopList))
        uni.navigateBack({
          delta: 1
        })
      }
    },

    /**
     * 选择要分享的商品
     */
    selectFunc(e) {
      if (this.whereFrom !== 'invitation') {
        return
      }

      const that = this
      const index = parseInt(e.currentTarget.id)
      const array = that.list[index]
      var temp = that.shopList
      that.list[index].checked = !array.checked

      if (array.checked) {
        temp.push(array)
      } else {
        for (let i = 0; i < temp.length; i++) {
          if (temp[i].id === array.id) {
            temp.splice(i, 1)
          }
        }
      }

      that.setData({
        shopList: temp
      })
    },

    /**
     * 加载我的商品列表接口
     */
    async bbkQueryProductList() {
      if (this.currentTotal >= this.total) {
        return
      }

      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const param = {
        extention: this.extention,
        pageNumber: this.pageNumber,
        pageSize: 10
      }
      const res = await bbkQueryProductList(param)

      try {
        if (res.status) {
          const array = res.list

          for (var i = 0; i < array.length; i++) {
            array.checked = false
            var value = `${array[i].price}`
            array[i].price = utils.price(value)
          }

          this.setData({
            list: this.list.concat(array),
            currentTotal: this.currentTotal + array.length,
            total: res.total
          })
          this.setData({
            isEmpty: this.list.length !== 0
          })
        }

        uni.hideLoading()
        uni.stopPullDownRefresh()
      } catch (e) {
        uni.hideLoading()
        console.log('加载我的商品列表catch：', e)
      }
    },

    /**
     * 查询
     */
    searchEvent(e) {
      if (!this.handleUserAuth()) {
        return
      }
      this.setData({
        extention: e.detail
      })
      this.reloadData()
    },

    /**
     * 我的商品-编辑
     */
    editFunc(item) {
      // const i = parseInt(e.currentTarget.id);
      // const array = this.list;
      var list = {
        id: item.id,
        price: String(item.price),
        name: item.name,
        description: item.description,
        image: item.image
      }
      list = JSON.stringify(list)
      setTimeout(function() {
        uni.navigateTo({
          url: `../editOrAddGoods/editOrAddGoods?list=${encodeURIComponent(list)}`
        })
      }, 100)
    },

    /**
     * 我的商品-新增/编辑
     */
    addFunc(e) {
      if (!this.handleUserAuth()) {
        return
      }

      setTimeout(function() {
        uni.navigateTo({
          url: '../editOrAddGoods/editOrAddGoods'
        })
      }, 100)
    },

    /**
     * 我的商品-逻辑删除
     */
    deleteFunc(item) {
      const that = this
      uni.showModal({
        title: '提示',
        content: '确认要删除该商品吗？',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        async success(res_s) {
          if (res_s.confirm) {
            const id = parseInt(item.id)
            const param = {
              productId: item.id
            } // 调用删除接口

            const res = await bbkDeleteProduct(param)

            try {
              if (res.status) {
                uni.showToast({
                  title: '删除成功',
                  duration: 1000
                })
                that.reloadData()
              } else {
                uni.showToast({
                  title: '删除失败',
                  image: '/static/pages/images/info_circle.png',
                  duration: 1000
                })
              }
            } catch (e) {
              console.log('删除我的商品catch：', e)
            }
          } else if (res_s.cancel) {
            console.log('用户点击取消')
          }
        }
      })
    },

    /**
     * 重新加载数据列表
     */
    reloadData() {
      this.setData({
        list: [],
        pageNumber: 1,
        currentTotal: 0,
        total: 1
      })
      this.bbkQueryProductList()
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style>
filter {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.authPrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.content {
  padding-top: 88rpx;
  padding-bottom: 190rpx;
}

.item {
  padding: 28rpx;
  box-sizing: border-box;
  background-color: #fff;
  border-radius: 24rpx;
  margin: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.img {
  display: inline-block;
  width: 132rpx;
  height: 132rpx;
}

.item-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-left: 24rpx;
  color: #333;
  font-size: 32rpx;
}

.money {
  color: #666666;
}

.operation {
  padding-top: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.y-line {
  width: 2rpx;
  height: 90rpx;
  background-color: #d9d9d9;
}

.icon {
  width: 36rpx;
  height: 36rpx;
  padding-left: 20rpx;
}

.new {
  height: 100rpx;
  background: #fff;
  position: fixed;
  left: 0;
  bottom: 0;
  right: 0;
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx 70rpx 30rpx;
}

.new-btn {
  min-width: 330rpx;
  background: #0659ee;
  padding: 22rpx 0;
  color: #ffffff;
  font-size: 32rpx;
  font-weight: 500;
  text-align: center;
  border-radius: 43px;
}
.only-new-btn {
  width: 600rpx;
}
.add_new_btn {
  min-width: 330rpx;
  background: #ffffff;
  padding: 22rpx 0;
  color: #0659ee;
  font-size: 32rpx;
  font-weight: 500;
  text-align: center;
  border-radius: 43px;
  border: 2rpx solid #0659ee;
}

.icon-box {
  padding-right: 28rpx;
  text-align: center;
}
</style>
