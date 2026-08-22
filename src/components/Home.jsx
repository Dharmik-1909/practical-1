function Home(props) {
    return (
        <section>
            <main>
                <h1> Bike Collection</h1>
            </main>
            <div>
                {
                    props.mydata.map((data, index) => {
                        return (
                            <div className="card" key={index}>
                                <h2>{data.company}</h2>
                                <img src={data.img} alt="" />
                                <h3>{data.model}</h3>
                                <h3>{data.category}</h3>
                                <p>Price : ₹{data.price}</p>
                            </div>
                        )
                    })
                }
            </div>
        </section>
    )
}

export default Home