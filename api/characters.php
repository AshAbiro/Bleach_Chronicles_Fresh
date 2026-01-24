<?php
header('Content-Type: application/json');

$dataFile = __DIR__ . '/../data/characters.json';

function defaultCharacters(): array
{
  return [
    [
      'name' => 'Ichigo Kurosaki',
      'role' => 'Substitute Soul Reaper',
      'power' => 'Getsuga Tensho'
    ],
    [
      'name' => 'Rukia Kuchiki',
      'role' => 'Soul Reaper',
      'power' => 'Sode no Shirayuki'
    ],
    [
      'name' => 'Byakuya Kuchiki',
      'role' => 'Captain',
      'power' => 'Senbonzakura'
    ],
    [
      'name' => 'Uryu Ishida',
      'role' => 'Quincy',
      'power' => 'Heilig Pfeil'
    ],
    [
      'name' => 'Orihime Inoue',
      'role' => 'Healer',
      'power' => 'Shun Shun Rikka'
    ],
    [
      'name' => 'Renji Abarai',
      'role' => 'Lieutenant',
      'power' => 'Zabimaru'
    ],
    [
      'name' => 'Toshiro Hitsugaya',
      'role' => 'Captain',
      'power' => 'Hyorinmaru'
    ],
    [
      'name' => 'Yoruichi Shihoin',
      'role' => 'Former Captain',
      'power' => 'Shunko'
    ]
  ];
}

if (!file_exists($dataFile)) {
  $seed = defaultCharacters();
  file_put_contents($dataFile, json_encode($seed, JSON_PRETTY_PRINT));
}

$raw = file_get_contents($dataFile);
$characters = json_decode($raw, true);

if (!is_array($characters)) {
  $characters = defaultCharacters();
  file_put_contents($dataFile, json_encode($characters, JSON_PRETTY_PRINT));
}

echo json_encode($characters, JSON_PRETTY_PRINT);
