import Header from './components/Header';
import Banner from './components/Banner';
import SmallCard from './components/SmallCard';
import MediumCard from './components/MediumCard';
import LargeCard from './components/LargeCard';
import Footer from './components/Footer';

const nearby = [
  { location: 'Indore', distance: '2 hours away', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=500&q=85' },
  { location: 'Udaipur', distance: '5 hours away', img: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=500&q=85' },
  { location: 'Mumbai', distance: '6 hours away', img: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=500&q=85' },
  { location: 'Jaipur', distance: '7 hours away', img: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=500&q=85' },
  { location: 'Goa', distance: '8 hours away', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&q=85' },
  { location: 'Pune', distance: '9 hours away', img: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=500&q=85' },
  { location: 'Manali', distance: '12 hours away', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=500&q=85' },
  { location: 'Rishikesh', distance: '13 hours away', img: 'https://images.unsplash.com/photo-1581793745862-99billd6e3c5?w=500&q=85' },
];

const stays = [
  { title: 'Cabins', img: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900&q=85' },
  { title: 'Amazing views', img: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900&q=85' },
  { title: 'Tiny homes', img: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=900&q=85' },
  { title: 'Beachfront', img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=900&q=85' },
  { title: 'Design stays', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85' },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Banner />
      <main className="page-shell">
        <section id="explore" className="section-block">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A little change of scenery</p>
              <h2>Explore nearby</h2>
              <p className="section-subtitle">Find a place to stay close to home.</p>
            </div>
            <span className="section-count">01 / DESTINATIONS</span>
          </div>
          <div className="nearby-grid">
            {nearby.map((item) => <SmallCard key={item.location} {...item} />)}
          </div>
        </section>

        <section id="stays" className="section-block live-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Stay somewhere memorable</p>
              <h2>Live anywhere</h2>
              <p className="section-subtitle">Spaces that make getting away feel special.</p>
            </div>
            <span className="section-count">02 / STAY YOUR WAY</span>
          </div>
          <div className="stays-row">
            {stays.map((item) => <MediumCard key={item.title} {...item} />)}
          </div>
        </section>

        <section id="inspiration" className="inspiration-section">
          <LargeCard
            img="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1800&q=90"
            title="Find your somewhere."
            description="A slower morning, a new view, a story worth remembering. Your next escape starts here."
            buttonText="Get inspired"
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
