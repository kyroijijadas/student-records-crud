<?php
// Member 3: Read feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$search = trim($_GET['search'] ?? '');

try {
    if ($search !== '') {
        $stmt = $pdo->prepare('SELECT id, name, course, year_level, created_at FROM students WHERE name LIKE ? OR course LIKE ? ORDER BY name ASC');
        $term = '%' . $search . '%';
        $stmt->execute([$term, $term]);
    } else {
        $stmt = $pdo->prepare('SELECT id, name, course, year_level, created_at FROM students ORDER BY name ASC');
        $stmt->execute();
    }

    $students = $stmt->fetchAll();
    respond(['success' => true, 'data' => $students], 200);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}