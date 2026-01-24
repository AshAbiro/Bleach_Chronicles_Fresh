<?php
header('Content-Type: application/json');

$dataFile = __DIR__ . '/../data/characters.json';
$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if (!is_array($payload)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'message' => 'Invalid payload.']);
  exit;
}

$clean = [];

foreach ($payload as $row) {
  if (!is_array($row)) {
    continue;
  }

  $name = trim($row['name'] ?? '');
  $role = trim($row['role'] ?? '');
  $power = trim($row['power'] ?? '');

  if ($name === '') {
    continue;
  }

  $clean[] = [
    'name' => $name,
    'role' => $role !== '' ? $role : 'Unknown',
    'power' => $power !== '' ? $power : 'Unlisted'
  ];
}

if ($clean === []) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'message' => 'No valid characters submitted.']);
  exit;
}

file_put_contents($dataFile, json_encode($clean, JSON_PRETTY_PRINT));

echo json_encode(['ok' => true, 'count' => count($clean)]);
