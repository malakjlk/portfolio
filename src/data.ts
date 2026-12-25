// Edit this file to update the website. Empty links stay hidden.

export const links = {
  email: 'malakkjb@gmail.com',
  linkedin: 'https://www.linkedin.com/in/malak-j-158b04263',
  github: 'https://github.com/malakjlk',
  cv: '', // example: './Malak-Jlaika-CV.pdf' (put the file in the "public" folder)
}

export const sections = [
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const examples = [
  {
    language: 'PHP',
    before: `$id = $_GET['id'];
$q  = "SELECT * FROM users
       WHERE id = $id";
$r  = mysql_query($q);
$row = mysql_fetch_assoc($r);`,
    after: `def find_user(db, user_id: int):
    return db.execute(
        "SELECT * FROM users WHERE id = ?",
        (user_id,),
    ).fetchone()`,
    note: 'The SQL injection flaw is removed during the conversion.',
  },
  {
    language: 'COBOL',
    before: `COMPUTE WS-LEFT =
    WS-ANNUAL - WS-TAKEN
IF WS-LEFT < 0
    MOVE 0 TO WS-LEFT
END-IF.`,
    after: `def days_left(annual: int, taken: int) -> int:
    return max(annual - taken, 0)`,
    note: 'The business rule stays the same: a balance never goes below zero.',
  },
  {
    language: 'Fortran',
    before: `      REAL FUNCTION MEAN(X, N)
      INTEGER I, N
      REAL X(N), S
      S = 0.0
      DO 10 I = 1, N
   10 S = S + X(I)
      MEAN = S / N
      END`,
    after: `def mean(values: list[float]) -> float:
    return sum(values) / len(values)`,
    note: 'The numbered loop becomes one readable line.',
  },
]

export const steps = [
  ['Understand', 'The code is parsed and mapped: structure, dependencies and security flaws.'],
  ['Generate', 'An LLM agent writes the Python version, guided by similar migrations.'],
  ['Assemble', 'The converted files are joined into one working project.'],
  ['Verify', 'Tests, behavior comparison, property checks and a security audit.'],
  ['Deliver', 'Faulty modules go back for correction. The rest ships with a report.'],
]

export const stack = ['Python', 'Java', 'React', 'Spring Boot', 'FastAPI', 'Django', 'Docker', 'CrewAI', 'RAG', 'Laravel', 'Kubernetes', 'MySQL', 'GitHub Actions', 'MongoDB', 'Linux']

export const filters = ['All', 'AI', 'Full stack', 'Web', 'Internships'] as const
export type Filter = (typeof filters)[number]

export type Project = {
  name: string
  text: string
  tech: string
  groups: Filter[]
  place?: string
  big?: boolean
  url?: string
}

export const projects: Project[] = [
  { name: 'Task Management Application', text: 'A full stack application to create, organize and follow tasks, with secure sign in.', tech: 'Java, Spring Boot, Spring Security, JWT, React, MySQL, JPA / Hibernate', groups: ['Full stack'], big: true },
  { name: 'Online Learning Platform', text: 'A platform for following courses online and managing their content.', tech: 'Java, Spring Boot, React, MySQL, JPA / Hibernate', groups: ['Full stack'], big: true },
  { name: 'AI Recipe Generator', text: 'An application that uses a language model to generate recipes.', tech: 'Python, LLM APIs, REST APIs', groups: ['AI'], big: true },
  { name: 'Faculty Management System', text: 'Academic and administrative management for a faculty.', tech: 'Java, Spring Boot, MySQL, JPA / Hibernate', groups: ['Full stack'], big: true },
  { name: 'HR Management System', place: 'Internship at RADEEJ', text: 'Absences, leave, tasks and performance tracking.', tech: 'Django, HTML, CSS, JavaScript', groups: ['Full stack', 'Internships'] },
  { name: 'Leave and Hotel Reservations', place: 'Internship at OCP', text: 'Employee leave and hotel bookings on one platform.', tech: 'Laravel, HTML, CSS, JavaScript', groups: ['Full stack', 'Internships'] },
  { name: 'School Supplies Inventory', place: 'Internship at the Ministry of National Education', text: 'Tracking of supplies sent to schools.', tech: 'HTML, CSS, JavaScript', groups: ['Web', 'Internships'] },
  { name: 'E-commerce Website', text: 'An online shopping website.', tech: 'PHP, HTML, CSS, JavaScript', groups: ['Web'] },
  { name: 'CV Generator', text: 'A web application for creating CVs.', tech: 'JavaScript, HTML, CSS', groups: ['Web'] },
  { name: 'Gym Management System', text: 'Management of a gym and its memberships.', tech: 'PHP, HTML, CSS, JavaScript', groups: ['Web'] },
]

export const experience = [
  { date: 'April to June 2024', company: 'RADEEJ', role: 'Software Engineering Intern, El Jadida, Morocco', text: 'At the water and electricity distribution authority, I designed and developed a web based HR application with Django. It manages meetings, availability, employee leave, task assignment and performance evaluation.' },
  { date: 'April to May 2023', company: 'OCP Group', role: 'Software Engineering Intern, El Jadida, Morocco', text: 'I designed and developed a Laravel platform for employee leave and hotel reservations. It handles leave requests, and books hotels according to availability and partner agreements.' },
  { date: 'July to August 2022', company: 'Ministry of National Education', role: 'Web Development Intern, Provincial Delegation of Sidi Bennour, Morocco', text: 'I built an inventory website for the supplies given to schools at the start of the year. It records types, quantities, beneficiaries and the allocation of each school.' },
]

export const skills = [
  ['Programming languages', 'Java, Python, C, C++, PHP, SQL, NoSQL'],
  ['Frameworks and web', 'Spring Boot, Django, FastAPI, Laravel, React.js, HTML, CSS, JavaScript, WordPress'],
  ['AI and LLMs', 'LLM APIs, Retrieval Augmented Generation (RAG), multi agent systems (CrewAI), prompt engineering, embeddings, vector search (FAISS, CodeBERT)'],
  ['Data science and machine learning', 'Machine learning, deep learning, big data, NumPy, Matplotlib'],
  ['DevOps and cloud', 'Git, GitHub, GitHub Actions, Docker, Kubernetes, Jenkins'],
  ['Quality, testing and security', 'Z3 (formal verification), Tree-sitter and AST (static analysis), Hypothesis (automated testing), Bandit, CWE'],
  ['Databases', 'MySQL, Oracle, MongoDB'],
  ['Architecture and modeling', 'Microservices, UML, Merise'],
  ['Systems and networking', 'Linux, network administration'],
  ['Additional technologies', 'Internet of Things (IoT), blockchain'],
]

export const softSkills = 'Effective collaboration, autonomy and initiative, analytical thinking, quick adaptability, time management, continuous learning.'

export const education = [
  ['2024 to 2026', "Master's in Software Engineering and Cloud Computing", 'Faculty of Sciences, Ibn Tofaïl University, Kénitra, Morocco'],
  ['2023 to 2024', "Bachelor's in Computer Engineering and Digital Governance", 'EST Kénitra, Morocco'],
  ['2021 to 2023', 'University Technology Diploma (DUT) in Computer Engineering', 'EST Sidi Bennour, Morocco'],
]

export const languages = [
  ['Arabic', 'Native'],
  ['French', 'Advanced, C1 (TCF Québec)'],
  ['English', 'Advanced, C1 (Rosetta Stone)'],
]
