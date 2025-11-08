import React, { useEffect, useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { searchAll } from "../services/api";
import "../styles/highlight.css";

// Highlight text with <mark>
function highlight(text, terms) {
  if (!text) return "";
  const escaped = terms.map(t =>
    t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  if (!escaped.length) return text;
  const re = new RegExp(`(${escaped.join("|")})`, "ig");
  return text.replace(re, "<mark>$1</mark>");
}

// Scoring function for relevance ranking
function score(result, terms) {
  const text =
    (
      result.Name ||
      result.Event_name ||
      result.Genre ||
      result.Venue_name ||
      result.City ||
      result.State ||
      ""
    ).toLowerCase();

  let s = 0;

  const full = terms.join(" ").toLowerCase();
  if (text.includes(full)) s += 100;

  for (const t of terms) {
    if (text.includes(t.toLowerCase())) s += 10;
  }

  return s;
}

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const terms = useMemo(() => q.split(/\s+/).filter(Boolean), [q]);

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    artists: [],
    concerts: [],
    genres: [],
    query: q
  });

  useEffect(() => {
    let alive = true;

    (async () => {
      setLoading(true);
      const res = await searchAll(q);
      if (alive) {
        setData(res);
        setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [q]);

  if (!q) {
    return (
      <div className="container mt-5 pt-5">
        <h1 className="mb-3">Search</h1>
        <p className="text-muted">Type something in the search bar.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Searching for “{q}”...</p>
      </div>
    );
  }

  // Apply relevance ranking
  let { artists, concerts, genres } = data;

  artists = [...artists].sort((a, b) => score(b, terms) - score(a, terms));
  concerts = [...concerts].sort((a, b) => score(b, terms) - score(a, terms));
  genres = [...genres].sort((a, b) => score(b, terms) - score(a, terms));

  return (
    <div className="container mt-5 pt-5">
      <h1 className="mb-1">Results for “{q}”</h1>
      <p className="text-muted">
        {artists.length} artists · {concerts.length} concerts · {genres.length} genres
      </p>
      <hr />

      {/* Artists */}
      <section className="mb-5">
        <h3>
          Artists <small className="text-muted">({artists.length})</small>
        </h3>
        {artists.length === 0 ? (
          <p className="text-muted">No matches.</p>
        ) : (
          <div className="row g-3">
            {artists.map(a => (
              <div key={a.artist_id} className="col-md-4">
                <div className="card h-100 shadow-sm">
                  {a.image_url && (
                    <img src={a.image_url} className="card-img-top" alt={a.Name} />
                  )}
                  <div className="card-body">
                    <h5
                      className="card-title"
                      dangerouslySetInnerHTML={{
                        __html: highlight(a.Name, terms)
                      }}
                    />
                    <p className="card-text">
                      <strong>Genre:</strong>{" "}
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlight(a.Genre || "N/A", terms)
                        }}
                      />
                      <br />
                      <strong>Popularity:</strong> {a.Popularity ?? "N/A"}
                    </p>
                    <Link
                      to={`/artists/${a.artist_id}`}
                      className="btn btn-primary w-100"
                    >
                      View Artist
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Concerts */}
      <section className="mb-5">
        <h3>
          Concerts <small className="text-muted">({concerts.length})</small>
        </h3>
        {concerts.length === 0 ? (
          <p className="text-muted">No matches.</p>
        ) : (
          <div className="row g-3">
            {concerts.map(c => (
              <div key={c.event_id} className="col-md-4">
                <div className="card h-100 shadow-sm">
                  {c.image_url && (
                    <img src={c.image_url} className="card-img-top" alt={c.Event_name} />
                  )}
                  <div className="card-body">
                    <h5
                      className="card-title"
                      dangerouslySetInnerHTML={{
                        __html: highlight(c.Event_name, terms)
                      }}
                    />
                    <p className="card-text">
                      <strong>Venue:</strong>{" "}
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlight(c.Venue_name || "N/A", terms)
                        }}
                      />
                      <br />
                      <strong>Location:</strong>{" "}
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlight(
                            [c.City, c.State].filter(Boolean).join(", "),
                            terms
                          )
                        }}
                      />
                      <br />
                      <strong>Date:</strong> {c.Date || "TBA"}
                    </p>
                    <Link
                      to={`/concerts/${c.event_id}`}
                      className="btn btn-primary w-100"
                    >
                      View Concert
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Genres */}
      <section className="mb-5">
        <h3>
          Genres <small className="text-muted">({genres.length})</small>
        </h3>
        {genres.length === 0 ? (
          <p className="text-muted">No matches.</p>
        ) : (
          <div className="row g-3">
            {genres.map(g => (
              <div key={g.genre_id} className="col-md-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5
                      className="card-title"
                      dangerouslySetInnerHTML={{
                        __html: highlight(g.Name, terms)
                      }}
                    />
                    <p className="card-text">
                      <strong>Subtag:</strong>{" "}
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlight(g.Subtag || "N/A", terms)
                        }}
                      />
                      <br />
                      <strong>Origin:</strong>{" "}
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlight(g.Origin || "N/A", terms)
                        }}
                      />
                    </p>
                    <Link
                      to={`/genres/${g.genre_id}`}
                      className="btn btn-secondary w-100"
                    >
                      View Genre
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
