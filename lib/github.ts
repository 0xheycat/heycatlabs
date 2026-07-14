export async function getGithubProfile() {
  const response = await fetch('https://api.github.com/users/0xheycat', {next:{revalidate:3600}});
  return response.json();
}
