import { httpClient } from './httpClient.js'
import { fallbackEventImage } from '../data/events.js'

const normalizeEvent = (event) => {
  if (!event) return event
  const image = event.image || event.imageUrl || event.coverImage?.dataUrl || fallbackEventImage
  const accessibility = event.accessibility || {}
  const groups = accessibility.groups ?? event.accessibilityGroups ?? []
  const rawResources = accessibility.resources ?? event.assistiveResources ?? []
  const resources = Array.isArray(rawResources)
    ? rawResources
    : typeof rawResources === 'string'
      ? rawResources.split(/\r?\n/).map((resource) => resource.trim()).filter(Boolean)
      : []

  return {
    ...event,
    image,
    fallbackImage: event.fallbackImage || fallbackEventImage,
    accessibility: {
      ...accessibility,
      groups: Array.isArray(groups) ? groups : [],
      resources,
      onsiteSupport: accessibility.onsiteSupport ?? event.onsiteSupport ?? '',
    },
  }
}

const normalizeEvents = (events) => events.map(normalizeEvent)

export const eventsService = {
  async list(options = {}) {
    const query = new URLSearchParams()
    if (options.featured) query.set('featured', 'true')
    if (options.organizerId) query.set('organizerId', options.organizerId)
    if (options.category) query.set('category', options.category)

    const qs = query.toString()
    const endpoint = `/events${qs ? `?${qs}` : ''}`
    return normalizeEvents(await httpClient.get(endpoint))
  },

  async listFeatured() {
    return this.list({ featured: true })
  },

  async getById(eventId) {
    try {
      return normalizeEvent(await httpClient.get(`/events/${eventId}`))
    } catch (_error) {
      return null
    }
  },

  async create(data) {
    return normalizeEvent(await httpClient.post('/events', data))
  },

  async update(eventId, changes) {
    return normalizeEvent(await httpClient.patch(`/events/${eventId}`, changes))
  },

  async remove(eventId) {
    await httpClient.delete(`/events/${eventId}`)
    return true
  },
}
