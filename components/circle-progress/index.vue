<template>
	<view class="content">
	        <view class="bottom-view" style="display: flex; justify-content: center; align-items: center;">
	            <view class="" style="position: relative; width: 70px; height: 70px; display: flex; justify-content: center; align-items: center;">
	                <view class="" style="position: absolute; display: flex; justify-content: center; align-items: center;">
	                    <image style="width: 20px; height: 20px" :src="audioCoverImg" mode="aspectFill"></image>
	                </view>
	                <canvas class="progress_bg" canvas-id="cpbg"></canvas>
	                <canvas class="progress_bg" canvas-id="cpbar"></canvas>
	            </view>
	        </view>
	    </view>
</template>

<script>
export default {
        name: '',
        props: {
            
        },
        data() {
            return {
                animationData: {},
                audioCoverImg: '/static/images/video.png',
            }
        },
        created() {
            this.drawProgressbg()
            console.log("动画插件 已经onLoad");
        },
        mounted() {
            
        },
        methods: {
            updateInfo: function(img) {
                if (this.audioCoverImg != '/static/images/video.png') {
                    return
                }
                this.audioCoverImg = img
            },
                        // 绘制路径线
            drawProgressbg: function() {
                var ctx = uni.createCanvasContext('cpbg', this);
                ctx.setLineWidth(4); 
                ctx.setStrokeStyle('transparent'); 
                ctx.setLineCap('round'); 
                ctx.beginPath(); 
                ctx.arc(35, 35, 31, 0, 2 * Math.PI, false);
                ctx.stroke(); 
                ctx.draw();
            },
                        // 动态绘制圆环
            drawCircle: function(step) {
                var ctx = uni.createCanvasContext('cpbar', this);
                ctx.setLineWidth(4);
                ctx.setStrokeStyle('#0792F3');
                ctx.setLineCap('butt');
                ctx.beginPath();
                // 参数step 为绘制的百分比
                if (step >= 1) {
                    step = 2;
                } else {
                    step = step * 2
                }
                // console.log(step);
                ctx.arc(35, 35, 31, 0, step * Math.PI, false);
                ctx.stroke();
                ctx.draw();
            },
            // 旋转中间的图片
            rotate: function(duration) {
                var animation = uni.createAnimation({
                    duration: duration * 1000,
                    timingFunction: 'linear',
                })
                this.animation = animation
                let deg = Number(360 * duration / 8).toFixed(0)
                animation.rotate(deg).step()
                this.animationData = animation.export()
            },
                        // 停止图片旋转
            stopAnimation: function() {
                let that = this
                setTimeout(function(){
                    var animation = uni.createAnimation({
                        duration: 0,
                        timingFunction: 'linear',
                    })
                    // let count = Number(360*this.currentDuration/8).toFixed(0)
                    // let deg = count % 360
                    animation.rotate(0).step()
                    that.animationData = animation.export()
                    console.log("停止转圈");
                },500)
            }
        }
    }
</script>

<style scoped lang="scss">
.content {
        width: 70px;
        height: 70px;
        z-index: 9999;
		background: #F2F2F2;
		border-radius: 50%;
		margin: 0 auto;
    }

    .progress_bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 70px;
        height: 70px;
        transform: rotate(-90deg);
    }
</style>
