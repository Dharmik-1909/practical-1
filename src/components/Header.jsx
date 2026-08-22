function Header() {
    return (
        <nav style={navbar.parentstyle}>
            <div>
                <img className="logo" src="https://images.seeklogo.com/logo-png/65/2/royal-enfield-black-logo-png_seeklogo-656744.png" alt="" />
            </div>
            <div >
                <ul style={navbar.ulstyle}>
                    <li>home</li>
                    <li>about</li>
                    <li>service</li>
                    <li>contact us</li>
                </ul>
            </div>
        </nav>
    )
}

export default Header

const navbar = {
    parentstyle: {
        backgroundColor: "darkgray",
        display: "flex",
        justifyContent: "space-between" ,
        alignItems: "center",
        padding: "15px"
    },
    ulstyle: {
        gap: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        listStyle: "none"
    }
}