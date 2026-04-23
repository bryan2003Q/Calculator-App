
function Home({ onShowSum, onShowCalculator }) {
    return (
        <div>
            <h1>Home page</h1>

            <button onClick={onShowSum}>Sum of two numbers</button>
            <button onClick={onShowCalculator}>Open Calculator</button>
        </div>

    );

};

export default Home;