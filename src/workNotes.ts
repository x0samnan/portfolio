export const estimatorNotes = [
  'The configurator starts with a project type and timeline, then incorporates selected integration add-ons.',
  'It generates a scope summary and lets visitors carry the choices into a booking link. The timeline is illustrative.',
] as const

export const revupNotes = [
  'The public repository uses the Next.js App Router and TypeScript for the site structure.',
  'The interface uses GSAP for motion. The source link is the evidence here; it is not a promise that a hosted version is still active.',
] as const

export const lab = [
  {
    title: 'Weather forecast app', stack: 'React / Tailwind CSS', repo: '/WeatherAppReact', action: 'View repository',
    description: 'A city-search interface for looking up current conditions and forecast data.',
    notes: ['The React UI fetches weather data from OpenWeather and renders a result for the selected city.', 'Source-only example: a live API credential or hosted instance is not part of this sample.'],
  },
  {
    title: 'Credit card fraud notebook', stack: 'Python / scikit-learn / Jupyter', repo: '/CC-Fraud-Detection', action: 'View notebook source',
    description: 'A learning notebook exploring transaction classification with logistic regression.',
    notes: ['The notebook splits labeled examples into training and test sets with stratification, fits a logistic regression model and evaluates its predictions.', 'This is a baseline exercise, not a live payment system or a claim about real-world fraud detection.'],
  },
] as const

export const capabilities = [
  { name: 'Web applications', stack: 'React, Next.js, TypeScript, Tailwind CSS', context: 'Visible in the estimator, Revup and personal projects.' },
  { name: 'APIs and delivery', stack: 'Node.js, Express, REST APIs, Postman', context: 'Tools and practices from my engineering roles.' },
  { name: 'Data and infrastructure', stack: 'PostgreSQL, MongoDB, Firebase, AWS, Docker', context: 'Additional software and infrastructure experience, including Git-based workflows.' },
  { name: 'Applied experiments', stack: 'Python, Jupyter, scikit-learn', context: 'Demonstrated in the public classification notebook.' },
] as const

export const career = [
  ['Set the pilot scope with founders: name the user, define the blocked job and agree how to test it.', 'Keep the deliverables to a staging demo, source code and setup notes.'],
  ['Coordinated client communication and delivery across the project lifecycle.', 'Developed working practices for asynchronous collaboration on a remote team.'],
  ['Implemented REST APIs and documented them in Postman.', 'Worked with React, Node.js and AWS deployments, and contributed to a legacy WordPress-to-Next.js migration.'],
  ['Worked on frontend and backend development across fintech, e-commerce and internal web applications.', 'Contributed to test coverage and code review and supported junior developers.'],
] as const
