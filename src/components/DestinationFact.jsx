import { useSelector } from "react-redux";

const DestinationFact = () => {
    const selectedDestination = useSelector(
        (state) => state.destinationStore.destinationSelected
    );
    //console.log(selectedDestination);

    if (!selectedDestination) {
        return (
            <div className="text-center pt-4 text-warning">
                Select a Destination
            </div>
        );
    } else {
        return (
            <div className="text-center border p-3 m-3">
                <h4 className="text-success">{selectedDestination.name}</h4>
                <p>Days to stay: {selectedDestination.days}</p>
                <p>Fact: {selectedDestination.fact}</p>
            </div>
        );
    }
};

export default DestinationFact;
