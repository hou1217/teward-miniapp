import { queryMiniTemplates } from '../utils/service';
import regeneratorRuntime from '../libs/regenerator'; // 用户选择的打印模版key

const printTemplateKey = 'printTemplate'; // 面单模版存、取

let userSettingTemplage = {
    /** 同步存储面单模版
   * 
   * @param {Object} template 
   * 格式如下：{
    systemDefault: false, // 是否默认模版
    expressName: "中通快递"  // 快递公司名称
    templateName: "76*180三联（蓝牙版）" // 模版名称
    expressCd: "ZTO" // 快递公司code
    urlTemplate: "" // 模版url
    templateId: 277 // 模版唯一标识符
    urlImage: "" // 模版示例图片
   }
   */
    setTemplateSync(template) {
        uni.setStorageSync(printTemplateKey, template);
    },

    /**
     * 同步获取面单模版
     * 返回数据格式同上
     */
    getTemplate: async () => {
        var printTemplate = uni.getStorageSync(printTemplateKey);

        if (printTemplate) {
            return printTemplate;
        } // 如果磁盘中不存在，则从服务端获取默认模版并保存

        const res = await queryMiniTemplates({});

        try {
            if (res.status) {
                for (let i = 0; i < res.result.length; i++) {
                    if (res.result[i].systemDefault) {
                        (printTemplate = res.result[i]), uni.setStorageSync(printTemplateKey, printTemplate);
                        break;
                    }
                }
            }
        } catch (err) {
            console.log(err);
        }

        return printTemplate;
    }
};
module.exports = {
    userSettingTemplage
};
