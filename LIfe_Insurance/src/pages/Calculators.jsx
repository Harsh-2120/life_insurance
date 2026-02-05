import React, { useState } from 'react';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { formatCurrency } from '../utils/formatters';
import { Calculator, TrendingUp, PiggyBank, Target } from 'lucide-react';

const Calculators = () => {
  const [activeTab, setActiveTab] = useState('premium');
  const [premiumValues, setPremiumValues] = useState({ age: '', sumAssured: '', term: '20' });
  const [results, setResults] = useState(null);

  const calculatePremium = () => {
    const { age, sumAssured, term } = premiumValues;
    if (!age || !sumAssured) return;
    
    // Dummy logic
    const base = sumAssured * 0.0012;
    const ageFactor = (age - 18) * 0.05;
    const termDiscount = (term / 10) * 0.1;
    const annual = base * (1 + ageFactor) * (1 - termDiscount);
    
    setResults({ type: 'premium', value: annual / 12, total: annual * term });
  };

  return (
    <div className="bg-base-200 min-h-screen pt-12 pb-24 transition-colors duration-300">
      <div className="container-custom">
        <header className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 text-base-content">Financial Planning Tools</h1>
          <p className="text-base-content/60 max-w-2xl mx-auto">Use our smart calculators to estimate premiums and plan your future financial milestones with precision.</p>
        </header>

        <div className="max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button 
              onClick={() => { setActiveTab('premium'); setResults(null); }}
              className={`btn btn-lg rounded-full shadow-lg gap-2 ${activeTab === 'premium' ? 'btn-primary' : 'bg-base-100 hover:bg-base-300'}`}
            >
              <Calculator className="w-5 h-5" />
              <span>Premium Estimator</span>
            </button>
            <button 
              onClick={() => { setActiveTab('child'); setResults(null); }}
              className={`btn btn-lg rounded-full shadow-lg gap-2 ${activeTab === 'child' ? 'btn-secondary' : 'bg-base-100 hover:bg-base-300'}`}
            >
              <Target className="w-5 h-5" />
              <span>Child Education</span>
            </button>
            <button 
              onClick={() => { setActiveTab('retirement'); setResults(null); }}
              className={`btn btn-lg rounded-full shadow-lg gap-2 ${activeTab === 'retirement' ? 'btn-accent' : 'bg-base-100 hover:bg-base-300'}`}
            >
              <PiggyBank className="w-5 h-5" />
              <span>Retirement Planner</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Input Section */}
            <Card className="p-8 bg-base-100 border-base-content/5 transition-colors">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-base-content">
                <TrendingUp className="text-primary" />
                Input Details
              </h3>
              
              <div className="space-y-6">
                <Input 
                  label="Your Current Age" 
                  placeholder="e.g. 25" 
                  value={premiumValues.age}
                  onChange={(e) => setPremiumValues({...premiumValues, age: e.target.value})}
                />
                <Input 
                  label="Required Sum Assured" 
                  placeholder="e.g. 1000000" 
                  value={premiumValues.sumAssured}
                  onChange={(e) => setPremiumValues({...premiumValues, sumAssured: e.target.value})}
                />
                
                <div className="w-full">
                  <label className="label">
                    <span className="label-text font-semibold text-base-content/80">Policy Term (Years)</span>
                  </label>
                  <select 
                    value={premiumValues.term}
                    onChange={(e) => setPremiumValues({...premiumValues, term: e.target.value})}
                    className="select select-bordered w-full focus:select-primary transition-all text-base-content"
                  >
                    <option value="10">10 Years</option>
                    <option value="15">15 Years</option>
                    <option value="20">20 Years</option>
                    <option value="25">25 Years</option>
                    <option value="30">30 Years</option>
                  </select>
                </div>

                <Button onClick={calculatePremium} className="w-full py-4 text-lg">Calculate Now</Button>
              </div>
            </Card>

            {/* Result Section */}
            <div className="h-full">
              {results ? (
                <div className="animate-fade-in h-full">
                  <Card className="bg-primary text-primary-content p-8 h-full flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 text-center">
                      <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-4">Estimated Monthly Premium</p>
                      <p className="text-5xl font-bold mb-8">{formatCurrency(results.value)}</p>
                      
                      <div className="grid grid-cols-1 gap-4 mb-8">
                         <div className="bg-white/10 p-4 rounded-xl backdrop-blur-md">
                            <p className="text-xs uppercase opacity-70 mb-1">Total Premium over {premiumValues.term} years</p>
                            <p className="text-2xl font-bold">{formatCurrency(results.total)}</p>
                         </div>
                      </div>

                      <Button variant="secondary" className="w-full text-lg">Download Report</Button>
                    </div>
                  </Card>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center p-12 bg-base-100 rounded-2xl border-2 border-dashed border-base-content/10 text-center transition-colors">
                  <div className="opacity-40">
                    <Calculator className="w-16 h-16 mx-auto mb-4" />
                    <p className="text-lg font-bold text-base-content">Ready to calculate?</p>
                    <p className="text-sm text-base-content/60">Fill in the details to see your projection.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculators;
