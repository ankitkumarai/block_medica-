const STORAGE_KEY = "sanacare-tracked-requests";
const REQUEST_SAVED_EVENT = "sanacare-request-saved";

export function getTrackedRequests() {
  const savedRequests = sessionStorage.getItem(STORAGE_KEY);
  if (!savedRequests) return [];

  const parsedRequests = JSON.parse(savedRequests);
  if (!Array.isArray(parsedRequests)) {
    throw new Error("Saved request data is invalid.");
  }

  return parsedRequests;
}

export function saveTrackedRequest(request) {
  const requests = [request, ...getTrackedRequests()];
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  window.dispatchEvent(new Event(REQUEST_SAVED_EVENT));
  return request;
}

export function subscribeToTrackedRequests(onChange) {
  window.addEventListener(REQUEST_SAVED_EVENT, onChange);
  return () => window.removeEventListener(REQUEST_SAVED_EVENT, onChange);
}
