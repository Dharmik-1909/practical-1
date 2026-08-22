import Header from './components/Header'
import Home from './components/Home'
import Footer from './components/Footer'
import './App.css'

const bikes = [
  {
    company: "Yamaha",
    img: "https://imgd.aeplcdn.com/1056x594/n/cw/ec/115871/mt-15-right-side-view-4.png?isig=0&q=80",
    model: "MT-15",
    category: "Naked",
    price: 169000
  },
  {
    company: "Royal Enfield",
    img: "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/new-classic-350/studio-shots/360/stealth-black/stealth-black-000.png",
    model: "Classic 350",
    category: "Cruiser",
    price: 193000
  },
  {
    company: "KTM",
    img: "https://www.bikewale.com/n/cw/ec/1/versions/--standard-obd-2b1741772118539.jpg",
    model: "Duke 390",
    category: "Naked",
    price: 298000
  },
  {
    company: "Honda",
    img: "https://powersports.honda.com/motorcycle/sport/-/media/products/family/cbr650r/trims/trim-main/cbr650r-e-clutch/2025/2025-cbr650r-e-clutch-grand_prix_red-1505x923.png",
    model: "CBR650R",
    category: "Sport",
    price: 950000
  },
  {
    company: "Bajaj",
    img: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/58025/pulsar-ns-right-side-view-12.png?isig=0",
    model: "Pulsar NS200",
    category: "Naked",
    price: 159000
  },
  {
    company: "TVS",
    img: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/49725/apache-200-right-side-view-2.png?isig=0",
    model: "Apache RTR 200",
    category: "Naked",
    price: 148000
  },
  {
    company: "Suzuki",
    img: "https://cdn.suzukimotorcycle.co.in/public-live/uploads/color-images/original/Gixxer-SF-1111.png",
    model: "Gixxer SF",
    category: "Sport",
    price: 137000
  },
  {
    company: "BMW",
    img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/126521/g-310-r-right-side-view.png?isig=0&q=80",
    model: "G 310 R",
    category: "Naked",
    price: 310000
  },
  {
    company: "Kawasaki",
    img: "https://imgd.aeplcdn.com/1056x594/n/bw/models/colors/kawasaki-select-model-metallic-carbon-gray-1676441556058.png?q=80",
    model: "Ninja 400",
    category: "Sport",
    price: 520000
  },
  {
    company: "Ducati",
    img: "https://imgd.aeplcdn.com/1056x594/n/ki7t5hb_1884465.webp?q=80",
    model: "Panigale V2",
    category: "Superbike",
    price: 2000000
  },
  {
    company: "Harley-Davidson",
    img: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/1/versions/harleydavidson-iron-883-standard1677237126841.jpg",
    model: "Iron 883",
    category: "Cruiser",
    price: 920000
  },
  {
    company: "Triumph",
    img: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/137433/street-triple-rs-right-side-view-5.png?isig=0",
    model: "Street Triple",
    category: "Naked",
    price: 1050000
  },
  {
    company: "Hero",
    img: "https://www.bikewale.com/n/cw/ec/150591/xtreme-160r-4v-right-side-view-2.png?isig=0",
    model: "Xtreme 160R",
    category: "Naked",
    price: 125000
  },
  {
    company: "Royal Enfield",
    img: "https://www.royalenfield.com/content/dam/royal-enfield/super-meteor-650/motorcycles/colors/studio-shots/celestial-blue/new/celestial_blue_000.webp",
    model: "Meteor 650",
    category: "Cruiser",
    price: 490000
  },
  {
    company: "Yamaha",
    img: "https://imgd.aeplcdn.com/664x374/n/bw/models/colors/yamaha-select-model-metallic-red-1704802630538.png?q=80",
    model: "R15 V4",
    category: "Sport",
    price: 182000
  }
];
function App() {
  return (
    <>
    <Header/>
    <Home mydata={bikes}/>
    <Footer/>
    </>
  )
}

export default App
