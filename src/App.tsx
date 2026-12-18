import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { Header } from "./components/WorkshopUI";
import Home from "./pages/Home";
import Workshops from "./pages/Workshops";
import Reserve from "./pages/Reserve";
import NotFound from "./pages/NotFound";

function RouterView() { const [location] = useLocation(); useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [location]); return <><Header /><Switch><Route path="/" component={Home} /><Route path="/oficinas" component={Workshops} /><Route path="/reservar" component={Reserve} /><Route path="/reservar/:workshopId" component={Reserve} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch></>; }
export default function App() { return <ErrorBoundary><RouterView /></ErrorBoundary>; }
