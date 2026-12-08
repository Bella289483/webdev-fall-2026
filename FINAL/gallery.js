// BELLA.ZIP 2.0 project data. Vue renders the home-page gallery from this array.
const projectData = [
  {
    id: 'jadeite-app',
    number: '01',
    title: 'jadeite app',
    category: 'Product Design',
    keywords: ['figma', 'ux research', 'mobile app', 'jade'],
    image: 'assets/jadeite-project.jpg',
    alt: 'Jadeite app interface and user testing process',
    visualClass: 'jadeite-project-art',
    link: 'projects.html#jadeite-app',
  },
  {
    id: 'one-sided',
    number: '02',
    title: 'one sided',
    category: 'Interactive Media',
    keywords: ['touchdesigner', 'projection', 'real-time visuals'],
    image: 'assets/one-sided-project.jpg',
    alt: 'Red and black TouchDesigner projection',
    visualClass: 'one-sided-project-art',
    link: 'projects.html#one-sided',
  },
  {
    id: 'find-me-adopt-me',
    number: '03',
    title: 'find me, adopt me',
    category: 'Social Campaign',
    keywords: ['touchdesigner', 'dogs', 'outdoor advertising', 'adoption'],
    image: 'assets/find-me-adopt-me.jpg',
    alt: 'Find Me Adopt Me stray dog campaign',
    visualClass: 'find-me-project-art',
    link: 'projects.html#find-me-adopt-me',
  },
  {
    id: 'idore-cast-pass',
    number: '04',
    title: 'IDORE cast pass',
    category: 'Visual Design',
    keywords: ['character design', 'artist card', 'collectible'],
    image: 'assets/idore-cast-pass.jpg',
    alt: 'IDORE Resident Cast Pass artist card design',
    visualClass: 'idore-project-art',
    link: 'projects.html#idore-cast-pass',
  },
]

const galleryRoot = document.querySelector('#project-gallery-app')

if (galleryRoot && window.Vue) {
  const { createApp } = window.Vue

  createApp({
    data() {
      return {
        projects: projectData,
        query: '',
        selectedCategory: 'All',
      }
    },
    computed: {
      categories() {
        return [...new Set(this.projects.map((project) => project.category))]
      },
      filteredProjects() {
        const query = this.query.toLowerCase()

        return this.projects.filter((project) => {
          const matchesCategory =
            this.selectedCategory === 'All' || project.category === this.selectedCategory
          const searchableText = [
            project.title,
            project.category,
            ...project.keywords,
          ]
            .join(' ')
            .toLowerCase()

          return matchesCategory && searchableText.includes(query)
        })
      },
    },
  }).mount(galleryRoot)
} else if (galleryRoot) {
  galleryRoot.removeAttribute('v-cloak')
  galleryRoot.innerHTML =
    '<p class="gallery-empty">The project gallery could not load. Open the complete project archive instead.</p>' +
    '<p class="gallery-fallback"><a href="projects.html">OPEN MY_PROJECTS.EXE →</a></p>'
}
