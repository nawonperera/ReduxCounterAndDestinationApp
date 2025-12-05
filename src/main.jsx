import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./layout/Header.jsx";
import Footer from "./layout/Footer.jsx";
import { store } from "./redux/store.js";
import { Provider } from "react-redux";
import Counter from "./components/Counter.jsx";
import DestinationList from "./components/DestinationList.jsx";
import DestinationFact from "./components/DestinationFact.jsx";
import ResetApp from "./components/ResetApp.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Provider store={store}>
            <div className="d-flex flex-column min-vh-100">
                <Header />
                <main className="flex-grow-1 roe">
                    <div className="col-12">
                        <ResetApp />
                        <Counter />
                    </div>
                    <div className="p-3 m-4 border">
                        <h4 className="text-success pb-4 text-center">
                            Destination List
                        </h4>
                        <DestinationList />
                        <DestinationFact />
                    </div>
                </main>
                <Footer />
            </div>
        </Provider>
    </StrictMode>
);
