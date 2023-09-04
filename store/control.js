export const state = () => ({
  modalCreate: false,
  isCloseConstructor: true,
  isShowEdit: false,
  isEditMode: false
})
export const getters = {
  g_modalCreate: (state) => {
    return state.modalCreate
  },
  g_isCloseConstructor: (state) => {
    return state.isCloseConstructor
  },
  g_isShowEdit: (state) => {
    return state.isShowEdit
  },
  g_isEditMode: (state) => {
    return state.isEditMode
  },
}

export const mutations = {
  m_modalCreate(state, payload) {
    state.modalCreate = payload
    payload ? document.body.style.overflow = 'hidden' : document.body.style.overflow = ''
  },
  m_isCloseConstructor(state, payload) {
    state.isCloseConstructor = payload
  },
  m_isShowEdit(state, payload) {
    state.isShowEdit = payload
  },
  m_isEditMode(state, payload) {
    state.isEditMode = payload
  },

}
