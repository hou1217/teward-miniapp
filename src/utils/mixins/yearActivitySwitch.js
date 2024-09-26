/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-01-02 17:02:24
 */
import { getActivityBaseApi } from '@/api/sheetRecharge'

const app = getApp()
export const yearActivitySwitch = {
  data() {
    return {
      isActivityWitch: false,
      mfaGray: false
    }
  },
  computed: {},
  onLoad() {},
  methods: {
    getActivityBase() {
      return new Promise((resolve, reject) => {
        getActivityBaseApi({ activityId: 3 })
          .then(res => {
            if (res.status && res.result) {
              const result = res.result ? res.result : {}
              this.isActivityWitch = !!result.isActivating

              this.mfaGray =
                app.globalData &&
                app.globalData.store &&
                app.globalData.store.getters.grayMap &&
                app.globalData.store.getters.grayMap.mfaGray
              // this.mfaGray = true
              resolve(true)
              return
            }
            this.isActivityWitch = false
            resolve(false)
          })
          .catch(err => {
            this.isActivityWitch = false
            resolve(false)
          })
      })
    }
  }
}
