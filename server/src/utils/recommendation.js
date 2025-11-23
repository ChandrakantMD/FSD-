const normalizeList = (list = []) =>
  list
    .filter(Boolean)
    .map((item) => item.trim().toLowerCase())
    .filter((item) => item.length);

const calculateSkillMatch = (studentSkills = [], requiredSkills = []) => {
  const studentSet = new Set(normalizeList(studentSkills));
  const requiredList = normalizeList(requiredSkills);

  if (requiredList.length === 0) {
    return 0;
  }

  const matched = requiredList.filter((skill) => studentSet.has(skill));
  return (matched.length / requiredList.length) * 100;
};

const getRecommendations = (student, internships) => {
  if (!student || !internships) return [];

  return internships
    .map((internship) => {
      const matchPercent = calculateSkillMatch(student.skills, internship.requiredSkills);
      let bonus = 0;

      if (
        student.preferredDomain &&
        internship.domain &&
        student.preferredDomain.toLowerCase() === internship.domain.toLowerCase()
      ) {
        bonus += 5;
      }

      if (
        student.preferredLocation &&
        internship.location &&
        student.preferredLocation.toLowerCase() === internship.location.toLowerCase()
      ) {
        bonus += 5;
      }

      return {
        internship,
        score: Math.min(matchPercent + bonus, 100),
        matchPercent,
      };
    })
    .sort((a, b) => b.score - a.score);
};

module.exports = { getRecommendations, calculateSkillMatch };
