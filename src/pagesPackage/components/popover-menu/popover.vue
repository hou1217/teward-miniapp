<template>
    <view v-if="visible" :class="'popover-view ' + vertical + ' ' + align" :style="'width:' + pw + 'px;height:' + ph + 'px;left:' + px + 'px;top:' + py + 'px;'">
        <slot />
    </view>
</template>

<script>
const { windowWidth, windowHeight } = uni.getSystemInfoSync(); // 三角形箭头的高度

const trangleHeight = 12;
export default {
    data() {
        return {
            // 当前显隐状态
            visible: false,
            // popover 宽
            pw: 120,
            // popover 高
            ph: 150,
            // popover 距左距离
            px: 0,
            // popover 距上距离
            py: 0,
            // 垂直方向 top/bottom
            vertical: '',
            // 水平方向 left/center/right
            align: ''
        };
    },
    relations: {
        './popover-item': {
            type: 'child'
        }
    },
    methods: {
        onDisplay: function (e) {
            let that = this;

            if (that.last && that.last === e.id) {
                that.setData({
                    visible: !that.visible
                });
            } else {
                // wx.createSelectorQuery().selectViewport().scrollOffset(view => {
                let { pw, ph, px, py, vertical, align } = that;
                ph = that.getItemsHeight() + 2;
                let pOverW = (pw - e.width) / 2;
                let offsetL = e.left;
                let offsetR = windowWidth - e.right;
                let offsetB = windowHeight - e.bottom;
                if (offsetL >= pOverW && offsetR >= pOverW) {
                    align = 'center';
                    px = e.left - pOverW;
                } else if (offsetL > pOverW && offsetR < pOverW) {
                    align = 'left';
                    px = windowWidth - (offsetR + pw); // 如果向右贴边了，设置一点距离

                    if (windowWidth - pw == px) {
                        px -= 10;
                    }
                } else if (offsetL < pOverW && offsetR > pOverW) {
                    align = 'right';
                    px = e.left; // 如果向左贴边了，设置一点距离

                    if (px == 0) {
                        px += 10;
                    }
                }

                if (offsetB >= ph + trangleHeight) {
                    vertical = 'bottom'; // py = view.scrollTop + e.bottom + trangleHeight;

                    py = e.bottom + trangleHeight;
                } else {
                    vertical = 'top'; // py = view.scrollTop + e.top - ph - trangleHeight;

                    py = e.top - ph - trangleHeight;
                }

                that.setData({
                    visible: true,
                    px: px,
                    py: py,
                    ph: that.getItemsHeight() + 2,
                    vertical: vertical,
                    align: align
                }); // }).exec();
            } // 记录上一次点击的元素

            that.last = e.id;
        },
        onHide: function () {
            this.setData({
                visible: false
            });
        },
		onHidePopover: function () {
		    this.setData({
		        visible: false
		    });
		},
        // 获取所有子元素
        getItems: function () {
            // return this.getRelationNodes('./popover-item');
			return this.$parent.$refs.popoverItemRef
        },

        // 获取所有子元素的总高度
        getItemsHeight() {
            return this.getItems()
                .map((item) => item.height)
                .reduce((a, b) => a + b, 0);
        }
    }
};
</script>
<style>
.popover-view {
    position: fixed;
    background-color: white;
    box-shadow: 0px 2px 12px 0px rgba(0, 0, 0, 0.06);
    border: 1px solid rgba(228, 231, 237, 1);
    border-radius: 10rpx;
}
/* 实现三角形 */
.popover-view::before {
    position: absolute;
    display: inline-block;
    width: 0;
    height: 0px;
    content: '';
    border-style: solid;
    border-width: 6px;
    border-color: #fff #fff transparent transparent;
    box-shadow: 2px -2px 2px rgba(0, 0, 0, 0.06);
}
/* 上 */
.popover-view.top::before {
    bottom: -6px;
    transform: rotate(135deg);
}
/* 下 */
.popover-view.bottom::before {
    top: -6px;
    transform: rotate(-45deg);
}
/* 左 */
.popover-view.left::before {
    right: 20px;
}
/* 中 */
.popover-view.center::before {
    left: 90px;
}
/* 右 */
.popover-view.right::before {
    left: 20px;
}
</style>
