// Centralized app navigation so route targets live in one place and aren't tied to any single feature.

const routes = {
  home: "/",
  login: "/auth/login",
  logout: "/auth/logout",
  dashboard: "/dashboard",
  locations: "/dashboard/locations",
  addLocation: "/dashboard/locations/add",
};

export function useNavigation() {
  return {
    home: routes.home,
    login: routes.login,
    dashboard: routes.dashboard,
    logout: routes.logout,
    locations: routes.locations,
    addLocation: routes.addLocation,
    goToHome: () => navigateTo(routes.home as string),
    goToLogin: () => navigateTo(routes.login as string),
    goToDashboard: () => navigateTo(routes.dashboard as string),
    goToLogout: () => navigateTo(routes.logout as string),
    goToLocations: () => navigateTo(routes.locations as string),
    goToAddLocation: () => navigateTo(routes.addLocation as string),
  };
}
