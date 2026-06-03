import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box, Shield, BarChart3, Warehouse, ArrowRight, CheckCircle } from 'lucide-react';

export default function Landing() {
  const { user } = useAuth();

  const features = [
    {
      icon: Box,
      title: 'Product Management',
      desc: 'Easily record and manage product details including stock levels, pricing, and supplier information.',
    },
    {
      icon: Warehouse,
      title: 'Warehouse Tracking',
      desc: 'Manage multiple warehouse locations and track stock across all storage facilities.',
    },
    {
      icon: BarChart3,
      title: 'Stock Movement',
      desc: 'Record stock-in and stock-out transactions with automatic inventory updates.',
    },
    {
      icon: Shield,
      title: 'Inventory Reports',
      desc: 'Generate comprehensive inventory reports with real-time stock value calculations.',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-cream/80 via-cream to-peach/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-graphite/10 text-rust px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Box className="w-4 h-4" />
                Stock Management System
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink leading-tight mb-6">
                Streamline Your
                <span className="text-rust"> Inventory</span>
                {' '}Management
              </h1>
              <p className="text-lg text-graphite/70 mb-8 max-w-xl leading-relaxed">
                StockHub SMS provides a digital solution for managing stock movement,
                tracking inventory levels, and generating reports across all your warehouses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {user ? (
                  <Link to="/dashboard" className="btn-primary inline-flex items-center gap-2 text-center justify-center">
                    Go to Dashboard <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <>
                    <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-center justify-center">
                      Get Started <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link to="/login" className="btn-secondary inline-flex items-center gap-2 text-center justify-center">
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-ink text-center">Why Choose StockHub?</h2>
                <div className="space-y-5">
                  {[
                    { stat: 'Real-time', label: 'Stock Updates', desc: 'Monitor inventory changes instantly as they happen' },
                    { stat: 'Accurate', label: 'Inventory Tracking', desc: 'Eliminate manual errors with automated calculations' },
                    { stat: 'Instant', label: 'Report Generation', desc: 'Generate comprehensive reports with one click' },
                  ].map((item) => (
                    <div key={item.stat} className="flex items-start gap-4 card shadow-lg border-l-4 border-l-rust">
                      <CheckCircle className="w-6 h-6 text-rust mt-0.5 shrink-0" />
                      <div>
                        <p className="text-lg font-bold text-ink">{item.stat}</p>
                        <p className="text-sm text-graphite/60">{item.label}</p>
                        <p className="text-xs text-graphite/40 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-4">Key Features</h2>
            <p className="text-graphite/60 max-w-2xl mx-auto">
              Everything you need to manage your stock efficiently in one place.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="card hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 rounded-xl bg-rust/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-rust" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink mb-2">{feature.title}</h3>
                  <p className="text-sm text-graphite/70 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ink text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why StockHub SMS?</h2>
          <p className="text-cream/60 max-w-2xl mx-auto mb-12">
            Purpose-built for stock management in Kigali, Rwanda.
          </p>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { stat: 'Real-time', label: 'Stock Updates' },
              { stat: 'Accurate', label: 'Inventory Tracking' },
              { stat: 'Instant', label: 'Report Generation' },
            ].map((item) => (
              <div key={item.stat} className="text-center">
                <CheckCircle className="w-8 h-8 text-rust mx-auto mb-3" />
                <p className="text-xl font-bold">{item.stat}</p>
                <p className="text-cream/60 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
