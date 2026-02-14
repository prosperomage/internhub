// import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";
// import Navbar from "../components/Navbar";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <div>
      {/* <div>Hello "__root"!</div> */}
      {/* <Navbar /> */}
      <Outlet />
    </div >
  );
}
