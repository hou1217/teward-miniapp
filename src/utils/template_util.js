let data_manager = require('./data_manager.js');

import { userSettingTemplage } from './data_manager.js'; // 判断用户设置的面单模版是不是星联

function checkSavedStarTemplate() {
    let printTemplate = uni.getStorageSync('printTemplate');

    if (printTemplate) {
        return printTemplate.templateName.indexOf('星联') > 0;
    }

    return false;
} // 判断是不是普通电子面单
// 0:协议电子面单 1:普通电子面单

function checkNormalElectornic(elecOrder) {
    const electronicType = elecOrder.electronicType;
    return electronicType !== 0;
} // 判断用户设置的面单模版是不是星联并且入参单子面单为非普通电子面单

function checkStarTemplateAndUnNormalElectornic(elecOrder) {
    return checkSavedStarTemplate() && !checkNormalElectornic(elecOrder);
}

module.exports = {
    checkStarTemplateAndUnNormalElectornic
};
