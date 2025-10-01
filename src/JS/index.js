
import { fetchGitHubUser, fetchGitHubUserRepos } from './modules/api.js';
import { renderProfile, renderLoading, renderError } from './modules/ui.js';

const botaoBusca = document.getElementById('btn-search');
const inputBusca = document.getElementById('input-search');
const profileResults = document.querySelector('.profile-results');

botaoBusca.addEventListener('click', async () => {
  const nomeUsuario = inputBusca.value.trim();
  if (!nomeUsuario) {
    alert('Por favor, insira um nome de usuário do GitHub.');
    return;
  }
  renderLoading(profileResults);
  try {
    const data = await fetchGitHubUser(nomeUsuario);
    const userRepos = await fetchGitHubUserRepos(nomeUsuario);
    renderProfile(profileResults, data, userRepos);
  } catch (error) {
    renderError(profileResults, error.message || 'Erro ao buscar dados do usuário.');
  }
});