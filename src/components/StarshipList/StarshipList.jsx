import StarshipCard from '../StarshipCard/StarshipCard.jsx';

const starshipList = (props) => {
    const ships = props.starships || [];
    return (
        <>
        <h2>Starships</h2>
        <p>Results: {ships.length}</p>
        <ul className="starship-list">
            {ships.map((starship, index) => (
                <StarshipCard key={index} starship={starship} />
            ))}
        </ul>
        </>
    );
};

export default starshipList;