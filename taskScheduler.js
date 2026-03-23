// Task Scheduler

// Sample task data
const tasks = [
  { name: "Team standup",       startTime: 9,  endTime: 10, priority: "High"   },
  { name: "Code review",        startTime: 10, endTime: 11, priority: "Medium" },
  { name: "Write unit tests",   startTime: 10, endTime: 12, priority: "High"   },
  { name: "Lunch break",        startTime: 12, endTime: 13, priority: "Low"    },
  { name: "Design meeting",     startTime: 14, endTime: 15, priority: "High"   },
  { name: "Bug fixing",         startTime: 14, endTime: 16, priority: "Medium" },
  { name: "Documentation",      startTime: 16, endTime: 17, priority: "Low"    },
  { name: "Email follow-ups",   startTime: 9,  endTime: 10, priority: "Low"    },
  { name: "Sprint planning",    startTime: 11, endTime: 12, priority: "High"   },
  { name: "Client call",        startTime: 15, endTime: 16, priority: "High"   },
];

// Sort by startTime — O(n log n) time, O(n) space
function sortTasksByStartTime(taskList) {
  return [...taskList].sort((a, b) => {
    if (a.startTime !== b.startTime) {
      return a.startTime - b.startTime;
    }
    return a.endTime - b.endTime;
  });
}

// Group using Map — O(n) time, O(n) space
function groupTasksByPriority(taskList) {
  const groups = new Map();

  for (const task of taskList) {
    if (!groups.has(task.priority)) {
      groups.set(task.priority, []);
    }
    groups.get(task.priority).push(task);
  }

  return groups;
}

// Detect overlaps — O(n log n + k) time, O(n + k) space
function detectOverlappingTasks(taskList) {
  const sorted = sortTasksByStartTime(taskList);
  const overlaps = [];

  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      // No further overlap
      if (sorted[j].startTime >= sorted[i].endTime) {
        break;
      }

      overlaps.push({
        task1: sorted[i].name,
        task2: sorted[j].name,
        overlapWindow: {
          start: sorted[j].startTime,
          end:   Math.min(sorted[i].endTime, sorted[j].endTime),
        },
      });
    }
  }

  return overlaps;
}

// Estimate memory — O(n) time, O(1) space
function estimateMemoryUsage(taskList) {
  const OBJECT_OVERHEAD   = 64;
  const NUMBER_SIZE       = 8;
  const CHAR_SIZE         = 2;
  const STRING_OVERHEAD   = 40;
  const ARRAY_OVERHEAD    = 64;
  const POINTER_SIZE      = 8;

  let totalBytes = ARRAY_OVERHEAD + taskList.length * POINTER_SIZE;

  for (const task of taskList) {
    let taskBytes = OBJECT_OVERHEAD;
    taskBytes += STRING_OVERHEAD + task.name.length * CHAR_SIZE;
    taskBytes += NUMBER_SIZE * 2;
    taskBytes += STRING_OVERHEAD + task.priority.length * CHAR_SIZE;
    totalBytes += taskBytes;
  }

  return {
    totalBytes,
    totalKB: (totalBytes / 1024).toFixed(2),
    perTaskAvgBytes: (totalBytes / taskList.length).toFixed(0),
    taskCount: taskList.length,
  };
}

// Demo runner
function printSeparator(title) {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`  ${title}`);
  console.log("=".repeat(60));
}

function main() {
  printSeparator("Tasks Sorted by Start Time  —  O(n log n) time, O(n) space");
  const sorted = sortTasksByStartTime(tasks);
  console.table(sorted.map(t => ({
    Name: t.name,
    Start: `${t.startTime}:00`,
    End:   `${t.endTime}:00`,
    Priority: t.priority,
  })));

  printSeparator("Tasks Grouped by Priority  —  O(n) time, O(n) space");
  const groups = groupTasksByPriority(tasks);
  for (const [priority, groupTasks] of groups) {
    console.log(`\n  [${priority}]`);
    groupTasks.forEach(t =>
      console.log(`    • ${t.name} (${t.startTime}:00 – ${t.endTime}:00)`)
    );
  }

  printSeparator("Overlapping Tasks  —  O(n log n + k) time, O(n + k) space");
  const overlaps = detectOverlappingTasks(tasks);
  if (overlaps.length === 0) {
    console.log("  No overlapping tasks found.");
  } else {
    overlaps.forEach(o => {
      console.log(
        `  CONFLICT: "${o.task1}" & "${o.task2}"` +
        `  → overlap ${o.overlapWindow.start}:00 – ${o.overlapWindow.end}:00`
      );
    });
  }

  printSeparator("Estimated Memory Usage  —  O(n) time, O(1) space");
  const mem = estimateMemoryUsage(tasks);
  console.log(`  Task count       : ${mem.taskCount}`);
  console.log(`  Total (approx)   : ${mem.totalBytes} bytes (${mem.totalKB} KB)`);
  console.log(`  Per task (avg)   : ${mem.perTaskAvgBytes} bytes`);

  printSeparator("Complexity Summary");
  console.log(`
  Function                  | Time          | Space
  ------------------------- | ------------- | ----------
  sortTasksByStartTime()    | O(n log n)    | O(n)
  groupTasksByPriority()    | O(n)          | O(n)
  detectOverlappingTasks()  | O(n log n + k)| O(n + k)
  estimateMemoryUsage()     | O(n)          | O(1)

  n = number of tasks
  k = number of overlapping pairs (worst case O(n²))
  `);
}

main();
