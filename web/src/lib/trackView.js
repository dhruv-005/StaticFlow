export const trackView = () => {
  try {
    if (sessionStorage.getItem('sf_viewed')) return
    sessionStorage.setItem('sf_viewed', '1')
  } catch (e) {}
}
