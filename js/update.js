<?php
// Member 4: Update feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input  = getJsonInput();
$id     = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);
$name   = trim($input['name'] ?? '');
$course = trim($input['course'] ?? '');
$year   = filter_var($input['year_level'] ?? null, FILTER_VALIDATE_INT);

if ($id === false || $id < 1) {
    respond(['success' => false, 'message' => 'Invalid id'], 400);
}

if ($name === '' || $course === '' || strlen($name) > 100 || strlen($course) > 50
    || $year === false || $year < 1 || $year > 5) {
    respond(['success' => false, 'message' => 'Invalid input: name and course are required, year must be 1-5'], 400);
}

try {
    $stmt = $pdo->prepare('UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?');
    $stmt->execute([$name, $course, $year, $id]);

    // rowCount is 0 if nothing changed too, so check if the student exists
    if ($stmt->rowCount() === 0) {
        $check = $pdo->prepare('SELECT id FROM students WHERE id = ?');
        $check->execute([$id]);
        if (!$check->fetch()) {
            respond(['success' => false, 'message' => 'Student not found'], 404);
        }
    }
    respond(['success' => true]);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}