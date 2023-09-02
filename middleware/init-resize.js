export default function({ store }) {
  store.commit('resize/m_clientWidth', document.documentElement.clientWidth)
}
