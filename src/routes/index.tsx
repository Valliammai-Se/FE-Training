import React, { FC, useContext, useEffect } from "react";
import {
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
import AuthWrapper from "../views/Auth/AuthWrapper";
import AppComponents from "../views/AppComponents";
import { AppRoutes } from "./routeConstants/appRoutes";
import LoginForm from "../views/Auth/LoginForm";
import RegisterForm from "../views/Auth/RegisterForm";
import ProductWrapper from "../views/Products";
 
interface RouteProps {
  path?: string
  element: React.ReactNode
  children?: RouteProps[]
}
const renderRoutes = (routes: RouteProps[], parentPath = '') => {
  return routes.map(({ path, element, children }, index) => {
    const uniqueKey = `${parentPath}-${index}`
    return (
      <Route key={uniqueKey} path={path} element={element}>
        {children && renderRoutes(children, uniqueKey)}
      </Route>
    )
  })
}
const AppRouter = () => {
  let routes: RouteProps[] = [
    { element: <AuthWrapper /> , children:  [
    { path: AppRoutes.REGISTER, element: <RegisterForm /> },
    { path: AppRoutes.LOGIN, element: <LoginForm /> },
  ]},
  {
    element : <ProductWrapper />, children:[
      {
        path: AppRoutes.PRODUCTSLIST,element: <ProductWrapper />
      }
    ],
  }
  ];
  if (Boolean(import.meta.env.VITE_UNDER_DEVELOPMENT)) {
    routes.push({
      path: AppRoutes.APP_COMPONENTS,
      element: <AppComponents />,
    });
  }

  return (
    <div>
      <BrowserRouter>
          <Routes>{renderRoutes(routes)}</Routes>
      </BrowserRouter>
    </div>
  );
};

export default AppRouter;
