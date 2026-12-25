import "./App.css";
const images=[
{
     id: 1,
        title: "Mountain",
        category: "Nature",
        description:"Discover the beauty of mountains and peaceful landscapes.",
        url: "/images/mountain.jpg"

    },
    {
        id: 2,
        title: "City",
        category: "Buildings",
        description: "Explore busy streets and beautiful city architecture.",
        url: "/images/city.jpg"
    },
    {
        id: 3,
        title: "Ocean",
        category: "Nature",
        description:"Enjoy the calm waves and endless blue waters.",
        url: "/images/ocean.jpg"
}]
function App(){
    return(
    <div>
    <h1>My Image Gallery</h1>
    <div className="gallery">
    {images.map((image) => {
    return (
        <div key={image.id}>
            <img src={image.url} alt={image.title} />
            <h3>{image.title}</h3><p>{image.description}</p>
        </div>
    );
})
}</div></div>)}
export default App;