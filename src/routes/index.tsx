import { createFileRoute } from "@tanstack/react-router";
import Body from "../components/Body";
// import Navbar from "../components/Navbar";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      {/* <Navbar /> */}
      <Body />
    </>
  );
}
