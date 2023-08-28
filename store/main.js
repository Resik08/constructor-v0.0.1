export const state = () => ({

})
export const getters = {
  g_isShowArticle: (state) => {
    return state.isShowArticle
  },
}
export const mutations = {
  m_isShowArticle(state, payload) {
    state.isShowArticle = payload
  },

}
