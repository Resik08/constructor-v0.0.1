export const state = () => ({
  isAddChunk: true
})
export const getters = {
  g_isAddChunk: (state) => {
    return state.isAddChunk
  },

}
export const mutations = {
  m_isAddChunk(state, payload) {
    state.isAddChunk = payload
  },

}
