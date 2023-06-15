<template>
  <view class="checkwrap">
    <view class="typewraps">
      <view class="checkadress">
        <textarea
          placeholder="输入或粘贴需要修改的地址信息，示例：731627583872，张三 18790498302 上海市青浦区华新镇华南路33号"
        ></textarea>
        <view class="checkbtn"><text>识别</text></view>
      </view>
      <view class="checkform">
        <view class="checkitem">
          <view class="checklabel">运单号</view>
          <view class="checkinput">
            <input type="text" placeholder="请输入运单号(仅支持单个运单号）" />
          </view>
        </view>
        <view class="checkitem">
          <view class="checklabel">收件人</view>
          <view class="checkinput">
            <input type="text" placeholder="请输入新的收件人姓名" />
          </view>
        </view>
        <view class="checkitem">
          <view class="checklabel">省市区</view>
          <view class="checkinput">
            <input type="text" placeholder="请选择省市区" />
          </view>
        </view>
        <view class="checkitem">
          <view class="checklabel">详细地址</view>
          <view class="checkinput">
            <input type="text" placeholder="请输入新的收件人详细地址" />
          </view>
        </view>
        <view class="checkitem">
          <view class="checklabel">发起人电话</view>
          <view class="checkinput">
            <input type="text" placeholder="请输入发起人电话" />
          </view>
        </view>
        <view class="checkitemtext">
          <view class="checktitler">问题描述<text>（非必填）</text></view>
          <view class="checkinput">
            <textarea type="text" placeholder="请输入问题描述" />
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'changeAdressOrPhone'
}
</script>

<style lang="scss" scoped>
.checkwrap {
  width: 100%;
  height: 100%;
  padding: 20rpx;
  padding-bottom: 200rpx;
  box-sizing: border-box;
  .typewraps {
    width: 100%;
    border-radius: 24rpx;
    background: #ffffff;
    padding: 24rpx 0;
    margin-bottom: 20rpx;
    .checkadress {
      width: 100%;
      height: 238rpx;
      background: #f2f3f5;
      border-radius: 20rpx;
      padding-bottom: 24rpx;
      box-sizing: border-box;
      textarea {
        width: 100%;
        height: 126rpx;
      }
      .checkbtn {
        width: 100%;
        text-align: right;
        margin-top: 2rpx;
        text {
          display: inline-block;
          width: 140rpx;
          height: 54rpx;
          border-radius: 27rpx;
          background: #006aff;
        }
      }
    }
    .checkform {
      width: 100%;
      .checkitem {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        height: 112rpx;
        border-bottom: 1rpx solid #e6e6e6;
        .checklabel {
          width: 142rpx;
          font-size: 28rpx;
          line-height: 38rpx;
          color: #232b3a;
          .checkinput {
            width: auto;
            flex: 1 auto;
            input {
              display: inline-block;
              width: 100%;
              height: 38rpx;
              font-size: 28rpx;
              color: #232b3a;
              border: 0;
              outline: 0;
              padding: 0;
            }
            .textarea {
              width: 100%;
            }
          }
        }
      }
      .checkitemtext {
        .checktitler {
          width: 100%;
          font-size: 28rpx;
          line-height: 38rpx;
          color: #232b3a;
          text {
            color: #8b93a4;
          }
        }
      }
    }
  }
}
</style>
