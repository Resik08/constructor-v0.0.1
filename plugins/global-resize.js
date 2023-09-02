export default async function({store}, inject) {
  window.addEventListener('resize', () => {
    let clientWidth = document.documentElement.clientWidth
    store.commit('resize/m_clientWidth', clientWidth)
    return clientWidth
  })
}
