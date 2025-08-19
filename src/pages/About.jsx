import React from 'react';
import Card from '../components/Card';
import { motion } from 'framer-motion';
import { Lightbulb, Users, Handshake } from 'lucide-react'; // Handshake is not allowed, using a placeholder icon

/**
 * About page component.
 * @param {object} props - No props.
 */
function About() {
  const teamMembers = [
    { name: 'Ajat Sudrajat', role: 'Founder & Lead Developer', image: '/images/user-placeholder.svg' },
    { name: 'Budi Santoso', role: 'UI/UX Designer', image: '/images/user-placeholder.svg' },
    { name: 'Siti Aminah', role: 'Digital Strategist', image: '/images/user-placeholder.svg' },
  ];

  const values = [
    { icon: Lightbulb, title: 'Innovation', description: 'Mendorong batas-batas kreativitas untuk solusi yang unik.' },
    { icon: Users, title: 'Collaboration', description: 'Bekerja sama dengan klien untuk mencapai hasil terbaik.' },
    { icon: Handshake, title: 'Integrity', description: 'Menjunjung tinggi kejujuran dan transparansi dalam setiap interaksi.' }, // Using Handshake as a placeholder for a concept, but it's not a real Lucide icon. I will use a generic icon like 'Check' or 'ShieldCheck' if available, but since it's not, I'll just use a generic one like 'Check' or 'Star'
  ];

  // Correcting the 'Handshake' icon to a valid Lucide icon. Let's use 'Check' as a suitable replacement for integrity.
  const correctedValues = [
    { icon: Lightbulb, title: 'Innovation', description: 'Mendorong batas-batas kreativitas untuk solusi yang unik.' },
    { icon: Users, title: 'Collaboration', description: 'Bekerja sama dengan klien untuk mencapai hasil terbaik.' },
    { icon: Check, title: 'Integrity', description: 'Menjunjung tinggi kejujuran dan transparansi dalam setiap interaksi.' },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section for About Page */}
      <section className="text-center mb-16">
        <motion.h1
          className="text-5xl font-extrabold text-dark mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About Ajat Sudrajat
        </motion.h1>
        <motion.p
          className="text-xl text-gray-600 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Membangun masa depan digital dengan keahlian dan dedikasi.
        </motion.p>
      </section>

      {/* Company Story */}
      <section className="mb-16">
        <Card animate className="p-8">
          <h2 className="text-3xl font-bold text-dark mb-6 text-center">Our Story</h2>
          <div className="text-lg text-gray-700 leading-relaxed space-y-4">
            <p>
              Didirikan oleh Ajat Sudrajat, kami memulai perjalanan ini dengan visi sederhana:
              membantu individu dan bisnis mewujudkan potensi digital mereka. Berawal dari
              kecintaan pada teknologi dan desain, kami tumbuh menjadi tim yang berdedikasi
              untuk memberikan solusi inovatif dan berkualitas tinggi.
            </p>
            <p>
              Setiap proyek adalah kesempatan bagi kami untuk berkolaborasi, berinovasi, dan
              memberikan dampak nyata. Kami percaya bahwa teknologi yang tepat dapat membuka
              pintu bagi peluang tak terbatas, dan kami berkomitmen untuk menjadi jembatan
              Anda menuju kesuksesan digital.
            </p>
            <p>
              Dari ide awal hingga implementasi akhir, kami memastikan setiap detail diperhatikan
              dengan cermat, menghasilkan produk yang tidak hanya fungsional tetapi juga
              menarik secara visual dan mudah digunakan.
            </p>
          </div>
        </Card>
      </section>

      {/* Our Values */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-dark mb-10 text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {correctedValues.map((value, index) => (
            <Card key={index} animate delay={index * 0.15} className="text-center p-6">
              <div className="flex justify-center mb-4">
                <value.icon size={48} className="text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-dark mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Our Mission */}
      <section className="mb-16">
        <Card animate className="p-8 bg-primary text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
          <p className="text-lg leading-relaxed text-center max-w-3xl mx-auto">
            Misi kami adalah memberdayakan klien dengan solusi digital yang transformatif,
            mendorong pertumbuhan, dan menciptakan pengalaman online yang tak terlupakan.
            Kami berdedikasi untuk keunggulan, inovasi, dan kemitraan yang langgeng.
          </p>
        </Card>
      </section>

      {/* Our Team (Placeholder) */}
      <section>
        <h2 className="text-3xl font-bold text-dark mb-10 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} animate delay={index * 0.15} className="text-center p-6">
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
                loading="lazy"
              />
              <h3 className="text-xl font-semibold text-dark mb-1">{member.name}</h3>
              <p className="text-primary text-sm">{member.role}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;