import { DEPARTMENTS, Department } from '../constants/departments';

function normalize(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ');
}

function levenshtein(a: string, b: string): number {
  const matrix = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));

  for (let i = 0; i <= a.length; i += 1) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost,
      );
    }
  }

  return matrix[a.length][b.length];
}

function scoreDepartment(query: string, department: Department): number {
  const normalizedQuery = normalize(query);
  const normalizedDepartment = normalize(department);

  if (!normalizedQuery) return 1;

  if (normalizedQuery === normalizedDepartment) return 1000;

  if (normalizedDepartment.startsWith(normalizedQuery)) {
    return 800 + normalizedQuery.length;
  }

  if (normalizedDepartment.includes(normalizedQuery)) {
    return 500 + normalizedQuery.length;
  }

  const queryTokens = normalizedQuery.split(' ').filter(Boolean);
  const departmentTokens = normalizedDepartment.split(' ').filter(Boolean);

  const tokenScore = queryTokens.reduce((score, token) => {
    if (departmentTokens.some((departmentToken) => departmentToken.startsWith(token))) {
      return score + 120 + token.length;
    }
    if (departmentTokens.some((departmentToken) => departmentToken.includes(token))) {
      return score + 60 + token.length;
    }
    return score;
  }, 0);

  if (tokenScore > 0) return tokenScore;

  const distance = levenshtein(normalizedQuery, normalizedDepartment);
  const maxDistance = Math.max(2, Math.floor(normalizedQuery.length / 4));

  if (distance <= maxDistance) {
    return Math.max(0, 200 - distance * 25);
  }

  return 0;
}

export function isValidDepartment(value: string): value is Department {
  return DEPARTMENTS.includes(value as Department);
}

export function resolveDepartment(input: string): Department | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (isValidDepartment(trimmed)) return trimmed;

  const normalizedInput = normalize(trimmed);
  const exactNormalized = DEPARTMENTS.find((department) => normalize(department) === normalizedInput);
  if (exactNormalized) return exactNormalized;

  const [bestMatch] = DEPARTMENTS
    .map((department) => ({ department, score: scoreDepartment(trimmed, department) }))
    .filter((entry) => entry.score >= 120)
    .sort((a, b) => b.score - a.score);

  return bestMatch?.department ?? null;
}

export function getDepartmentSuggestions(query: string, limit = 8): Department[] {
  const trimmed = query.trim();

  if (!trimmed) {
    return [...DEPARTMENTS].slice(0, limit);
  }

  return DEPARTMENTS
    .map((department) => ({ department, score: scoreDepartment(trimmed, department) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.department.localeCompare(b.department))
    .slice(0, limit)
    .map((entry) => entry.department);
}
