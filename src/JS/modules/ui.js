export function renderProfile(profileResults, data, userRepos) {

  const repositoriesHTML = userRepos.length > 0 ? userRepos.map(repo => `
  <div class="repository-card">
    
    <a href="${repo.html_url}" target="_blank" class="repository-link">
      <h3>${repo.name}</h3>
    </a>
    
    <div class="repository-stats">
      <span>⭐ Stars: ${repo.stargazers_count}</span>
      <span>🍴 Forks: ${repo.forks_count}</span>
      <span>👀 Watchers: ${repo.watchers_count}</span>
      <span>📝 Language: ${repo.language ? repo.language : 'N/A'}</span>
    </div>
    
  </div>
`).join(''): '<p class="empty-message">Nenhum repositório encontrado.</p>';  // Adicione .join('') no final para converter o array em uma string única
    
  
  profileResults.innerHTML = `
    <div class="profile-card">
      <img src="${data.avatar_url}" alt="Avatar de ${data.login}" class="profile-avatar">
      <div class="profile-info">
        <h2 class="profile-name">${data.name ? data.name : data.login}</h2>
        <p class="profile-bio">${data.bio ? data.bio : 'Sem bio disponível'}</p>
        <ul class="profile-stats"> 
          <li><strong>Repositórios:</strong> ${data.public_repos}</li>
          <li><strong>Seguidores:</strong> ${data.followers}</li>
          <li><strong>Seguindo:</strong> ${data.following}</li>
        </ul>
        <a href="${data.html_url}" target="_blank" class="profile-link">Ver Perfil no GitHub</a>
      </div>
    </div>

    <div class= "profile-repositories">
      <h2>Repositórios</h2>
      <div class="repositories">
        ${repositoriesHTML}
      </div>
    </div>
  `;
}

export function renderLoading(profileResults) {
  profileResults.innerHTML = `<span class="loading">Carregando...</span>`;
}

export function renderError(profileResults, message) {
  profileResults.innerHTML = '';
  alert(message);
}
