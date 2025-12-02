import { useState } from 'react';
import { motion } from 'motion/react';
import { Ruler, Info } from 'lucide-react';
import { Button } from './ui/button';

const sizeCategories = [
  {
    name: 'Bras',
    id: 'bras',
    sizes: [
      { band: '32', cups: ['A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G'] },
      { band: '34', cups: ['A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G'] },
      { band: '36', cups: ['A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G'] },
      { band: '38', cups: ['A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G'] },
      { band: '40', cups: ['B', 'C', 'D', 'DD', 'E', 'F', 'G'] },
      { band: '42', cups: ['C', 'D', 'DD', 'E', 'F', 'G'] },
      { band: '44', cups: ['D', 'DD', 'E', 'F', 'G'] },
    ],
    instructions: [
      'Measure around your ribcage, directly under your bust. Make sure the tape is level and snug.',
      'Add 4-5 inches to this measurement to get your band size (round to nearest even number).',
      'Measure around the fullest part of your bust, keeping the tape level.',
      'Subtract your band size from your bust measurement. Each inch difference equals one cup size (1" = A, 2" = B, 3" = C, etc.).'
    ]
  },
  {
    name: 'Panties & Lingerie',
    id: 'panties',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    measurements: {
      XS: { waist: '24-26"', hips: '34-36"' },
      S: { waist: '27-29"', hips: '37-39"' },
      M: { waist: '30-32"', hips: '40-42"' },
      L: { waist: '33-35"', hips: '43-45"' },
      XL: { waist: '36-38"', hips: '46-48"' },
      '2XL': { waist: '39-41"', hips: '49-51"' },
      '3XL': { waist: '42-44"', hips: '52-54"' },
    },
    instructions: [
      'Measure your natural waist (the narrowest part of your torso, usually above your belly button).',
      'Measure your hips at the widest part (usually around your hip bones).',
      'Compare your measurements to the size chart to find your best fit.'
    ]
  },
  {
    name: 'Sleep & Lounge',
    id: 'sleep',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
    measurements: {
      XS: { bust: '32-34"', waist: '24-26"', hips: '34-36"' },
      S: { bust: '35-37"', waist: '27-29"', hips: '37-39"' },
      M: { bust: '38-40"', waist: '30-32"', hips: '40-42"' },
      L: { bust: '41-43"', waist: '33-35"', hips: '43-45"' },
      XL: { bust: '44-46"', waist: '36-38"', hips: '46-48"' },
      '2XL': { bust: '47-49"', waist: '39-41"', hips: '49-51"' },
      '3XL': { bust: '50-52"', waist: '42-44"', hips: '52-54"' },
    },
    instructions: [
      'Measure your bust at the fullest point.',
      'Measure your natural waist.',
      'Measure your hips at the widest point.',
      'Compare all three measurements to find your size.'
    ]
  }
];

export function SizeGuide() {
  const [activeCategory, setActiveCategory] = useState('bras');

  const currentCategory = sizeCategories.find(cat => cat.id === activeCategory) || sizeCategories[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-500/20 rounded-full mb-6">
            <Ruler className="text-pink-300" size={40} />
          </div>
          <h1 className="text-4xl lg:text-5xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Size Guide
          </h1>
          <p className="text-gray-400 text-lg">
            Find your perfect fit with our comprehensive sizing guide
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {sizeCategories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              variant={activeCategory === category.id ? 'default' : 'outline'}
              className={
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                  : 'border-white/20 text-white hover:bg-white/10'
              }
            >
              {category.name}
            </Button>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Size Chart */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
          >
            <h2 className="text-2xl text-white mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {currentCategory.name} Size Chart
            </h2>

            {activeCategory === 'bras' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-gray-300">Band Size</th>
                      <th className="text-left py-3 px-4 text-gray-300">Available Cups</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCategory.sizes.map((size, index) => (
                      <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 text-white font-medium">{size.band}</td>
                        <td className="py-3 px-4 text-gray-300">{size.cups.join(', ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-gray-300">Size</th>
                      {Object.keys(currentCategory.measurements?.[currentCategory.sizes[0] as keyof typeof currentCategory.measurements] || {}).map((key) => (
                        <th key={key} className="text-left py-3 px-4 text-gray-300 capitalize">{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentCategory.sizes.map((size, index) => (
                      <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 text-white font-medium">{size}</td>
                        {currentCategory.measurements && Object.values(currentCategory.measurements[size as keyof typeof currentCategory.measurements] || {}).map((value, i) => (
                          <td key={i} className="py-3 px-4 text-gray-300">{value as string}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>

          {/* Measurement Instructions */}
          <motion.div
            key={`instructions-${activeCategory}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <Info className="text-pink-300" size={24} />
              <h2 className="text-2xl text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                How to Measure
              </h2>
            </div>

            <ol className="space-y-4">
              {currentCategory.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center text-pink-300 font-semibold">
                    {index + 1}
                  </span>
                  <p className="text-gray-300 leading-relaxed pt-1">{instruction}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 p-4 bg-pink-500/10 border border-pink-500/30 rounded-lg">
              <p className="text-sm text-pink-200">
                <strong>Tip:</strong> When in doubt between sizes, we recommend sizing up for comfort. 
                All our items are designed with stretch and flexibility in mind.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl text-white mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Need More Help?
          </h3>
          <p className="text-gray-400 mb-6">
            Still unsure about your size? Our customer service team can help you find the perfect fit.
          </p>
          <a href="/contact">
            <Button className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white">
              Contact Us
            </Button>
          </a>
        </motion.div>
      </div>

      {/* Load Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}

