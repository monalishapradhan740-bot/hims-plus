
export const endpoints = {
    authtype: {
        login: `login`,
        logout: `logout`,
        getCaptcha: `captcha/5`,
        userProfile: `umt/getUserDetails`,
        getMenuList: `admin/menu/list`,
    },
    committeeManagement: {
        getAllCommitteeTypes: `/committee/getActiveCommitteeTypes`,
        saveOrUpdateCommittee: `/committee/save-or-update`,
        districtList: `get-district-list`,
        getActiveCommittees: `/committee/getActiveCommittees`,
        getCommitteeList: `/committee/getCommittees`,
        getCommitteeById: `/committee/getCommitteeById`,
        toggleCommitteeStatus: `/committee/toggleCommitteeStatus`,
    }
}