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

$targetPath = $dataFile;
$targetDir = dirname($dataFile);
$canWrite = file_exists($targetPath) ? is_writable($targetPath) : is_writable($targetDir);

if (!$canWrite) {
  http_response_code(500);
  echo json_encode([
    'ok' => false,
    'message' => 'Storage is read-only in this environment. Configure external storage to save changes.'
  ]);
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

if (file_put_contents($dataFile, json_encode($clean, JSON_PRETTY_PRINT)) === false) {
  http_response_code(500);
  echo json_encode([
    'ok' => false,
    'message' => 'Failed to persist changes. The server filesystem may be read-only.'
  ]);
  exit;
}

echo json_encode(['ok' => true, 'count' => count($clean)]);
