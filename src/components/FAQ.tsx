import { motion } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { HelpCircle } from 'lucide-react';

const faqData = [
  {
    category: 'Shipping & Delivery',
    questions: [
      {
        question: 'How long does shipping take?',
        answer: 'Standard shipping typically takes 5-7 business days. Express shipping (2-3 business days) and overnight shipping options are also available at checkout. International shipping times vary by location.'
      },
      {
        question: 'Do you ship internationally?',
        answer: 'Yes! We ship to over 50 countries worldwide. International shipping rates and delivery times vary by destination. You can see the exact shipping cost and estimated delivery time at checkout.'
      },
      {
        question: 'What shipping carriers do you use?',
        answer: 'We use trusted carriers including USPS, FedEx, and DHL for international orders. The carrier used depends on your location and the shipping method selected.'
      },
      {
        question: 'Can I track my order?',
        answer: 'Yes! Once your order ships, you\'ll receive a tracking number via email. You can track your package in real-time using the tracking link provided.'
      }
    ]
  },
  {
    category: 'Returns & Exchanges',
    questions: [
      {
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return policy on all unworn items in their original packaging with tags attached. Items must be in new, unused condition. Intimate items cannot be returned for hygiene reasons unless defective.'
      },
      {
        question: 'How do I return an item?',
        answer: 'To initiate a return, log into your account and go to Order History. Select the order you want to return and follow the return instructions. You\'ll receive a prepaid return label via email.'
      },
      {
        question: 'How long do refunds take?',
        answer: 'Once we receive your return, we\'ll process it within 5-7 business days. Refunds will be issued to your original payment method and may take 5-10 business days to appear in your account.'
      },
      {
        question: 'Can I exchange an item for a different size?',
        answer: 'Yes! You can exchange items for a different size or color. Simply initiate a return and place a new order for the desired item. If the new item is more expensive, you\'ll pay the difference. If it\'s less expensive, you\'ll receive a refund for the difference.'
      }
    ]
  },
  {
    category: 'Sizing & Fit',
    questions: [
      {
        question: 'How do I find my correct size?',
        answer: 'We provide detailed size guides for each product category. Visit our Size Guide page for comprehensive measurement instructions. For bras, we recommend getting professionally fitted or using our online fit finder tool.'
      },
      {
        question: 'What if my size is out of stock?',
        answer: 'You can sign up for back-in-stock notifications on any product page. We\'ll email you as soon as your size becomes available again.'
      },
      {
        question: 'Do you offer size exchanges?',
        answer: 'Yes! If your item doesn\'t fit, you can exchange it for a different size within 30 days of purchase. See our Returns & Exchanges section for details.'
      },
      {
        question: 'What size range do you carry?',
        answer: 'We\'re committed to size inclusivity! We carry sizes XS-3XL for most items and cup sizes A-G for bras. Check individual product pages for specific size availability.'
      }
    ]
  },
  {
    category: 'Product Care',
    questions: [
      {
        question: 'How should I care for my lingerie?',
        answer: 'We recommend hand washing in cold water with a gentle detergent. Avoid bleach and fabric softeners. Lay flat to dry or hang to air dry. Never put lingerie in the dryer as it can damage delicate fabrics and elastic.'
      },
      {
        question: 'Can I machine wash my items?',
        answer: 'While we recommend hand washing for best results, most items can be machine washed on a delicate cycle in cold water. Use a lingerie bag to protect delicate items and always air dry.'
      },
      {
        question: 'What materials are your products made from?',
        answer: 'We use premium materials including silk, lace, satin, cotton, and high-quality synthetic blends. Each product page lists the specific materials used.'
      }
    ]
  },
  {
    category: 'Orders & Payment',
    questions: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and Shop Pay. All payments are processed securely through encrypted connections.'
      },
      {
        question: 'Is my payment information secure?',
        answer: 'Absolutely! We use industry-standard SSL encryption to protect your payment information. We never store your full credit card details on our servers. All transactions are processed through secure, PCI-compliant payment gateways.'
      },
      {
        question: 'Can I modify or cancel my order?',
        answer: 'Orders can be modified or cancelled within 1 hour of placement. After that, orders are processed and cannot be changed. If you need to make changes, please contact our customer service team immediately.'
      },
      {
        question: 'Do you offer gift wrapping?',
        answer: 'Yes! We offer beautiful gift wrapping for an additional fee. You can select this option at checkout. Gift-wrapped items come in elegant packaging perfect for special occasions.'
      }
    ]
  },
  {
    category: 'Account & Privacy',
    questions: [
      {
        question: 'How do I create an account?',
        answer: 'Click "Sign Up" in the top right corner and enter your name, email, and create a password. Having an account allows you to track orders, save favorites, and enjoy faster checkout.'
      },
      {
        question: 'I forgot my password. How do I reset it?',
        answer: 'Click "Forgot Password" on the login page and enter your email address. We\'ll send you a link to reset your password. Make sure to check your spam folder if you don\'t see the email.'
      },
      {
        question: 'How do you protect my privacy?',
        answer: 'We take your privacy seriously. We never share your personal information with third parties except as necessary to fulfill your order. Read our Privacy Policy for complete details on how we collect, use, and protect your data.'
      },
      {
        question: 'Can I save items to a wishlist?',
        answer: 'Yes! Simply click the heart icon on any product to add it to your wishlist. You can access your wishlist from your account dashboard.'
      }
    ]
  }
];

export function FAQ() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-500/20 rounded-full mb-6">
            <HelpCircle className="text-pink-300" size={40} />
          </div>
          <h1 className="text-4xl lg:text-5xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Frequently Asked Questions
          </h1>
          <p className="text-gray-400 text-lg">
            Find answers to common questions about shopping with LadyLayer
          </p>
        </motion.div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {faqData.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
            >
              <h2 className="text-2xl text-white mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {category.category}
              </h2>
              
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${categoryIndex}-${index}`}
                    className="border-white/10"
                  >
                    <AccordionTrigger className="text-left text-white hover:text-pink-300 transition-colors">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
        >
          <h3 className="text-2xl text-white mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Still Have Questions?
          </h3>
          <p className="text-gray-400 mb-6">
            Can't find what you're looking for? Our customer service team is here to help.
          </p>
          <a href="/contact">
            <button className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white px-8 py-3 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300">
              Contact Us
            </button>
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

