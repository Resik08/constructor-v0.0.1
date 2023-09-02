export const state = () => ({
  clientWidth: 0,
})
export const getters = {
  g_clientWidth: (state) => {
    return state.clientWidth
  },
}

export const mutations = {
  m_clientWidth(state, payload) {
    state.clientWidth = payload
  },
}
