export const state = () => ({
  articles: []
})
export const getters = {
  g_articles: (state) => {
    return state.articles
  }
}
export const mutations = {
  m_articles(state, payload) {
    state.articles = payload
  },
  m_addNewArticle(state, newArticle) {
    state.articles.unshift(newArticle)
  },
  m_replaceArticle(state, newArticle) {
  let index = state.articles.findIndex(el => el.id === newArticle.id)
    if (index !== -1) {
      state.articles[index] = newArticle
    }
  }
}
export const actions = {
  async a_uploadArticles({state, commit}) {
    if (state.articles.length === 0) {
      await this.$axios.get('content_library.json').then(({data}) => commit('m_articles', data))
    }
  },
  async a_articleBySlug({state, dispatch, commit}, {slug}) {
    if (state.articles.length === 0) {
      await dispatch('a_uploadArticles')
    }
    return state.articles.find((article) => article.slug === slug) || null
  },
  a_addArticle({state, commit}, newArticle) {
    commit('m_addNewArticle', newArticle)
  }
}
