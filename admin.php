<?php
$dataFile = __DIR__ . '/data/characters.json';
$characters = [];

if (file_exists($dataFile)) {
  $raw = file_get_contents($dataFile);
  $decoded = json_decode($raw, true);
  if (is_array($decoded)) {
    $characters = $decoded;
  }
}

if ($characters === []) {
  $characters = [
    [
      'name' => 'Ichigo Kurosaki',
      'role' => 'Substitute Soul Reaper',
      'power' => 'Getsuga Tensho'
    ],
    [
      'name' => 'Rukia Kuchiki',
      'role' => 'Soul Reaper',
      'power' => 'Sode no Shirayuki'
    ]
  ];
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Bleach Chronicles Admin</title>
  <link rel="stylesheet" href="assets/css/style.css" />
  <link rel="stylesheet" href="assets/css/admin.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Space+Grotesk:wght@300;400;500;600&display=swap" rel="stylesheet" />
</head>
<body>
  <div class="bg-glow"></div>
  <header class="site-header">
    <nav class="nav">
      <div class="brand">Bleach Chronicles Admin</div>
      <div class="nav-links">
        <a href="index.php">Back to Site</a>
      </div>
    </nav>
  </header>

  <main class="admin-shell">
    <section class="admin-card">
      <h1>Character Editor</h1>
      <p class="section-subtitle">Update the roster powering the main site.</p>

      <div class="admin-rows" id="characterRows">
        <?php foreach ($characters as $index => $character): ?>
          <div class="admin-row" data-index="<?php echo $index; ?>">
            <input type="text" placeholder="Name" value="<?php echo htmlspecialchars($character['name']); ?>" />
            <input type="text" placeholder="Role" value="<?php echo htmlspecialchars($character['role']); ?>" />
            <input type="text" placeholder="Power" value="<?php echo htmlspecialchars($character['power']); ?>" />
            <button class="btn ghost admin-remove" type="button">Remove</button>
          </div>
        <?php endforeach; ?>
      </div>

      <div class="admin-actions">
        <button class="btn ghost" id="addRow" type="button">Add Character</button>
        <button class="btn primary" id="saveRows" type="button">Save Changes</button>
      </div>
      <p class="admin-status" id="adminStatus"></p>
    </section>
  </main>

  <script>
    const rowsContainer = document.getElementById("characterRows");
    const statusEl = document.getElementById("adminStatus");
    const addButton = document.getElementById("addRow");
    const saveButton = document.getElementById("saveRows");

    function buildRow(name = "", role = "", power = "") {
      const row = document.createElement("div");
      row.className = "admin-row";
      row.innerHTML = `
        <input type="text" placeholder="Name" value="${name}" />
        <input type="text" placeholder="Role" value="${role}" />
        <input type="text" placeholder="Power" value="${power}" />
        <button class="btn ghost admin-remove" type="button">Remove</button>
      `;
      row.querySelector(".admin-remove").addEventListener("click", () => row.remove());
      return row;
    }

    rowsContainer.querySelectorAll(".admin-remove").forEach((button) => {
      button.addEventListener("click", (event) => event.currentTarget.closest(".admin-row").remove());
    });

    addButton.addEventListener("click", () => {
      rowsContainer.appendChild(buildRow());
    });

    saveButton.addEventListener("click", async () => {
      const rows = Array.from(rowsContainer.querySelectorAll(".admin-row"));
      const payload = rows.map((row) => {
        const [name, role, power] = Array.from(row.querySelectorAll("input")).map((input) => input.value.trim());
        return { name, role, power };
      });

      statusEl.textContent = "Saving roster...";

      try {
        const res = await fetch("api/save-characters.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!data.ok) {
          throw new Error(data.message || "Save failed.");
        }
        statusEl.textContent = `Saved ${data.count} characters.`;
      } catch (err) {
        statusEl.textContent = `Save error: ${err.message}`;
      }
    });
  </script>
</body>
</html>
