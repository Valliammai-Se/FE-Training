export const NavigationRoutes = {
  AUTH: "/auth",
  REGISTER: "/auth/register",
  LOGIN: "/auth/login",
};

export const AppRoutes = {
  APP_COMPONENTS:"/",
  HOME: "/home",
  REGISTER: "/auth/register",
  LOGIN: "/auth/login",
  PRODUCTSLIST : "/products"
};
// const createNestedRoutes = <T extends Record<string, string>>(
//   basePath: string,
//   routes: T,
// ): { [K in keyof T]: string } => {
//   return Object.fromEntries(
//     Object.entries(routes).map(([key, value]) => [key, `${basePath}${value}`]),
//   ) as { [K in keyof T]: string }
// }

