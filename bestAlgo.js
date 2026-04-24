// Sample input
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];

// -----------------------------
// GREEDY APPROACH (Optimal)
// -----------------------------
function greedySchedule(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);
  const result = [];

  let lastEnd = -Infinity;

  for (let task of sorted) {
    if (task.start >= lastEnd) {
      result.push(task);
      lastEnd = task.end;
    }
  }

  return result;
}

// -----------------------------
// BRUTE FORCE APPROACH
// -----------------------------
function isNonOverlapping(set) {
  for (let i = 0; i < set.length; i++) {
    for (let j = i + 1; j < set.length; j++) {
      if (!(set[i].end <= set[j].start || set[j].end <= set[i].start)) {
        return false;
      }
    }
  }
  return true;
}

function bruteForceSchedule(tasks) {
  let maxSet = [];

  function backtrack(start, currentSet) {
    if (isNonOverlapping(currentSet) && currentSet.length > maxSet.length) {
      maxSet = [...currentSet];
    }

    for (let i = start; i < tasks.length; i++) {
      currentSet.push(tasks[i]);
      backtrack(i + 1, currentSet);
      currentSet.pop();
    }
  }

  backtrack(0, []);
  return maxSet;
}
