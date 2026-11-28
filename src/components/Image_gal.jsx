
import image1 from "../image/image1.jpg"
import image2 from "../image/image2.jpg"
import image3 from "../image/image3.jpg"
import image4 from "../image/image4.jpg"
import "../assets/style.css"

const Image_gallery = () => {

  const gallery = [
    {
      id: 1,
      url: image1,
      title: "Beautiful Flower",
      description: "A beautiful pink flower"
    },
    {
      id: 2,
      url: image2,
      title: "Nature",
      description: "Green nature photography"
    },
    {
      id: 3,
      url: image3,
      title: "Mountain",
      description: "Beautiful mountain view"
    },
    {
      id: 4,
      url: image4,
      title: "Sunset",
      description: "Beautiful sunset view"
    },
    {
      id: 5,
      url: image1,
      title: "Beautiful Flower",
      description: "A beautiful pink flower",
    },
    {
      id: 6,
      url: image3,
      title: "Mountain",
      description: "Beautiful mountain view"
    },
  ]

  return (
    <div className="container">
      <h1>My Image Gallery</h1>

      <div>
      <div className="img__gallery">
      
        {gallery.map((image) => (
          <div className="img__card" key={image.id}>

            <img
              src={image.url}
              alt={image.title}
            />

            <div className="img__details">
              <h2>{image.title}</h2>
              <p>{image.description}</p>
            </div>

          </div>
        ))}

      </div>
      </div>
    </div>
  )
}

export default Image_gallery
