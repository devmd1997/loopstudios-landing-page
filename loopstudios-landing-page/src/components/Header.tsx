import NavigationHeader from "./NavigationHeader";

export default function Header() {
    return (
        <header>
            <div className="header-content">
                <NavigationHeader />
                <div className="header-title-container">
                    <h1 className="text-white">Immersive<br/>Experiences<br/>That <br className="md:hidden"/>Deliver</h1>
                </div>
            </div>
        </header>
    )
}