const desktopNotes = [
  '🪐 good ideas, strange days, and changing hair colors',
  '☆ currently making something a little weird',
  '♡ made with too many tabs open',
  '✦ welcome to my corner of the internet',
]

const randomNote = document.querySelector('#random-note')

if (randomNote) {
  const index = Math.floor(Math.random() * desktopNotes.length)
  randomNote.textContent = desktopNotes[index]
}

// Theme preference is shared by the home and projects pages.
const themeStorageKey = 'bella-zip-theme'

function readSavedTheme() {
  try {
    return localStorage.getItem(themeStorageKey) || 'blue'
  } catch {
    return 'blue'
  }
}

function applyTheme(theme) {
  const safeTheme = theme === 'pink' ? 'pink' : 'blue'
  document.documentElement.dataset.theme = safeTheme

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    const pinkIsActive = safeTheme === 'pink'
    button.setAttribute('aria-pressed', String(pinkIsActive))
    button.setAttribute(
      'aria-label',
      pinkIsActive ? 'Switch to blue desktop theme' : 'Switch to pink desktop theme',
    )

    const label = button.querySelector('[data-theme-label]')
    if (label) label.textContent = pinkIsActive ? 'BLUE MODE' : 'PINK MODE'
  })
}

applyTheme(readSavedTheme())

document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'pink' ? 'blue' : 'pink'
    applyTheme(nextTheme)

    try {
      localStorage.setItem(themeStorageKey, nextTheme)
    } catch {
      // The theme still works for this visit when storage is unavailable.
    }
  })
})

window.addEventListener('storage', (event) => {
  if (event.key === themeStorageKey && event.newValue) applyTheme(event.newValue)
})

// The main desktop windows can be minimized or closed, then restored from the taskbar.
const desktopWindows = new Map(
  [...document.querySelectorAll('[data-window]')].map((windowElement) => [
    windowElement.dataset.window,
    windowElement,
  ]),
)

function restoreButtonFor(name) {
  return document.querySelector(`[data-window-restore="${name}"]`)
}

function setWindowVisible(name, isVisible, shouldFocus = false) {
  const windowElement = desktopWindows.get(name)
  if (!windowElement) return

  windowElement.hidden = !isVisible
  windowElement.classList.toggle('is-window-hidden', !isVisible)

  const restoreButton = restoreButtonFor(name)
  if (restoreButton) {
    restoreButton.classList.toggle('active-tab', isVisible)
    restoreButton.setAttribute('aria-pressed', String(isVisible))
  }

  if (isVisible && shouldFocus) {
    windowElement.setAttribute('tabindex', '-1')
    windowElement.focus({ preventScroll: false })
  }
}

desktopWindows.forEach((windowElement, name) => {
  windowElement.querySelectorAll('[data-window-action]').forEach((button) => {
    button.addEventListener('click', () => {
      setWindowVisible(name, false)
      restoreButtonFor(name)?.focus()
    })
  })

  setWindowVisible(name, true)
})

document.querySelectorAll('[data-window-restore]').forEach((button) => {
  button.addEventListener('click', () => {
    setWindowVisible(button.dataset.windowRestore, true, true)
  })
})

// Keep the retro clock useful instead of displaying a fixed assignment date.
function updateClock() {
  const now = new Date()
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const date = now.toLocaleDateString([], { year: 'numeric', month: '2-digit', day: '2-digit' })

  document.querySelectorAll('[data-clock]').forEach((clock) => {
    clock.textContent = time
  })
  document.querySelectorAll('[data-date]').forEach((dateElement) => {
    dateElement.textContent = date
  })
}

updateClock()
window.setInterval(updateClock, 30000)

// The project archive can be searched directly without returning to the home page.
const archiveSearchInput = document.querySelector('[data-archive-search]')
const archiveCategorySelect = document.querySelector('[data-archive-category]')
const archiveProjects = [...document.querySelectorAll('.archive-project')]

function filterArchiveProjects() {
  if (!archiveSearchInput || !archiveCategorySelect || !archiveProjects.length) return

  const query = archiveSearchInput.value.trim().toLowerCase()
  const category = archiveCategorySelect.value
  let visibleCount = 0

  archiveProjects.forEach((project) => {
    const matchesQuery = project.textContent.toLowerCase().includes(query)
    const matchesCategory = category === 'All' || project.dataset.projectCategory === category
    const isVisible = matchesQuery && matchesCategory

    project.hidden = !isVisible
    if (isVisible) visibleCount += 1
  })

  const status = document.querySelector('[data-archive-search-status]')
  if (status) status.textContent = `${visibleCount} project${visibleCount === 1 ? '' : 's'} found`

  const folderCount = document.querySelector('[data-project-folder-count]')
  if (folderCount) folderCount.textContent = `${visibleCount} folder${visibleCount === 1 ? '' : 's'}`

  const emptyMessage = document.querySelector('[data-archive-search-empty]')
  if (emptyMessage) emptyMessage.hidden = visibleCount !== 0
}

archiveSearchInput?.addEventListener('input', filterArchiveProjects)
archiveCategorySelect?.addEventListener('change', filterArchiveProjects)

// Escape closes the currently targeted About, Contact, Secret, or media window.
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !window.location.hash) return

  const target = document.querySelector(window.location.hash)
  if (!target?.matches('.modal, .image-lightbox')) return

  target.querySelector('.window-controls a')?.click()
})

// Play the boot animation once per tab instead of blocking every page visit.
try {
  if (sessionStorage.getItem('bella-zip-boot-seen')) {
    document.body.classList.add('boot-skipped')
  } else {
    window.setTimeout(() => sessionStorage.setItem('bella-zip-boot-seen', 'true'), 1500)
  }
} catch {
  // The visual animation remains available when session storage is blocked.
}
