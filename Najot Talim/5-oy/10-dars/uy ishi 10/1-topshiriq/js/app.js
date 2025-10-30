async function fetchGitHubProfile() {
    const username = document.getElementById('github-username').value;
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.status == 200) throw new Error('Foydalanuvchi topilmadi!');
        const data = await response.json();
        document.getElementById('github-profile').innerHTML = `
        <img src="${data.avatar_url}" alt="Profile Image" width="100">
        <h3>${data.name}</h3>
        <p>Username: ${data.login}</p>
        <p>Bio: ${data.bio}</p>
    `;
    } catch (error) {
        document.getElementById('github-profile').innerHTML = `<p>${error.message}</p>`;
    }
}