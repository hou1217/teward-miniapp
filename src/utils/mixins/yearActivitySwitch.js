/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2024-01-02 17:02:24
 */
import { getActivityBaseApi } from '@/api/sheetRecharge'

export const yearActivitySwitch = {
  data() {
    return {
      isActivityWitch: false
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
              // result.isActivating = true
              this.isActivityWitch = !!result.isActivating
              resolve(true)
              return
            }
            resolve(false)
          })
          .catch(err => {
            resolve(false)
          })
      })
    }
  }
}
