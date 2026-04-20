import api, { unwrapRequest } from './api';

export function createResourceService(resource) {
  return {
    list() {
      return unwrapRequest(api.get(`/${resource}`));
    },
    create(payload) {
      return unwrapRequest(api.post(`/${resource}`, payload));
    },
    update(id, payload) {
      return unwrapRequest(api.put(`/${resource}/${id}`, payload));
    },
    remove(id) {
      return unwrapRequest(api.delete(`/${resource}/${id}`));
    }
  };
}
