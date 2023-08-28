export const state = () => ({
  modalCreate: false,
  isCloseConstructor: true,
})
export const getters = {
  g_modalCreate: (state) => {
    return state.modalCreate
  },
  g_isCloseConstructor: (state) => {
    return state.isCloseConstructor
  },
}
export const mutations = {
  m_modalCreate(state, payload) {
    state.modalCreate = payload
  },
  m_isCloseConstructor(state, payload) {
    state.isCloseConstructor = payload
  },

}
