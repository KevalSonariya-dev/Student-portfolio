import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import "./Projects.css";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const username = "KevalSonariya-dev"; 

  const fetchRepos = () => {
    setLoading(true);
    setError("");

    fetch(`https://api.github.com/users/${username}/repos`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch repositories.");
        }
        return response.json();
      })
      .then((data) => {
        setRepos(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Spinner />;

  if (error)
    return (
      <ErrorMessage
        message={error}
        retry={fetchRepos}
      />
    );

  return (
    <div className="projects-page">

      <h1>My GitHub Repositories</h1>

      <p className="subtitle">
        Projects fetched dynamically using the GitHub REST API
      </p>

      <input
        type="text"
        className="search-box"
        placeholder="Search Repository..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="repo-container">

        {filteredRepos.length === 0 ? (
          <h2>No Repository Found</h2>
        ) : (
          filteredRepos.map((repo) => (
            <div className="repo-card" key={repo.id}>

              <h2>{repo.name}</h2>

              <p>
                {repo.description
                  ? repo.description
                  : "No description available."}
              </p>

              <div className="repo-info">

                <span>⭐ {repo.stargazers_count}</span>

                <span>🍴 {repo.forks_count}</span>

              </div>

              <p className="updated">
                Updated :
                {" "}
                {new Date(repo.updated_at).toLocaleDateString()}
              </p>

              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
              >
                View Repository
              </a>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Projects;