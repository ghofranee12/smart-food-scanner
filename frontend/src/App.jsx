import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5228/api";

const ICONS = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </>
  ),
  scan: (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M8 7v10" />
      <path d="M12 7v10" />
      <path d="M16 7v10" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  ban: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m4.9 4.9 14.2 14.2" />
    </>
  ),
  scale: (
    <>
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </>
  ),
  plus: (
    <>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </>
  ),
  flask: (
    <>
      <path d="M10 2v7.31" />
      <path d="M14 9.3V2" />
      <path d="M8.5 2h7" />
      <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
      <path d="M5.52 16h12.96" />
    </>
  ),
  package: (
    <>
      <path d="M16.5 9.4 7.55 4.24" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <path d="M3.29 7 12 12l8.71-5" />
      <path d="M12 22V12" />
    </>
  ),
  flame: (
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  alert: (
    <>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </>
  ),
  message: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  play: <path d="m6 3 14 9-14 9V3z" />,
  loader: <path d="M21 12a9 9 0 1 1-6.22-8.56" />,
  user: (
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </>
  ),
};

function Icon({ name, size = 18, className = "" }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

function StatCard({ tone, icon, label, value }) {
  return (
    <div className={`stat-card ${tone}`}>
      <span className="stat-icon">
        <Icon name={icon} size={20} />
      </span>
      <div className="stat-body">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
      </div>
    </div>
  );
}

function ResultSection({ icon, title, items }) {
  if (!items?.length) return null;
  return (
    <div className="result-section">
      <h4>
        <Icon name={icon} size={14} /> {title}
      </h4>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [stats, setStats] = useState(null);
  const [barcode, setBarcode] = useState("");
  const [profileId, setProfileId] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [incompatibles, setIncompatibles] = useState([]);
  const [incompatProfileId, setIncompatProfileId] = useState(1);
  const [compare1, setCompare1] = useState("");
  const [compare2, setCompare2] = useState("");
  const [compareResult, setCompareResult] = useState(null);
  const [tests, setTests] = useState(null);
  const [message, setMessage] = useState("");

  const [newProd, setNewProd] = useState({
    barcode: "",
    name: "",
    brand: "",
    category: "",
    energyKcal: "",
    proteins: "",
    carbs: "",
    sugars: "",
    fats: "",
    salt: "",
    ingredients: [
      { name: "", isAllergen: false, isAnimalOrigin: false, originStatus: "" },
    ],
  });

  const refreshAll = async () => {
    const [p, pr, s] = await Promise.all([
      axios.get(`${API}/products`),
      axios.get(`${API}/profiles`),
      axios.get(`${API}/stats`),
    ]);
    setProducts(p.data);
    setProfiles(pr.data);
    setStats(s.data);
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const analyze = async () => {
    if (!barcode) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post(`${API}/analyze`, {
        barcode,
        userId: profileId,
      });
      setResult(res.data);
    } catch (err) {
      setResult({
        status: "ERROR",
        reasons: [err.response?.data?.error || "Produit introuvable"],
      });
    }
    setLoading(false);
  };

  const doSearch = async () => {
    if (!searchTerm.trim()) return;
    const res = await axios.get(
      `${API}/products/search/${encodeURIComponent(searchTerm)}`,
    );
    setSearchResults(res.data);
  };

  const loadIncompatibles = async () => {
    const res = await axios.get(`${API}/incompatible/${incompatProfileId}`);
    setIncompatibles(res.data);
  };

  const doCompare = async () => {
    if (!compare1 || !compare2) return;
    try {
      const res = await axios.get(`${API}/compare/${compare1}/${compare2}`);
      setCompareResult(res.data);
    } catch (err) {
      setCompareResult({ error: err.response?.data?.error || "Erreur" });
    }
  };

  const runTests = async () => {
    const res = await axios.get(`${API}/tests`);
    setTests(res.data);
  };

  const addProduct = async () => {
    setMessage("");
    try {
      const payload = {
        ...newProd,
        energyKcal:
          newProd.energyKcal === "" ? null : Number(newProd.energyKcal),
        proteins: newProd.proteins === "" ? null : Number(newProd.proteins),
        carbs: newProd.carbs === "" ? null : Number(newProd.carbs),
        sugars: newProd.sugars === "" ? null : Number(newProd.sugars),
        fats: newProd.fats === "" ? null : Number(newProd.fats),
        salt: newProd.salt === "" ? null : Number(newProd.salt),
        ingredients: newProd.ingredients.map((i) => ({
          name: i.name,
          isAllergen: i.isAllergen,
          isAnimalOrigin: i.isAnimalOrigin,
          originStatus: i.originStatus || null,
        })),
      };
      await axios.post(`${API}/products`, payload);
      setMessage("✅ Produit ajouté avec succès !");
      setNewProd({
        barcode: "",
        name: "",
        brand: "",
        category: "",
        energyKcal: "",
        proteins: "",
        carbs: "",
        sugars: "",
        fats: "",
        salt: "",
        ingredients: [
          {
            name: "",
            isAllergen: false,
            isAnimalOrigin: false,
            originStatus: "",
          },
        ],
      });
      refreshAll();
    } catch (err) {
      setMessage(`❌ ${err.response?.data?.error || "Erreur"}`);
    }
  };

  const statusClass = (s) =>
    s === "Compatible" ? "ok" : s === "Incompatible" ? "ko" : "warn";

  const menuItems = [
    {
      id: "dashboard",
      label: "Tableau de bord",
      icon: "dashboard",
      desc: "Vue d\u2019ensemble du catalogue et des indicateurs clés.",
    },
    {
      id: "analyze",
      label: "Analyser un produit",
      icon: "scan",
      desc: "Vérifiez la compatibilité d\u2019un produit avec un profil.",
    },
    {
      id: "search",
      label: "Rechercher par nom",
      icon: "search",
      desc: "Trouvez un produit par son nom ou sa marque.",
    },
    {
      id: "incompatibles",
      label: "Produits incompatibles",
      icon: "ban",
      desc: "Listez les produits à éviter pour un profil donné.",
    },
    {
      id: "compare",
      label: "Comparer deux produits",
      icon: "scale",
      desc: "Confrontez les valeurs nutritionnelles de deux produits.",
    },
    {
      id: "stats",
      label: "Statistiques",
      icon: "chart",
      desc: "Indicateurs nutritionnels agrégés du catalogue.",
    },
    {
      id: "add",
      label: "Ajouter un produit",
      icon: "plus",
      desc: "Enregistrez un nouveau produit et ses ingrédients.",
    },
    {
      id: "tests",
      label: "Campagne de tests",
      icon: "flask",
      desc: "Exécutez la suite de tests automatisés de l\u2019API.",
    },
  ];

  const current = menuItems.find((m) => m.id === page);
  const messageIsSuccess = message.startsWith("✅");

  const updateIngredient = (idx, field, value) => {
    const arr = [...newProd.ingredients];
    arr[idx][field] = value;
    setNewProd({ ...newProd, ingredients: arr });
  };

  const profileOptions = profiles.map((u) => (
    <option key={u.userId} value={u.userId}>
      {u.fullName} — {u.dietType}
    </option>
  ));

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">
            <Icon name="scan" size={20} />
          </span>
          <div>
            <p className="logo-title">Smart Food</p>
            <p className="logo-sub">Scanner</p>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label="Navigation principale">
          <span className="nav-heading">Menu</span>
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${page === item.id ? "active" : ""}`}
              aria-current={page === item.id ? "page" : undefined}
              onClick={() => setPage(item.id)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="badge">
            <Icon name="package" size={16} />
            <span>
              <strong>{products.length}</strong> produits
            </span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="page-header">
          <div>
            <p className="eyebrow">Smart Food Scanner</p>
            <h1 className="page-title">{current?.label}</h1>
            <p className="page-desc">{current?.desc}</p>
          </div>
        </header>

        <div className="page-body" key={page}>
          {page === "dashboard" && (
            <>
              {stats && (
                <div className="stats-grid">
                  <StatCard
                    tone="blue"
                    icon="package"
                    label="Produits"
                    value={stats.total}
                  />
                  <StatCard
                    tone="orange"
                    icon="flame"
                    label="Moyenne calories"
                    value={`${stats.avgCalories.toFixed(0)} kcal`}
                  />
                  <StatCard
                    tone="green"
                    icon="leaf"
                    label="Plus faible en sel"
                    value={stats.lowestSalt?.Name || "-"}
                  />
                </div>
              )}
              <section className="panel">
                <div className="panel-head">
                  <h2>Liste des produits</h2>
                  <span className="chip">{products.length} entrées</span>
                </div>
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Code-barres</th>
                        <th>Produit</th>
                        <th>Marque</th>
                        <th>Catégorie</th>
                        <th className="num">Kcal</th>
                        <th className="num">Sucre</th>
                        <th className="num">Sel</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p.barcode}>
                          <td className="mono">{p.barcode}</td>
                          <td>
                            <strong>{p.name}</strong>
                          </td>
                          <td>{p.brand}</td>
                          <td>
                            <span className="tag">{p.category}</span>
                          </td>
                          <td className="num mono">{p.energyKcal ?? "-"}</td>
                          <td className="num mono">{p.sugars ?? "-"}</td>
                          <td className="num mono">{p.salt ?? "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {page === "analyze" && (
            <div className="content-grid">
              <section className="panel">
                <div className="panel-head">
                  <h2>Produits</h2>
                  <span className="chip">Cliquez pour sélectionner</span>
                </div>
                <div className="product-list">
                  {products.map((p) => (
                    <button
                      key={p.barcode}
                      type="button"
                      className={`product-item ${barcode === p.barcode ? "selected" : ""}`}
                      aria-pressed={barcode === p.barcode}
                      onClick={() => setBarcode(p.barcode)}
                    >
                      <span className="product-emoji">
                        <Icon name="package" size={18} />
                      </span>
                      <div>
                        <strong>{p.name}</strong>
                        <span>
                          {p.brand} · <span className="mono">{p.barcode}</span>
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
              <section className="panel">
                <div className="panel-head">
                  <h2>Paramètres</h2>
                </div>
                <div className="form-group">
                  <label htmlFor="analyze-barcode">Code-barres</label>
                  <input
                    id="analyze-barcode"
                    type="text"
                    value={barcode}
                    className="mono"
                    onChange={(e) => setBarcode(e.target.value)}
                    placeholder="Ex: 100001"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="analyze-profile">Profil utilisateur</label>
                  <select
                    id="analyze-profile"
                    value={profileId}
                    onChange={(e) => setProfileId(Number(e.target.value))}
                  >
                    {profileOptions}
                  </select>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={analyze}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Icon name="loader" className="spin" /> Analyse...
                    </>
                  ) : (
                    <>
                      <Icon name="scan" /> Analyser maintenant
                    </>
                  )}
                </button>
                {result && (
                  <div
                    className={`result ${statusClass(result.status)}`}
                    role="status"
                  >
                    <div className="result-header">
                      <span className="status-dot"></span>
                      <span>{result.status}</span>
                    </div>
                    <ResultSection
                      icon="alert"
                      title="Allergènes détectés"
                      items={result.detectedAllergens}
                    />
                    <ResultSection
                      icon="x"
                      title="Critères non satisfaits"
                      items={result.unmetCriteria}
                    />
                    <ResultSection
                      icon="help"
                      title="Informations manquantes"
                      items={result.missingInformation}
                    />
                    <ResultSection
                      icon="message"
                      title="Raisons"
                      items={result.reasons}
                    />
                  </div>
                )}
              </section>
            </div>
          )}

          {page === "search" && (
            <section className="panel">
              <div className="search-bar">
                <div className="input-icon">
                  <Icon name="search" />
                  <input
                    type="text"
                    value={searchTerm}
                    aria-label="Nom ou marque du produit"
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Ex: chocolate, Lindt, soup..."
                    onKeyDown={(e) =>
                      e.key === "Enter" &&
                      !e.nativeEvent.isComposing &&
                      e.keyCode !== 229 &&
                      doSearch()
                    }
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={doSearch}
                >
                  Rechercher
                </button>
              </div>
              {searchResults.length > 0 ? (
                <div className="product-list spaced">
                  {searchResults.map((p) => (
                    <div key={p.barcode} className="product-item static">
                      <span className="product-emoji">
                        <Icon name="package" size={18} />
                      </span>
                      <div>
                        <strong>{p.name}</strong>
                        <span>
                          {p.brand} · <span className="mono">{p.barcode}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                searchTerm && (
                  <p className="empty">
                    Aucun résultat pour &quot;{searchTerm}&quot;.
                  </p>
                )
              )}
            </section>
          )}

          {page === "incompatibles" && (
            <section className="panel">
              <div className="inline-form">
                <div className="form-group grow">
                  <label htmlFor="incompat-profile">Profil utilisateur</label>
                  <select
                    id="incompat-profile"
                    value={incompatProfileId}
                    onChange={(e) =>
                      setIncompatProfileId(Number(e.target.value))
                    }
                  >
                    {profileOptions}
                  </select>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={loadIncompatibles}
                >
                  <Icon name="ban" /> Afficher les produits incompatibles
                </button>
              </div>
              {incompatibles.length > 0 && (
                <div className="result-stack">
                  {incompatibles.map((p) => (
                    <div key={p.barcode} className="result ko compact">
                      <div className="result-header">
                        <span className="status-dot"></span>
                        <span>
                          {p.name}{" "}
                          <span className="mono muted">({p.barcode})</span>
                        </span>
                      </div>
                      {p.allergens?.length > 0 && (
                        <p>
                          <strong>Allergènes :</strong> {p.allergens.join(", ")}
                        </p>
                      )}
                      {p.unmet?.length > 0 && (
                        <p>
                          <strong>Critères :</strong> {p.unmet.join(" | ")}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {incompatibles.length === 0 && (
                <p className="empty success">
                  <Icon name="check" size={16} /> Aucun produit incompatible
                  pour ce profil.
                </p>
              )}
            </section>
          )}

          {page === "compare" && (
            <section className="panel">
              <div className="compare-grid">
                <div className="form-group">
                  <label htmlFor="compare-1">Code-barres produit 1</label>
                  <input
                    id="compare-1"
                    type="text"
                    value={compare1}
                    className="mono"
                    onChange={(e) => setCompare1(e.target.value)}
                    placeholder="Ex: 100001"
                  />
                </div>
                <span className="vs" aria-hidden="true">
                  VS
                </span>
                <div className="form-group">
                  <label htmlFor="compare-2">Code-barres produit 2</label>
                  <input
                    id="compare-2"
                    type="text"
                    value={compare2}
                    className="mono"
                    onChange={(e) => setCompare2(e.target.value)}
                    placeholder="Ex: 100002"
                  />
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={doCompare}
              >
                <Icon name="scale" /> Comparer
              </button>
              {compareResult && !compareResult.error && (
                <div className="compare-result">
                  <h3>
                    {compareResult.product1.name}{" "}
                    <span className="muted">vs</span>{" "}
                    {compareResult.product2.name}
                  </h3>
                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Critère</th>
                          <th className="num">Produit 1</th>
                          <th className="num">Produit 2</th>
                          <th className="num">Différence</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Calories</td>
                          <td className="num mono">
                            {compareResult.product1.energyKcal ?? "-"}
                          </td>
                          <td className="num mono">
                            {compareResult.product2.energyKcal ?? "-"}
                          </td>
                          <td className="num mono diff">
                            {compareResult.diffCalories ?? "-"}
                          </td>
                        </tr>
                        <tr>
                          <td>Protéines</td>
                          <td className="num mono">
                            {compareResult.product1.proteins ?? "-"}
                          </td>
                          <td className="num mono">
                            {compareResult.product2.proteins ?? "-"}
                          </td>
                          <td className="num mono diff">
                            {compareResult.diffProteins ?? "-"}
                          </td>
                        </tr>
                        <tr>
                          <td>Sucre</td>
                          <td className="num mono">
                            {compareResult.product1.sugars ?? "-"}
                          </td>
                          <td className="num mono">
                            {compareResult.product2.sugars ?? "-"}
                          </td>
                          <td className="num mono diff">
                            {compareResult.diffSugars ?? "-"}
                          </td>
                        </tr>
                        <tr>
                          <td>Sel</td>
                          <td className="num mono">
                            {compareResult.product1.salt ?? "-"}
                          </td>
                          <td className="num mono">
                            {compareResult.product2.salt ?? "-"}
                          </td>
                          <td className="num mono diff">
                            {compareResult.diffSalt ?? "-"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="exclusive-grid">
                    <div className="exclusive">
                      <h4>Uniquement dans {compareResult.product1.name}</h4>
                      <p>
                        {compareResult.onlyInProduct1.join(", ") || "aucun"}
                      </p>
                    </div>
                    <div className="exclusive">
                      <h4>Uniquement dans {compareResult.product2.name}</h4>
                      <p>
                        {compareResult.onlyInProduct2.join(", ") || "aucun"}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              {compareResult?.error && (
                <p className="empty error">
                  <Icon name="x" size={16} /> {compareResult.error}
                </p>
              )}
            </section>
          )}

          {page === "stats" && stats && (
            <>
              <div className="stats-grid">
                <StatCard
                  tone="blue"
                  icon="package"
                  label="Total produits"
                  value={stats.total}
                />
                <StatCard
                  tone="orange"
                  icon="flame"
                  label="Moyenne calories"
                  value={`${stats.avgCalories.toFixed(0)} kcal`}
                />
                <StatCard
                  tone="green"
                  icon="leaf"
                  label="Plus faible sel"
                  value={`${stats.lowestSalt?.Name || "-"} (${stats.lowestSalt?.Salt} g)`}
                />
              </div>
              <section className="panel">
                <div className="panel-head">
                  <h2>Top 3 des produits les plus sucrés</h2>
                </div>
                <ol className="rank-list">
                  {stats.top3Sugar.map((p, i) => (
                    <li key={i} className="rank-item">
                      <span className={`rank rank-${i + 1}`}>{i + 1}</span>
                      <div className="rank-body">
                        <strong>{p.name}</strong>
                        <div className="bar" aria-hidden="true">
                          <span
                            style={{
                              width: `${Math.min(100, (p.sugars / (stats.top3Sugar[0]?.sugars || 1)) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                      <span className="rank-value mono">{p.sugars} g</span>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          )}

          {page === "add" && (
            <section className="panel">
              <div className="panel-head">
                <h2>Informations générales</h2>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="np-barcode">Code-barres *</label>
                  <input
                    id="np-barcode"
                    type="text"
                    value={newProd.barcode}
                    className="mono"
                    onChange={(e) =>
                      setNewProd({ ...newProd, barcode: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-name">Nom *</label>
                  <input
                    id="np-name"
                    type="text"
                    value={newProd.name}
                    onChange={(e) =>
                      setNewProd({ ...newProd, name: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-brand">Marque</label>
                  <input
                    id="np-brand"
                    type="text"
                    value={newProd.brand}
                    onChange={(e) =>
                      setNewProd({ ...newProd, brand: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-category">Catégorie</label>
                  <input
                    id="np-category"
                    type="text"
                    value={newProd.category}
                    onChange={(e) =>
                      setNewProd({ ...newProd, category: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="panel-head sub">
                <h2>
                  Valeurs nutritionnelles{" "}
                  <span className="muted">(pour 100 g)</span>
                </h2>
              </div>
              <div className="form-grid nutrition">
                <div className="form-group">
                  <label htmlFor="np-kcal">Calories</label>
                  <input
                    id="np-kcal"
                    type="number"
                    value={newProd.energyKcal}
                    onChange={(e) =>
                      setNewProd({ ...newProd, energyKcal: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-proteins">Protéines</label>
                  <input
                    id="np-proteins"
                    type="number"
                    value={newProd.proteins}
                    onChange={(e) =>
                      setNewProd({ ...newProd, proteins: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-carbs">Glucides</label>
                  <input
                    id="np-carbs"
                    type="number"
                    value={newProd.carbs}
                    onChange={(e) =>
                      setNewProd({ ...newProd, carbs: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-sugars">Sucre</label>
                  <input
                    id="np-sugars"
                    type="number"
                    value={newProd.sugars}
                    onChange={(e) =>
                      setNewProd({ ...newProd, sugars: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-fats">Matières grasses</label>
                  <input
                    id="np-fats"
                    type="number"
                    value={newProd.fats}
                    onChange={(e) =>
                      setNewProd({ ...newProd, fats: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="np-salt">Sel</label>
                  <input
                    id="np-salt"
                    type="number"
                    value={newProd.salt}
                    onChange={(e) =>
                      setNewProd({ ...newProd, salt: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="panel-head sub">
                <h2>Ingrédients</h2>
                <span className="chip">{newProd.ingredients.length}</span>
              </div>
              {newProd.ingredients.map((ing, idx) => (
                <div key={idx} className="ingredient-row">
                  <input
                    type="text"
                    placeholder="Nom"
                    value={ing.name}
                    aria-label={`Nom de l'ingrédient ${idx + 1}`}
                    onChange={(e) =>
                      updateIngredient(idx, "name", e.target.value)
                    }
                  />
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={ing.isAllergen}
                      onChange={(e) =>
                        updateIngredient(idx, "isAllergen", e.target.checked)
                      }
                    />
                    Allergène
                  </label>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={ing.isAnimalOrigin}
                      onChange={(e) =>
                        updateIngredient(
                          idx,
                          "isAnimalOrigin",
                          e.target.checked,
                        )
                      }
                    />
                    Animal
                  </label>
                  <input
                    type="text"
                    placeholder="Statut (Traces, Contient...)"
                    aria-label={`Statut de l'ingrédient ${idx + 1}`}
                    value={ing.originStatus}
                    onChange={(e) =>
                      updateIngredient(idx, "originStatus", e.target.value)
                    }
                  />
                </div>
              ))}
              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() =>
                    setNewProd({
                      ...newProd,
                      ingredients: [
                        ...newProd.ingredients,
                        {
                          name: "",
                          isAllergen: false,
                          isAnimalOrigin: false,
                          originStatus: "",
                        },
                      ],
                    })
                  }
                >
                  <Icon name="plus" /> Ajouter un ingrédient
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={addProduct}
                >
                  <Icon name="check" /> Ajouter le produit
                </button>
              </div>
              {message && (
                <p
                  className={`toast ${messageIsSuccess ? "success" : "error"}`}
                  role="status"
                >
                  {message}
                </p>
              )}
            </section>
          )}

          {page === "tests" && (
            <section className="panel">
              <div className="tests-head">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={runTests}
                >
                  <Icon name="play" size={16} /> Lancer les 6 tests
                </button>
                {tests && (
                  <div
                    className={`score ${tests.passed === tests.total ? "ok" : "ko"}`}
                  >
                    <span className="score-value mono">
                      {tests.passed} / {tests.total}
                    </span>
                    <span className="score-label">tests réussis</span>
                    <div className="bar" aria-hidden="true">
                      <span
                        style={{
                          width: `${(tests.passed / (tests.total || 1)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
              {tests && (
                <div className="result-stack">
                  {tests.tests.map((t, i) => (
                    <div
                      key={i}
                      className={`result compact ${t.passed ? "ok" : "ko"}`}
                    >
                      <div className="result-header">
                        <span className="test-badge">
                          <Icon name={t.passed ? "check" : "x"} size={14} />
                        </span>
                        <span>{t.test}</span>
                      </div>
                      <div className="test-io">
                        <p>
                          <span>Attendu</span> {t.expected}
                        </p>
                        <p>
                          <span>Obtenu</span> {t.obtained}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
