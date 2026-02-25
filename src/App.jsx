import React, { useState, useEffect } from 'react';
import {
  Calculator,
  TrendingUp,
  ScrollText,
  Handshake,
  Briefcase,
  ChevronLeft,
  Home,
  Percent,
  Euro,
  Info,
  RefreshCcw,
  Wallet,
  AlertCircle,
  Table as TableIcon,
  X,
  Building2,
  MapPin,
  PlusCircle,
  Settings2,
  FileText,
  ShieldCheck,
  History,
  Trash2,
  Download,
  Hammer
} from 'lucide-react';

// --- Composants UI Réutilisables ---

const Card = ({ title, icon: Icon, onClick, description }) => (
  <button
    onClick={onClick}
    className="group relative overflow-hidden bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 hover:border-amber-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-amber-500/20 text-left w-full h-full flex flex-col"
  >
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon size={80} className="text-amber-500" />
    </div>

    <div className="mb-4 p-3 bg-slate-900/50 rounded-xl w-fit group-hover:bg-amber-500/20 transition-colors">
      <Icon size={32} className="text-amber-400 group-hover:text-amber-300" />
    </div>

    <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-amber-400 transition-colors">
      {title}
    </h3>
    <p className="text-slate-400 text-sm leading-relaxed">
      {description}
    </p>
  </button>
);

const SectionHeader = ({ title, onBack }) => (
  <div className="flex items-center gap-4 mb-8">
    <button
      onClick={onBack}
      className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition-colors"
    >
      <ChevronLeft size={24} />
    </button>
    <h2 className="text-2xl font-bold text-slate-100">{title}</h2>
  </div>
);

const InputField = ({ label, value, onChange, icon: Icon, suffix, step = "1", type = "number" }) => (
  <div className="mb-4">
    <label className="block text-slate-400 text-sm font-medium mb-2">{label}</label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Icon size={18} className="text-slate-500" />
      </div>
      <input
        type={type}
        step={step}
        value={value === 0 ? '' : value}
        onChange={(e) => {
          const val = e.target.value;
          onChange(val === '' ? 0 : parseFloat(val));
        }}
        className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-lg rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent block w-full pl-10 p-3 transition-all placeholder-slate-600"
      />
      {suffix && (
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <span className="text-slate-500 font-medium">{suffix}</span>
        </div>
      )}
    </div>
  </div>
);

const ResultRow = ({ label, value, subValue, highlight = false, isPercentage = false }) => (
  <div className={`flex justify-between items-center p-4 rounded-xl mb-2 ${highlight ? 'bg-amber-500/10 border border-amber-500/30' : 'bg-slate-900/50 border border-slate-800'}`}>
    <span className="text-slate-300 font-medium">{label}</span>
    <div className="text-right">
      <div className={`font-bold text-lg ${highlight ? 'text-amber-400' : 'text-slate-100'}`}>
        {isPercentage
          ? `${value.toFixed(1)} %`
          : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value)
        }
      </div>
      {subValue && <div className="text-xs text-slate-500">{subValue}</div>}
    </div>
  </div>
);

// --- Modal Tableau d'Amortissement ---

const AmortizationModal = ({ schedule, onClose }) => (
  <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
    <div className="bg-slate-900 border border-slate-700 w-full max-w-5xl h-[85vh] rounded-2xl flex flex-col shadow-2xl">
      {/* Header Modal */}
      <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-800/50 rounded-t-2xl">
        <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <TableIcon className="text-amber-500" size={24} />
          Tableau d'amortissement
        </h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Content Table */}
      <div className="flex-1 overflow-auto p-0">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-800 text-slate-200 sticky top-0 z-10 shadow-sm font-bold">
            <tr>
              <th className="p-4 w-20">Mois</th>
              <th className="p-4 text-right">Mensualité</th>
              <th className="p-4 text-right hidden sm:table-cell">Principal</th>
              <th className="p-4 text-right hidden sm:table-cell">Intérêts</th>
              <th className="p-4 text-right hidden md:table-cell">Assurance</th>
              <th className="p-4 text-right">Restant dû</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {schedule.map((row) => (
              <tr key={row.month} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-4 font-medium text-slate-500">{row.month}</td>
                <td className="p-4 text-right font-bold text-amber-500/90">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(row.total)}
                </td>
                <td className="p-4 text-right text-emerald-400/80 hidden sm:table-cell">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(row.capital)}
                </td>
                <td className="p-4 text-right text-red-400/80 hidden sm:table-cell">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(row.interest)}
                </td>
                <td className="p-4 text-right text-slate-500 hidden md:table-cell">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(row.insurance)}
                </td>
                <td className="p-4 text-right font-medium text-slate-300">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(row.remaining)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Modal */}
      <div className="p-4 border-t border-slate-800 bg-slate-800/30 text-center text-xs text-slate-500 rounded-b-2xl">
        Tableau indicatif hors frais de dossier et de garantie.
      </div>
    </div>
  </div>
);


// --- Vues (Calculateurs) ---

const CalculCredit = ({ onBack }) => {
  // State Inputs
  const [projectAmount, setProjectAmount] = useState(250000);
  const [contribution, setContribution] = useState(30000); // Apport
  const [duration, setDuration] = useState(20);
  const [interestRate, setInterestRate] = useState(3.80);
  const [insuranceRate, setInsuranceRate] = useState(0.34);

  // State Endettement
  const [monthlyIncome, setMonthlyIncome] = useState(4500);
  const [otherCharges, setOtherCharges] = useState(0);

  // State Modal
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleData, setScheduleData] = useState([]);

  // Calcul dynamique du Montant Emprunté
  const loanAmount = Math.max(0, projectAmount - contribution);

  // Résultats calculés
  const [results, setResults] = useState({
    monthlyPaymentNoIns: 0,
    monthlyPaymentWithIns: 0,
    monthlyInsurance: 0,
    totalCostNoIns: 0,
    totalCostWithIns: 0,
    totalInsurance: 0,
    debtRatio: 0,
    maxCapacity: 0
  });

  // Mise à jour automatique du taux suggéré (Exemple)
  useEffect(() => {
    let suggestedRate = 3.50;
    if (duration <= 10) suggestedRate = 3.20;
    else if (duration <= 15) suggestedRate = 3.45;
    else if (duration <= 20) suggestedRate = 3.80;
    else if (duration > 20) suggestedRate = 4.10;
  }, [duration]);

  // Calculs financiers complets + Génération Tableau Amortissement
  useEffect(() => {
    const months = duration * 12;
    const monthlyInterestRate = interestRate / 100 / 12;

    // 1. Mensualités
    let monthlyNoIns = 0;
    if (monthlyInterestRate > 0) {
      monthlyNoIns = loanAmount * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, months)) / (Math.pow(1 + monthlyInterestRate, months) - 1);
    } else {
      monthlyNoIns = loanAmount / months;
    }

    const monthlyIns = (loanAmount * (insuranceRate / 100)) / 12;
    const monthlyWithIns = monthlyNoIns + monthlyIns;

    const totalPaidNoIns = monthlyNoIns * months;
    const totalPaidWithIns = monthlyWithIns * months;

    // 2. Taux d'endettement
    let debtRatio = 0;
    if (monthlyIncome > 0) {
      debtRatio = ((monthlyWithIns + otherCharges) / monthlyIncome) * 100;
    }

    // 3. Capacité
    const maxTotalMonthlyPaymentAllowed = (monthlyIncome * 0.35) - otherCharges;
    let maxBorrowingCapacity = 0;

    if (maxTotalMonthlyPaymentAllowed > 0) {
      const creditFactor = (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, months)) / (Math.pow(1 + monthlyInterestRate, months) - 1);
      const insuranceFactor = insuranceRate / 100 / 12;
      const creditFactorZero = 1 / months;
      const factorToUse = monthlyInterestRate > 0 ? creditFactor : creditFactorZero;

      maxBorrowingCapacity = maxTotalMonthlyPaymentAllowed / (factorToUse + insuranceFactor);
    }

    setResults({
      monthlyPaymentNoIns: monthlyNoIns,
      monthlyPaymentWithIns: monthlyWithIns,
      monthlyInsurance: monthlyIns,
      totalCostNoIns: totalPaidNoIns - loanAmount,
      totalCostWithIns: totalPaidWithIns - loanAmount,
      totalInsurance: monthlyIns * months,
      debtRatio: debtRatio,
      maxCapacity: Math.max(0, maxBorrowingCapacity)
    });

    // 4. Génération des données du tableau d'amortissement
    const newSchedule = [];
    let remainingBalance = loanAmount;

    for (let m = 1; m <= months; m++) {
      const interestPayment = remainingBalance * monthlyInterestRate;
      const capitalPayment = monthlyNoIns - interestPayment;
      remainingBalance -= capitalPayment;

      if (remainingBalance < 0) remainingBalance = 0;

      newSchedule.push({
        month: m,
        interest: interestPayment,
        capital: capitalPayment,
        insurance: monthlyIns,
        total: monthlyWithIns,
        remaining: remainingBalance
      });
    }
    setScheduleData(newSchedule);

  }, [loanAmount, duration, interestRate, insuranceRate, monthlyIncome, otherCharges]);

  // Helpers UI pour le taux d'endettement
  const getDebtRatioColor = (ratio) => {
    if (ratio <= 33) return "text-emerald-400";
    if (ratio <= 35) return "text-amber-400";
    return "text-red-400";
  };

  const getDebtRatioBg = (ratio) => {
    if (ratio <= 33) return "bg-emerald-500/10 border-emerald-500/30";
    if (ratio <= 35) return "bg-amber-500/10 border-amber-500/30";
    return "bg-red-500/10 border-red-500/30";
  };

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Calcul du Crédit & Endettement" onBack={onBack} />

      {showSchedule && (
        <AmortizationModal schedule={scheduleData} onClose={() => setShowSchedule(false)} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Colonne Gauche : Paramètres */}
        <div className="space-y-6">

          {/* Bloc Projet */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="flex items-center gap-2 mb-6 text-amber-400">
              <Calculator size={24} />
              <h3 className="font-bold text-lg">Le Financement</h3>
            </div>

            <InputField
              label="Montant du projet"
              value={projectAmount}
              onChange={setProjectAmount}
              icon={Euro}
              step="1000"
            />

            <InputField
              label="Apport Personnel"
              value={contribution}
              onChange={setContribution}
              icon={Wallet}
              step="1000"
            />

            <div className="mb-6 px-4 py-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400 text-sm">Montant emprunté :</span>
              <span className="text-slate-200 font-bold text-lg">
                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(loanAmount)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="Durée"
                value={duration}
                onChange={setDuration}
                icon={RefreshCcw}
                suffix="ans"
              />
              <InputField
                label="Taux Nominal"
                value={interestRate}
                onChange={setInterestRate}
                icon={Percent}
                step="0.05"
                suffix="%"
              />
            </div>

            <InputField
              label="Taux Assurance"
              value={insuranceRate}
              onChange={setInsuranceRate}
              icon={Handshake}
              step="0.01"
              suffix="%"
            />
          </div>

          {/* Bloc Revenus */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="flex items-center gap-2 mb-6 text-emerald-400">
              <Wallet size={24} />
              <h3 className="font-bold text-lg">Vos Revenus & Charges</h3>
            </div>

            <InputField
              label="Revenus Mensuels Nets"
              value={monthlyIncome}
              onChange={setMonthlyIncome}
              icon={Euro}
              step="100"
            />
            <InputField
              label="Autres charges (crédits...)"
              value={otherCharges}
              onChange={setOtherCharges}
              icon={Euro}
              step="50"
            />
          </div>
        </div>

        {/* Colonne Droite : Résultats */}
        <div className="space-y-6">

          {/* Carte Principale : Mensualités */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 shadow-xl">
            <h3 className="text-slate-400 font-medium mb-4 uppercase tracking-wider text-xs">Mensualités Estimées</h3>

            <div className="flex justify-between items-end mb-2">
              <span className="text-3xl font-bold text-slate-100">
                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(results.monthlyPaymentWithIns)}
              </span>
              <span className="text-sm text-slate-500 mb-2 font-medium">/ mois</span>
            </div>
            <p className="text-slate-500 text-sm mb-6">Assurance incluse ({new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(results.monthlyInsurance)})</p>

            <div className="border-t border-slate-700 pt-4 grid grid-cols-2 gap-4">
              <div>
                <span className="block text-xs text-slate-500 mb-1">Coût total crédit</span>
                <span className="text-amber-400 font-bold">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(results.totalCostWithIns)}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-xs text-slate-500 mb-1">Dont assurance</span>
                <span className="text-slate-300 font-medium">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(results.totalInsurance)}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowSchedule(true)}
            className="w-full py-4 bg-slate-800 border border-slate-700 hover:border-amber-500 hover:bg-slate-800/80 rounded-xl text-amber-500 font-bold transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <TableIcon size={20} />
            Voir le tableau d'amortissement
          </button>

          {/* Carte Analyse Endettement */}
          <div className={`p-6 rounded-2xl border transition-colors ${getDebtRatioBg(results.debtRatio)}`}>
            <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-100">
              <AlertCircle size={18} className={getDebtRatioColor(results.debtRatio)} />
              Analyse Endettement
            </h3>

            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-300">Votre taux d'endettement</span>
              <span className={`text-2xl font-bold ${getDebtRatioColor(results.debtRatio)}`}>
                {results.debtRatio.toFixed(1)} %
              </span>
            </div>

            <div className="w-full bg-slate-900/50 rounded-full h-2.5 mb-2 overflow-hidden">
              <div
                className={`h-2.5 rounded-full ${results.debtRatio > 35 ? 'bg-red-500' : (results.debtRatio > 33 ? 'bg-amber-500' : 'bg-emerald-500')}`}
                style={{ width: `${Math.min(results.debtRatio, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>0%</span>
              <span className="font-medium text-slate-400">Cible 35%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Carte Capacité d'emprunt */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-amber-500" />
              Capacité d'emprunt max
            </h3>
            <div className="space-y-1">
              <ResultRow
                label="Capacité maximale"
                value={results.maxCapacity}
                subValue={`Sur ${duration} ans à ${interestRate}%`}
                highlight={true}
              />
              <p className="text-xs text-slate-500 mt-2 italic text-center">
                Calculée pour atteindre exactement 35% d'endettement.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const CalculRentabilite = ({ onBack, onNavigate, defaultRegime = 'meuble_reel' }) => {
  // --- States ---
  const [netVendorPrice, setNetVendorPrice] = useState(140000);
  const [notaryFees, setNotaryFees] = useState(11300);
  const [renovationWorks, setRenovationWorks] = useState(20000);
  const [furnitureCosts, setFurnitureCosts] = useState(5000);
  const [accountingFees, setAccountingFees] = useState(600); // Par défaut 600€ pour LMNP
  const [isFirstYear, setIsFirstYear] = useState(true); // Pour déduction notaire LMNP

  const [activeRegime, setActiveRegime] = useState(defaultRegime);

  // Auto-calcul Notaire Haute-Garonne (Standard 4.5% + emoluments + etc)
  useEffect(() => {
    const price = netVendorPrice; // Base notaire sur net vendeur (Hypothèse: frais agence charge acquéreur)
    let emolHT = 0;
    if (price <= 6500) emolHT = price * 0.0387;
    else if (price <= 17000) emolHT = (6500 * 0.0387) + ((price - 6500) * 0.01596);
    else if (price <= 60000) emolHT = (6500 * 0.0387) + ((17000 - 6500) * 0.01596) + ((price - 17000) * 0.01064);
    else emolHT = (6500 * 0.0387) + ((17000 - 6500) * 0.01596) + ((60000 - 17000) * 0.01064) + ((price - 60000) * 0.00799);

    const taxes = price * (0.045 + 0.012 + (0.045 * 0.0237)); // Dept 4.5% + Com 1.2% + Frais Etat
    const total = (emolHT * 1.2) + taxes + Math.max(15, price * 0.001) + 1200;
    setNotaryFees(Math.round(total));
  }, [netVendorPrice]);

  const [monthlyRent, setMonthlyRent] = useState(850);
  const [monthlyCharges, setMonthlyCharges] = useState(50); // Charges locataire

  const [propertyTax, setPropertyTax] = useState(800);
  const [coOwnershipCharges, setCoOwnershipCharges] = useState(1200); // Annuelles
  const [insurancePNO, setInsurancePNO] = useState(150);
  const [managementFees, setManagementFees] = useState(600);
  const [otherExpenses, setOtherExpenses] = useState(400); // PNO, Travaux, etc.

  // Fiscalité
  const [tmi, setTmi] = useState(30); // 0, 11, 30, 41, 45
  const [nbParts, setNbParts] = useState(1);
  const [holdingYears, setHoldingYears] = useState(10);
  const [estimatedSalePrice, setEstimatedSalePrice] = useState(180000);

  // Financement
  const [useLoan, setUseLoan] = useState(true);
  const [apport, setApport] = useState(30000);
  const [loanInterestRate, setLoanInterestRate] = useState(3.5);
  const [loanDuration, setLoanDuration] = useState(20);
  const [loanInsuranceRate, setLoanInsuranceRate] = useState(0.3);

  const formatEuro = (v) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(v);

  // --- Calculs de base ---
  const isMeuble = activeRegime.startsWith('meuble');
  const currentFurniture = isMeuble ? furnitureCosts : 0;
  const currentAccounting = isMeuble ? accountingFees : 0;

  const totalInvestment = netVendorPrice + notaryFees + renovationWorks + currentFurniture;

  // Calcul Crédit
  const loanAmount = useLoan ? Math.max(0, totalInvestment - apport) : 0;
  const monthlyInterestRate = (loanInterestRate / 100) / 12;
  const numberOfPayments = loanDuration * 12;

  let monthlyCreditPayment = 0;
  if (useLoan && loanAmount > 0) {
    if (monthlyInterestRate > 0) {
      monthlyCreditPayment = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    } else {
      monthlyCreditPayment = loanAmount / numberOfPayments;
    }
  }

  const annualInsuranceCost = useLoan ? (loanAmount * (loanInsuranceRate / 100)) : 0;
  const loanMonthlyPayment = useLoan ? (monthlyCreditPayment + (annualInsuranceCost / 12)) : 0;

  // Intérêts année 1 (Estimation simplifiée)
  const annualInterestYear1 = useLoan ? (loanAmount * (loanInterestRate / 100)) : 0;

  const totalAnnualRentHC = monthlyRent * 12;
  const annualTenantRecoveries = monthlyCharges * 12;
  const totalAnnualReceiptsCC = totalAnnualRentHC + annualTenantRecoveries;

  // Calcul des charges déductibles selon le régime
  // Nu : On déduit les charges réelles incombant au propriétaire (Total Copro - Récupérables)
  const otherOwnerExpenses = propertyTax + managementFees + otherExpenses;

  const expensesNue = (coOwnershipCharges - annualTenantRecoveries) + otherOwnerExpenses;
  const expensesLMNP = coOwnershipCharges + otherOwnerExpenses + currentAccounting;

  const netRentBeforeTax = totalAnnualRentHC - expensesNue;

  // Rendements
  const grossYield = (totalAnnualRentHC / totalInvestment) * 0.100;
  const netYield = (netRentBeforeTax / totalInvestment) * 100;

  // --- NOUVEAUX PARAMÈTRES LOI JEANBRUN ---
  const [jeanbrunZone, setJeanbrunZone] = useState('A');
  const [jeanbrunTenant, setJeanbrunTenant] = useState('intermediaire');
  const [surfaceHab, setSurfaceHab] = useState(45);
  const [surfaceAnnexes, setSurfaceAnnexes] = useState(5);

  const JEANBRUN_PLAFONDS = {
    'Abis': { intermediaire: 19.51, social: 13.68, tres_social: 10.93 },
    'A': { intermediaire: 14.49, social: 10.17, tres_social: 8.12 },
    'B1': { intermediaire: 11.68, social: 8.20, tres_social: 6.55 },
    'B2': { intermediaire: 10.15, social: 7.12, tres_social: 5.69 },
    'C': { intermediaire: 10.15, social: 6.15, tres_social: 4.91 }
  };

  const JEANBRUN_AMORT_LIMITS = {
    intermediaire: 8000,
    social: 10000,
    tres_social: 12000
  };

  // Calcul Loi Jeanbrun
  const surfaceUtile = surfaceHab + Math.min(surfaceAnnexes, 16) / 2;
  let coeffMultiplicateur = 0.7 + (19 / surfaceUtile);
  coeffMultiplicateur = Math.min(1.2, Math.max(0.7, coeffMultiplicateur));

  const plafondM2Base = JEANBRUN_PLAFONDS[jeanbrunZone][jeanbrunTenant];
  const loyerPlafondM2 = plafondM2Base * coeffMultiplicateur;
  const loyerMensuelMaxJeanbrun = (loyerPlafondM2 * surfaceUtile).toFixed(2);
  const minRequiredRenov = netVendorPrice * 0.30; // 30% du prix d'achat
  const satisfiesRenov = renovationWorks >= minRequiredRenov;

  // --- Fin Paramètres Jeanbrun ---

  // --- Calculs Fiscaux ---
  const calculateTax = (regime) => {
    let taxableIncome = 0;
    let socialLevies = 0;
    const rateSocial = 17.2;

    // Calcul amortissements communs (Bâti 80% / 30 ans, Travaux 15 ans, Meubles 7 ans)
    const amortProp = (netVendorPrice * 0.8) / 30;
    const amortWorks = renovationWorks / 15;
    const amortFurn = currentFurniture / 7;
    const totalAmortLMNP = amortProp + amortWorks + amortFurn;

    switch (regime) {
      case 'nu_micro':
        taxableIncome = totalAnnualRentHC * 0.7;
        break;
      case 'nu_reel':
        taxableIncome = Math.max(0, totalAnnualRentHC - (expensesNue + annualInterestYear1 + annualInsuranceCost));
        break;
      case 'loi_jeanbrun':
        // Loi Jeanbrun : Amortissement plafonné
        const limitJeanbrun = JEANBRUN_AMORT_LIMITS[jeanbrunTenant];
        // On amortit le bâti et les travaux
        const rawAmortJeanbrun = (amortProp + amortWorks) + (isFirstYear ? notaryFees : 0);
        const effectiveAmortJeanbrun = Math.min(limitJeanbrun, rawAmortJeanbrun);

        taxableIncome = Math.max(0, totalAnnualRentHC - (expensesNue + effectiveAmortJeanbrun + annualInterestYear1 + annualInsuranceCost));
        break;
      case 'meuble_micro':
        taxableIncome = totalAnnualReceiptsCC * 0.5;
        break;
      case 'meuble_reel':
        taxableIncome = Math.max(0, totalAnnualReceiptsCC - (expensesLMNP + totalAmortLMNP + (isFirstYear ? notaryFees : 0) + annualInterestYear1 + annualInsuranceCost));
        break;
      default: break;
    }

    const incomeTax = taxableIncome * (tmi / 100);
    socialLevies = taxableIncome * (rateSocial / 100);

    return {
      incomeTax,
      socialLevies,
      tax: incomeTax + socialLevies,
      taxableIncome,
      totalAmort: regime === 'loi_jeanbrun'
        ? Math.min(JEANBRUN_AMORT_LIMITS[jeanbrunTenant], (amortProp + amortWorks + (isFirstYear ? notaryFees : 0)))
        : (regime === 'meuble_reel' ? totalAmortLMNP : 0)
    };
  };

  const currentFiscal = calculateTax(activeRegime);
  const netNetRent = netRentBeforeTax - currentFiscal.tax;
  const netNetYield = (netNetRent / totalInvestment) * 100;
  const annualCashflow = netNetRent - (loanMonthlyPayment * 12);

  // --- Plus-Value & Réintégration ---
  const simulateExit = () => {
    const amortProp = (netVendorPrice * 0.8) / 30;
    const amortWorks = renovationWorks / 15;
    const amortFurn = currentFurniture / 7;

    // Pour Jeanbrun, on n'amortit pas les meubles (puisque c'est du Nu)
    const annualAmort = activeRegime === 'loi_jeanbrun'
      ? (amortProp + amortWorks)
      : (amortProp + amortWorks + amortFurn);

    const accumulatedAmort = annualAmort * holdingYears;
    const gainSimple = estimatedSalePrice - (netVendorPrice + renovationWorks + (activeRegime.startsWith('meuble') ? furnitureCosts : 0));

    // Réintégration : si LMNP Réel (depuis 2025) ou si on veut simuler l'impact fiscal
    const gainReintegrated = gainSimple + accumulatedAmort;

    return { accumulatedAmort, gainSimple, gainReintegrated };
  };

  const exitResults = simulateExit();

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Rentabilité" onBack={onBack} />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
            <h3 className="text-amber-400 font-bold mb-6 flex items-center gap-2">
              <Calculator size={20} />
              Investissement & Charges
            </h3>
            <div className="grid grid-cols-1 gap-1">
              <InputField label="Prix d'achat" value={netVendorPrice} onChange={setNetVendorPrice} icon={Euro} step="1000" suffix="€" />
              <div className="relative group">
                <InputField label="Frais de notaire" value={notaryFees} onChange={setNotaryFees} icon={ScrollText} step="500" suffix="€" />
                <div className="mt-1 mb-2 pl-2 flex flex-col gap-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={isFirstYear}
                      onChange={(e) => setIsFirstYear(e.target.checked)}
                      className="rounded bg-slate-700 border-slate-600 text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-800"
                    />
                    <span className="text-[10px] text-slate-500 group-hover:text-slate-300 transition-colors italic">
                      Déduire les frais d'acquisition (Année 1)
                    </span>
                  </label>
                </div>
              </div>
              <InputField label="Travaux" value={renovationWorks} onChange={setRenovationWorks} icon={PlusCircle} step="1000" suffix="€" />
              <div className={isMeuble ? 'opacity-100' : 'opacity-30'}>
                <InputField label="Ameublement" value={furnitureCosts} onChange={setFurnitureCosts} icon={Home} step="500" suffix="€" disabled={!isMeuble} />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Loyer (HC)" value={monthlyRent} onChange={setMonthlyRent} icon={Wallet} step="10" />
                <InputField label="Charges / mois" value={monthlyCharges} onChange={setMonthlyCharges} icon={PlusCircle} step="5" />
              </div>
              <InputField label="Taxe Foncière / an" value={propertyTax} onChange={setPropertyTax} icon={ScrollText} step="50" />
              <InputField label="Charges Syndic (Total) / an" value={coOwnershipCharges} onChange={setCoOwnershipCharges} icon={Building2} step="50" />
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Hono. Agence / an" value={managementFees} onChange={setManagementFees} icon={Handshake} step="50" />
                <InputField label="Autres (PNO...) / an" value={otherExpenses} onChange={setOtherExpenses} icon={Settings2} step="50" />
              </div>
              <div className={`transition-all duration-300 ${isMeuble ? 'opacity-100' : 'opacity-30'}`}>
                <div className="bg-amber-500/5 p-3 rounded-xl border border-amber-500/10">
                  <InputField
                    label="Frais Comptable / an (LMNP)"
                    value={accountingFees}
                    onChange={setAccountingFees}
                    icon={Calculator}
                    step="50"
                    disabled={!isMeuble}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-emerald-400 font-bold flex items-center gap-2">
                <TrendingUp size={20} />
                Financement
              </h3>
              <button
                onClick={() => setUseLoan(!useLoan)}
                className={`flex items-center gap-3 px-4 py-2 rounded-full border transition-all ${!useLoan ? 'bg-emerald-500 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'}`}
              >
                <div className={`w-4 h-4 rounded-full border-2 border-current flex items-center justify-center`}>
                  {!useLoan && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Achat Comptant</span>
              </button>
            </div>

            <div className={`space-y-3 transition-opacity duration-300 ${!useLoan ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
              <InputField label="Apport personnel" value={apport} onChange={setApport} icon={Wallet} step="1000" />
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Taux Intérêt (%)" value={loanInterestRate} onChange={setLoanInterestRate} icon={Percent} step="0.1" />
                <InputField label="Durée (ans)" value={loanDuration} onChange={setLoanDuration} icon={History} step="1" />
              </div>
              <InputField label="Taux Assurance (%)" value={loanInsuranceRate} onChange={setLoanInsuranceRate} icon={ShieldCheck} step="0.05" />
            </div>

            {useLoan ? (
              <div className="mt-6 p-4 bg-slate-900/80 rounded-2xl border border-slate-700/50 shadow-inner">
                <div className="flex justify-between items-center text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">
                  <span>Mensualité estimée</span>
                </div>
                <div className="text-2xl font-black text-white">
                  {formatEuro(loanMonthlyPayment)}
                </div>
                <div className="text-[10px] text-slate-500 italic">Assurance incluse</div>
              </div>
            ) : (
              <div className="mt-6 p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-center">
                <div className="text-emerald-400 font-bold text-sm uppercase tracking-widest">
                  Investissement 100% Fonds Propres
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-amber-400 font-bold mb-6 flex items-center gap-2">
              <Percent size={20} />
              Fiscalité du Propriétaire
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-slate-400 text-xs font-medium mb-2">TMI (%)</label>
                <select
                  value={tmi}
                  onChange={(e) => setTmi(parseInt(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-xl p-3 focus:ring-2 focus:ring-amber-500"
                >
                  <option value="0">0%</option>
                  <option value="11">11%</option>
                  <option value="30">30%</option>
                  <option value="41">41%</option>
                  <option value="45">45%</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-medium mb-2">Nb parts</label>
                <input
                  type="number"
                  step="0.5"
                  value={nbParts}
                  onChange={(e) => setNbParts(parseFloat(e.target.value) || 1)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-xl p-3 focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-slate-400 text-xs font-medium">Réglages du Régime</label>

              {activeRegime === 'loi_jeanbrun' ? (
                <div className="bg-amber-500/5 p-4 rounded-2xl border border-amber-500/20 space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-widest mb-2">
                    <Building2 size={16} /> Configuration Loi Jeanbrun
                  </div>

                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Zone Géographique</label>
                    <div className="grid grid-cols-5 gap-1">
                      {['Abis', 'A', 'B1', 'B2', 'C'].map(z => (
                        <button
                          key={z}
                          onClick={() => setJeanbrunZone(z)}
                          className={`py-2 text-[10px] font-bold rounded-lg border transition-all ${jeanbrunZone === z ? 'bg-amber-500 border-amber-500 text-slate-900' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
                        >
                          {z}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-[10px] mb-1">Type de Locataire / Convention</label>
                    <div className="grid grid-cols-1 gap-1">
                      {[
                        { id: 'intermediaire', label: 'Intermédiaire', limit: '8k€' },
                        { id: 'social', label: 'Social', limit: '10k€' },
                        { id: 'tres_social', label: 'Très Social', limit: '12k€' }
                      ].map(t => (
                        <button
                          key={t.id}
                          onClick={() => setJeanbrunTenant(t.id)}
                          className={`p-2 text-[10px] flex justify-between items-center font-bold rounded-lg border transition-all ${jeanbrunTenant === t.id ? 'bg-amber-500 border-amber-500 text-slate-900' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
                        >
                          <span>{t.label}</span>
                          <span className="opacity-60">Amort. max {t.limit}/an</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-400 text-[10px] mb-1">Surf. Hab.</label>
                      <input type="number" value={surfaceHab} onChange={e => setSurfaceHab(parseFloat(e.target.value) || 0)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white" />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px] mb-1">Annexes</label>
                      <input type="number" value={surfaceAnnexes} onChange={e => setSurfaceAnnexes(parseFloat(e.target.value) || 0)} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-white" />
                    </div>
                  </div>

                  <div className={`p-3 rounded-xl border text-[10px] ${satisfiesRenov ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                    <div className="flex justify-between font-bold mb-1">
                      <span>Condition Travaux (30%) :</span>
                      <span>Min. {formatEuro(minRequiredRenov)}</span>
                    </div>
                    {satisfiesRenov ? '✓ Montant des travaux conforme.' : '! Travaux insuffisants pour le dispositif.'}
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                      <span>Loyer plafond ({jeanbrunZone}) :</span>
                      <span className="text-amber-500 font-bold">{loyerMensuelMaxJeanbrun} € / mois</span>
                    </div>
                    {parseFloat(monthlyRent) > parseFloat(loyerMensuelMaxJeanbrun) && (
                      <p className="text-[9px] text-red-400 italic">! Votre loyer dépasse le plafond autorisé.</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {[
                    { id: 'nu_micro', label: 'Nu - Micro Foncier', sub: 'Abattement 30%' },
                    { id: 'nu_reel', label: 'Nu - Réel', sub: 'Déduction frais réels' },
                    { id: 'meuble_micro', label: 'Meublé - Micro BIC', sub: 'Abattement 50%' },
                    { id: 'meuble_reel', label: 'Meublé - Réel (LMNP)', sub: 'Amortissements (avec réintégration PV)' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setActiveRegime(r.id)}
                      className={`w-full p-4 rounded-xl border text-left transition-all ${activeRegime === r.id ? 'bg-amber-500/20 border-amber-500 ring-1 ring-amber-500' : 'bg-slate-900/50 border-slate-700 hover:border-slate-600'}`}
                    >
                      <div className="font-bold text-slate-100">{r.label}</div>
                      <div className="text-xs text-slate-500">{r.sub}</div>
                    </button>
                  ))}
                  <button
                    onClick={() => setActiveRegime('loi_jeanbrun')}
                    className="w-full p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 transition-all flex items-center justify-between group"
                  >
                    <div className="text-left">
                      <div className="font-bold text-amber-500">Activer Loi Jeanbrun</div>
                      <div className="text-[10px] text-slate-500">Amortissement & Fiscalité 2026</div>
                    </div>
                    <ChevronLeft size={16} className="rotate-180 text-amber-500 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">


          <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Wallet size={80} />
            </div>
            <h3 className="text-slate-400 font-bold text-xs uppercase mb-6 tracking-widest">Cashflow Mensuel Net</h3>
            <div className={`text-3xl font-black mb-2 ${annualCashflow >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {formatEuro(annualCashflow / 12)}
            </div>
            <p className="text-sm text-slate-500">
              {annualCashflow >= 0 ? 'Autofinancement mensuel positif !' : 'Effort d\'épargne mensuel.'}
            </p>

            <div className="mt-8">
              <div className={`p-4 rounded-xl text-center border ${annualCashflow >= 0 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                <div className="text-xs uppercase tracking-widest font-bold mb-1">Bilan Mensuel</div>
                <div className="font-medium text-sm">
                  {annualCashflow >= 0 ? 'Excédent de trésorerie' : 'Effort de trésorerie'}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700 border-dashed">
            <h3 className="text-slate-100 font-bold mb-4 flex items-center gap-2 text-sm">
              <History size={16} className="text-amber-500" />
              Réintégration & Plus-Value
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <InputField label="Années détention" value={holdingYears} onChange={setHoldingYears} icon={History} step="1" />
              <InputField label="Prix revente est." value={estimatedSalePrice} onChange={setEstimatedSalePrice} icon={Euro} step="5000" />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Amortissements cumulés :</span>
                <span className="text-amber-400 font-bold">{formatEuro(exitResults.accumulatedAmort)}</span>
              </div>
              <div className="p-3 bg-slate-800 rounded-lg">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-slate-400">Plus-Value Imposable :</span>
                  <span className={`text-sm font-bold ${activeRegime === 'loi_jeanbrun' || activeRegime.startsWith('nu') ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatEuro(activeRegime === 'loi_jeanbrun' || activeRegime.startsWith('nu') ? exitResults.gainSimple : exitResults.gainReintegrated)}
                  </span>
                </div>
                <p className="text-[9px] text-slate-500 leading-tight">
                  {activeRegime === 'loi_jeanbrun'
                    ? "Avantage Jeanbrun : Les amortissements ne sont PAS réintégrés dans la plus-value."
                    : activeRegime === 'meuble_reel'
                      ? "Réforme 2025 : Sous le régime LMNP Réel, les amortissements sont désormais réintégrés."
                      : "Simulation de la plus-value brute (hors abattements pour durée de détention)."}
                </p>
              </div>

              <button
                onClick={() => onNavigate('plusvalue', {
                  prixAchat: netVendorPrice,
                  prixVente: estimatedSalePrice,
                  holdingYears: holdingYears,
                  travauxReels: renovationWorks,
                  fraisAcqReels: notaryFees
                })}
                className="w-full mt-2 py-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border border-amber-500/30 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 group"
              >
                Ouvrir le Simulateur Plus-Value Complet
                <ChevronLeft size={14} className="rotate-180 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div >


  );
};

const CalculNotaire = ({ onBack }) => {
  const [price, setPrice] = useState(250000);
  const [type, setType] = useState('ancien'); // 'ancien' | 'neuf'
  const [department, setDepartment] = useState('standard'); // 'standard' (4.5%) | 'special' (3.8%)

  // Calculs Notaire (Frais d'acquisition)
  const calculateFees = () => {
    // 1. Emoluments du notaire (Barème TTC - Hors formalités)
    // T1: 0 - 6500 : 3.870%
    // T2: 6500 - 17000 : 1.596%
    // T3: 17000 - 60000 : 1.064%
    // T4: > 60000 : 0.799%
    let emolumentsHT = 0;
    if (price <= 6500) {
      emolumentsHT = price * 0.03870;
    } else if (price <= 17000) {
      emolumentsHT = (6500 * 0.03870) + ((price - 6500) * 0.01596);
    } else if (price <= 60000) {
      emolumentsHT = (6500 * 0.03870) + ((17000 - 6500) * 0.01596) + ((price - 17000) * 0.01064);
    } else {
      emolumentsHT = (6500 * 0.03870) + ((17000 - 6500) * 0.01596) + ((60000 - 17000) * 0.01064) + ((price - 60000) * 0.00799);
    }
    const emolumentsTTC = emolumentsHT * 1.20;

    // 2. Droits et Taxes (Trésor Public)
    let taxes = 0;
    if (type === 'ancien') {
      const deptRate = department === 'special' ? 3.80 : 4.50;
      const communalRate = 1.20;
      const stateFeeRate = 2.37; // 2.37% sur la part départementale

      const taxeDept = price * (deptRate / 100);
      const taxeCom = price * (communalRate / 100);
      const fraisEtat = taxeDept * (stateFeeRate / 100);

      taxes = taxeDept + taxeCom + fraisEtat;
    } else {
      // Neuf : Taxe de publicité foncière (0.715%)
      taxes = price * 0.00715;
    }

    // 3. Contribution de sécurité immobilière (0.10% du prix)
    const securityContrib = Math.max(15, price * 0.001);

    // 4. Formalités et débours (Estimation forfaitaire standard ANIL/Moyenne)
    // Environ 800€ HT à 1300€ TTC selon complexité. On fixe une moyenne réaliste.
    const formalities = 1200;

    const total = emolumentsTTC + taxes + securityContrib + formalities;

    return {
      emoluments: emolumentsTTC,
      taxes: taxes,
      security: securityContrib,
      formalities: formalities,
      total: total
    };
  };

  const fees = calculateFees();

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Frais d'Acquisition (Notaire)" onBack={onBack} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Colonne Gauche : Paramètres */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit">
          <div className="flex items-center gap-2 mb-6 text-amber-400">
            <ScrollText size={24} />
            <h3 className="font-bold text-lg">Votre Acquisition</h3>
          </div>

          {/* Select Type */}
          <div className="mb-6">
            <label className="block text-slate-400 text-sm font-medium mb-3">Type de bien</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setType('ancien')}
                className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${type === 'ancien' ? 'bg-amber-500 text-slate-900 border-amber-500 font-bold' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'}`}
              >
                <Home size={24} />
                <span>Ancien</span>
              </button>
              <button
                onClick={() => setType('neuf')}
                className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${type === 'neuf' ? 'bg-amber-500 text-slate-900 border-amber-500 font-bold' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'}`}
              >
                <Building2 size={24} />
                <span>Neuf</span>
              </button>
            </div>
          </div>

          <InputField
            label="Montant de l'acquisition"
            value={price}
            onChange={setPrice}
            icon={Euro}
            step="1000"
          />

          {type === 'ancien' && (
            <div className="mb-4">
              <label className="block text-slate-400 text-sm font-medium mb-2">Département</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin size={18} className="text-slate-500" />
                </div>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 text-lg rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent block w-full pl-10 p-3 appearance-none cursor-pointer"
                >
                  <option value="standard">Majorité des départements (4.50%)</option>
                  <option value="special">Indre, Isère, Morbihan, Mayotte (3.80%)</option>
                </select>
              </div>
            </div>
          )}

          <div className="mt-6 p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-sm text-slate-500 flex items-start gap-2">
            <Info size={16} className="mt-0.5 shrink-0 text-amber-500" />
            <p>
              Les résultats sont une estimation précise basée sur les barèmes en vigueur. Les frais réels peuvent varier légèrement selon les débours exacts.
            </p>
          </div>
        </div>

        {/* Colonne Droite : Résultats */}
        <div className="space-y-6">

          {/* Carte Principale : Total */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
            <h3 className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-xs">Total des frais estimés</h3>
            <span className="text-4xl font-bold text-amber-400 block mb-2">
              {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(fees.total)}
            </span>
            <span className="inline-block px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 border border-slate-700">
              Soit {((fees.total / price) * 100).toFixed(2)}% du prix
            </span>
          </div>

          {/* Détails Breakdown */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <ScrollText size={18} className="text-amber-500" />
              Répartition des frais
            </h3>

            <div className="space-y-3">
              <ResultRow
                label="Droits et taxes (Trésor Public)"
                value={fees.taxes}
                subValue={type === 'ancien' ? "Droits d'enregistrement + Taxe communale" : "Taxe publicité foncière"}
              />
              <ResultRow
                label="Émoluments du notaire"
                value={fees.emoluments}
                subValue="Rémunération réglementée (TTC)"
              />
              <ResultRow
                label="Débours et formalités *"
                value={fees.formalities}
                subValue="Frais de dossier estimés"
              />
              <ResultRow
                label="Contribution de sécurité immobilière"
                value={fees.security}
                subValue="0.10% du prix"
              />
            </div>
            {/* Note de bas de page */}
            <p className="text-xs text-slate-500 mt-4 italic">
              * Montant variable, évalué de façon approximative.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculJeanbrun = ({ onBack }) => {
  const [prixAchat, setPrixAchat] = useState(200000);
  const [surface, setSurface] = useState(45);
  const [typeConvention, setTypeConvention] = useState('intermediaire'); // intermediaire, social, tres_social

  const formatEuro = (v) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(v);

  // Toulouse est en Zone B1 (selon barème utilisateur)
  const PLAFONDS_LOYER = {
    intermediaire: 11.31,
    social: 9.31,
    tres_social: 7.32
  };

  const LIMITES_AMORTISSEMENT = {
    intermediaire: 8000,
    social: 10000,
    tres_social: 12000
  };

  const TAUX_AMORTISSEMENT = {
    intermediaire: 0.03,
    social: 0.035,
    tres_social: 0.04
  };

  // Calcul exact : Les travaux doivent représenter 30% du coût TOTAL (Achat + Travaux)
  // Formule : Travaux = (0.30 / 0.70) * PrixAchat
  const montantTravauxRequis = Math.round((0.30 / 0.70) * prixAchat);
  const totalOperation = prixAchat + montantTravauxRequis;

  // Base amortissable : 80% du total (hors terrain)
  const baseAmortissable = totalOperation * 0.80;
  const amortissementAnnuelTheorique = baseAmortissable * TAUX_AMORTISSEMENT[typeConvention];
  const amortissementReel = Math.min(amortissementAnnuelTheorique, LIMITES_AMORTISSEMENT[typeConvention]);

  // Plafonds Ressources Zone A (Estimations 2026)
  const RESSOURCES_ZONE_A = {
    intermediaire: { solo: 44344, couple: 66276, plus1: 79666, plus2: 94585, plus3: 111860, plus4: 125901 },
    social: { solo: 28876, couple: 38557, plus1: 46365, plus2: 55956, plus3: 65814, plus4: 74164 },
    tres_social: { solo: 15309, couple: 22306, plus1: 26824, plus2: 32375, plus3: 38081, plus4: 42907 }
  };

  // Calcul Loyer Plafond (Zone B1 Toulouse)
  const coeff = Math.min(1.2, 0.7 + (19 / surface));
  const loyerPlafondAjusteM2 = PLAFONDS_LOYER[typeConvention] * coeff;
  const loyerMensuelTotal = loyerPlafondAjusteM2 * surface;

  const res = RESSOURCES_ZONE_A[typeConvention];

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Loi Jeanbrun - Toulouse (Zone A)" onBack={onBack} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Saisie Projet */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
            <h3 className="text-amber-400 font-bold mb-6 flex items-center gap-2">
              <Calculator size={20} />
              Paramètres du Projet
            </h3>

            <InputField
              label="Prix d'achat Net Vendeur"
              value={prixAchat}
              onChange={setPrixAchat}
              icon={Euro}
              step="5000"
              suffix="€"
            />

            <div className="p-4 mb-6 bg-slate-900/80 rounded-xl border border-amber-500/30 flex justify-between items-center group">
              <div>
                <span className="text-slate-400 text-xs uppercase font-black tracking-widest block">Travaux Énergétiques Obligatoires (30%)</span>
                <span className="text-2xl font-black text-amber-500">{formatEuro(montantTravauxRequis)}</span>
              </div>
              <PlusCircle className="text-amber-500 opacity-20 group-hover:opacity-100 transition-opacity" size={32} />
            </div>

            <InputField
              label="Surface Habitable"
              value={surface}
              onChange={setSurface}
              icon={Home}
              step="1"
              suffix="m²"
            />

            <div className="mt-8 border-t border-slate-700 pt-6">
              <label className="block text-slate-400 text-xs font-medium mb-3">Type de Convention</label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'intermediaire', label: 'Intermédiaire', sub: 'Plafond loyer haut' },
                  { id: 'social', label: 'Social', sub: 'Ressources locataires réduites' },
                  { id: 'tres_social', label: 'Très Social', sub: 'Plafond loyer bas / Avantage max' }
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTypeConvention(t.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${typeConvention === t.id ? 'bg-amber-500/20 border-amber-500 ring-1 ring-amber-500' : 'bg-slate-900 border-slate-700 hover:border-slate-600'}`}
                  >
                    <div className="font-bold text-slate-100">{t.label}</div>
                    <div className="text-xs text-slate-500">{t.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Plafonds Ressources Locataires */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2 text-sm uppercase tracking-widest">
              <Briefcase size={16} className="text-amber-500" />
              Ressources Max Locataires
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-xs border-b border-slate-700 pb-2">
                <span className="text-slate-500">Personne seule</span>
                <span className="text-slate-200 font-bold">{formatEuro(res.solo)}</span>
              </div>
              <div className="flex justify-between text-xs border-b border-slate-700 pb-2">
                <span className="text-slate-500">Couple</span>
                <span className="text-slate-200 font-bold">{formatEuro(res.couple)}</span>
              </div>
              <div className="flex justify-between text-xs border-b border-slate-700 pb-2">
                <span className="text-slate-500">1 Personne à charge</span>
                <span className="text-slate-200 font-bold">{formatEuro(res.plus1)}</span>
              </div>
              <div className="flex justify-between text-xs border-b border-slate-700 pb-2">
                <span className="text-slate-500">2 Personnes à charge</span>
                <span className="text-slate-200 font-bold">{formatEuro(res.plus2)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">3 Personnes à charge</span>
                <span className="text-slate-200 font-bold">{formatEuro(res.plus3)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Loyer Max */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
            <h3 className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-xs">Loyer Plafond Mensuel</h3>
            <span className="text-5xl font-bold text-emerald-400 block mb-2">
              {formatEuro(loyerMensuelTotal)}
            </span>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 border border-slate-700">
              {loyerPlafondAjusteM2.toFixed(2)} € / m² (coeff {coeff.toFixed(2)})
            </div>
          </div>

          {/* Amortissement */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <TrendingUp size={80} />
            </div>
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <Percent size={18} className="text-amber-500" />
              Calcul de l'Amortissement
            </h3>

            <div className="space-y-4">
              <ResultRow
                label={`Amortissement annuel (${(TAUX_AMORTISSEMENT[typeConvention] * 100).toFixed(1)}%)`}
                value={amortissementReel}
                highlight={true}
                subValue={`Sur une base de ${formatEuro(baseAmortissable)}`}
              />
              <div className="flex justify-between text-[10px] px-2">
                <span className="text-slate-500">Plafond annuel autorisé :</span>
                <span className="text-slate-300 font-bold">{formatEuro(LIMITES_AMORTISSEMENT[typeConvention])}</span>
              </div>

              <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700 text-xs text-slate-500 leading-relaxed">
                <p className="mb-2">L'amortissement est calculé sur 80% de l'investissement total (Prix + Travaux), la part terrain (20%) n'étant pas amortissable.</p>
                <p className="font-bold text-amber-500/80 italic">Économie d'impôt réelle : Ce montant vient directement s'imputer sur votre loyer imposable.</p>
              </div>
            </div>
          </div>

          {/* Récapitulatif technique */}
          <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
            <h4 className="text-slate-300 font-bold text-xs uppercase tracking-widest mb-4">Note Technique (Zone A)</h4>
            <div className="space-y-2 text-[10px] text-slate-500">
              <p>• Le bien doit être loué nu comme résidence principale.</p>
              <p>• Engagement de location de 9 ans minimum.</p>
              <p>• Les travaux doivent permettre d'atteindre un DPE A ou B.</p>
              <p>• Le montant imposable est réduit par l'amortissement sans impact sur la plus-value de sortie.</p>
              <p className="mt-4 pt-4 border-t border-slate-800 text-amber-500/80 italic font-medium">
                • Bonus Déficit Foncier : Le plafond est doublé à 21 400 € par an pendant deux ans pour compenser le coût des travaux énergétiques.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculHonorairesVente = ({ onBack }) => {
  const [prixVente, setPrixVente] = useState(200000);
  const [netVendeur, setNetVendeur] = useState(186500);
  const [commForcee, setCommForcee] = useState('');
  const [tauxPerso, setTauxPerso] = useState(0.40);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCode, setAdminCode] = useState('');

  const formatEuro = (val) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(val);

  const calculerCommissionDepuisAffiche = (p) => {
    const val = parseFloat(p);
    if (isNaN(val) || val <= 0) return 0;
    if (val < 20000) return 2000;
    if (val < 40000) return 3000;
    if (val <= 60000) return val * 0.10;
    if (val <= 70000) return 6500;
    if (val <= 80000) return 7000;
    if (val <= 90000) return 8000;
    if (val <= 100000) return 8500;
    return 8500 + (val - 100000) * 0.05;
  };

  const calculerAfficheDepuisNet = (n) => {
    const val = parseFloat(n);
    if (isNaN(val) || val <= 0) return 0;
    if (val + 2000 < 20000) return val + 2000;
    if (val + 3000 < 40000) return val + 3000;
    let projetAffiche = val / 0.9;
    if (projetAffiche <= 60000) return projetAffiche;
    if (val + 6500 <= 70000) return val + 6500;
    if (val + 7000 <= 80000) return val + 7000;
    if (val + 8000 <= 90000) return val + 8000;
    if (val + 8500 <= 100000) return val + 8500;
    return (val + 3500) / 0.95;
  };

  const handlePrixVenteChange = (val) => {
    setPrixVente(val);
    if (val === '' || val === 0) {
      setNetVendeur('');
      setCommForcee('');
      return;
    }
    const com = calculerCommissionDepuisAffiche(val);
    setNetVendeur(Math.round(val - com));
    setCommForcee('');
  };

  const handleNetVendeurChange = (val) => {
    setNetVendeur(val);
    if (val === '' || val === 0) {
      setPrixVente('');
      setCommForcee('');
      return;
    }
    const affiche = calculerAfficheDepuisNet(val);
    setPrixVente(Math.round(affiche));
    setCommForcee('');
  };

  const currentCommTTC = commForcee !== '' ? parseFloat(commForcee) : calculerCommissionDepuisAffiche(prixVente);
  const ht = currentCommTTC / 1.20;
  const baseCalcul = ht * 0.94;
  const remuneration = baseCalcul * tauxPerso;
  const agence = baseCalcul * (1 - tauxPerso);

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Honoraires Vente" onBack={onBack} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="flex items-center gap-2 mb-6 text-amber-400">
              <PlusCircle size={24} />
              <h3 className="font-bold text-lg">Saisie de la Vente</h3>
            </div>
            <InputField
              label="Prix de vente affiché"
              value={prixVente}
              onChange={handlePrixVenteChange}
              icon={Euro}
              step="1000"
            />
            <InputField
              label="Net Vendeur"
              value={netVendeur}
              onChange={handleNetVendeurChange}
              icon={Wallet}
              step="1000"
            />
            <InputField
              label="Commission TTC (Forcer le barème)"
              value={commForcee !== '' ? commForcee : (prixVente ? currentCommTTC.toFixed(0) : '')}
              onChange={(val) => {
                setCommForcee(val);
                if (prixVente) {
                  setNetVendeur(Math.round(parseFloat(prixVente) - (parseFloat(val) || 0)));
                }
              }}
              icon={FileText}
              step="100"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
            <h3 className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-xs">Total Honoraires TTC</h3>
            <span className="text-4xl font-bold text-amber-400 block mb-2">
              {formatEuro(currentCommTTC)}
            </span>
            <span className="inline-block px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 border border-slate-700">
              Soit {prixVente > 0 ? ((currentCommTTC / prixVente) * 100).toFixed(2) : 0}% du prix
            </span>
          </div>

          {isAdmin && (
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 animate-fade-in">
              <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
                <TrendingUp size={18} className="text-amber-500" />
                Détails de la Commission
              </h3>
              <div className="space-y-3">
                <ResultRow label="Honoraires HT" value={ht} />
                <ResultRow label="Base de calcul (-6% siège)" value={baseCalcul} />
              </div>
              <p className="text-xs text-slate-500 mt-4 italic">
                Base de calcul : Honoraires HT moins 6% de frais de siège.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CalculPlusValue = ({ onBack, initialData }) => {
  const [prixAchat, setPrixAchat] = useState(initialData?.prixAchat || 200000);
  const [prixVente, setPrixVente] = useState(initialData?.prixVente || 300000);
  const [fraisVente, setFraisVente] = useState(0);

  // Dates
  const [dateVente, setDateVente] = useState(new Date().toISOString().split('T')[0]);
  const [dateAchat, setDateAchat] = useState(() => {
    if (initialData?.holdingYears) {
      const d = new Date();
      d.setFullYear(d.getFullYear() - initialData.holdingYears);
      return d.toISOString().split('T')[0];
    }
    return '2010-01-01';
  });

  // Frais d'acquisition
  const [fraisAcqForfait, setFraisAcqForfait] = useState(initialData ? false : true);
  const [fraisAcqReels, setFraisAcqReels] = useState(initialData?.fraisAcqReels || 0);

  const [travauxForfait, setTravauxForfait] = useState(initialData ? false : true);
  const [travauxReels, setTravauxReels] = useState(initialData?.travauxReels || 0);
  const [holdingYears, setHoldingYears] = useState(initialData?.holdingYears || 0);

  // Recalculer la durée de détention quand les dates changent
  useEffect(() => {
    if (dateAchat && dateVente) {
      const start = new Date(dateAchat);
      const end = new Date(dateVente);
      let years = end.getFullYear() - start.getFullYear();
      const m = end.getMonth() - start.getMonth();
      if (m < 0 || (m === 0 && end.getDate() < start.getDate())) {
        years--;
      }
      setHoldingYears(Math.max(0, years));
    }
  }, [dateAchat, dateVente]);

  const formatEuro = (v) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(v);

  const calculatePV = (years) => {
    // 1. Base Imposable (Fiscal)
    // On inclut les frais et travaux pour réduire la base imposable
    const fraisAcq = fraisAcqForfait ? prixAchat * 0.075 : parseFloat(fraisAcqReels || 0);
    const travaux = travauxForfait ? (years >= 5 ? prixAchat * 0.15 : 0) : travauxReels;
    const prixAchatCorrige = prixAchat + fraisAcq + travaux;

    // Prix de vente net de frais de revente
    const prixVenteNet = prixVente - parseFloat(fraisVente || 0);
    const pvImposable = Math.max(0, prixVenteNet - prixAchatCorrige);

    // 2. Abattements (Sur la base imposable)
    // Impôt sur le Revenu (19%)
    let rateIR = 0;
    if (years > 5 && years <= 21) rateIR = (years - 5) * 0.06;
    else if (years === 22) rateIR = 0.96 + 0.04;
    else if (years > 22) rateIR = 1;

    // Prélèvements Sociaux (17.2%)
    let ratePS = 0;
    if (years > 5 && years <= 21) ratePS = (years - 5) * 0.0165;
    else if (years === 22) ratePS = (16 * 0.0165) + 0.016;
    else if (years > 22) ratePS = (16 * 0.0165) + 0.016 + (years - 22) * 0.09;

    const abattIR = Math.min(1, rateIR);
    const abattPS = Math.min(1, ratePS);

    const baseTaxableIR = pvImposable * (1 - abattIR);
    const baseTaxablePS = pvImposable * (1 - abattPS);

    const impotIR = baseTaxableIR * 0.19;
    const impotPS = baseTaxablePS * 0.172;

    // Surtaxe (TPVIE) si baseTaxableIR > 50 000 €
    let surtaxe = 0;
    if (baseTaxableIR > 50000) {
      if (baseTaxableIR <= 60000) surtaxe = (baseTaxableIR * 0.02) - (60000 - baseTaxableIR) * 0.05;
      else if (baseTaxableIR <= 100000) surtaxe = baseTaxableIR * 0.02;
      else if (baseTaxableIR <= 110000) surtaxe = (baseTaxableIR * 0.03) - (110000 - baseTaxableIR) * 0.10;
      else if (baseTaxableIR <= 150000) surtaxe = baseTaxableIR * 0.03;
      else if (baseTaxableIR <= 160000) surtaxe = (baseTaxableIR * 0.04) - (160000 - baseTaxableIR) * 0.15;
      else if (baseTaxableIR <= 200000) surtaxe = baseTaxableIR * 0.04;
      else if (baseTaxableIR <= 210000) surtaxe = (baseTaxableIR * 0.05) - (210000 - baseTaxableIR) * 0.20;
      else if (baseTaxableIR <= 250000) surtaxe = baseTaxableIR * 0.05;
      else if (baseTaxableIR <= 260000) surtaxe = (baseTaxableIR * 0.06) - (260000 - baseTaxableIR) * 0.25;
      else surtaxe = baseTaxableIR * 0.06;
    }
    surtaxe = Math.max(0, surtaxe);

    const totalImpot = impotIR + impotPS + surtaxe;

    // 3. Plus-Value Affichée (Cash)
    // PV Brute (Affichée) = PrixVente - PrixAchat
    const pvBruteDisplay = prixVente - prixAchat;

    return {
      pvBrute: pvBruteDisplay,
      pvImposable,
      impotIR,
      impotPS,
      surtaxe,
      totalImpot,
      pvNette: pvBruteDisplay - totalImpot
    };
  };

  const results = calculatePV(holdingYears);

  // Tableau de projection : Chaque année de 1 à 30
  const projection = [];
  for (let i = 1; i <= 30; i++) {
    projection.push({ year: i, ...calculatePV(i) });
  }

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Simulateur de Plus-Value Immobilère" onBack={onBack} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-amber-400 font-bold mb-6 flex items-center gap-2">
              <Calculator size={20} />
              Données de l'Opération
            </h3>
            <InputField label="Prix d'achat" value={prixAchat} onChange={setPrixAchat} icon={Euro} step="5000" />
            <InputField label="Prix de revente" value={prixVente} onChange={setPrixVente} icon={TrendingUp} step="5000" />
            <InputField label="Frais de revente (agences...)" value={fraisVente} onChange={setFraisVente} icon={Handshake} step="500" />

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">Date d'acquisition</label>
                <input
                  type="date"
                  value={dateAchat}
                  onChange={(e) => setDateAchat(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">Date de vente</label>
                <input
                  type="date"
                  value={dateVente}
                  onChange={(e) => setDateVente(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                />
              </div>
            </div>

            <InputField label="Années de détention (Calculé)" value={holdingYears} onChange={() => { }} icon={History} step="1" readOnly={true} />

            <div className="mt-6 space-y-4 border-t border-slate-700 pt-6">
              <h4 className="text-slate-300 font-bold text-sm">Frais & Travaux</h4>

              {/* Frais Acquisition */}
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={fraisAcqForfait}
                    onChange={(e) => setFraisAcqForfait(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-slate-300 group-hover:text-white transition-colors">Frais de notaire (Forfait 7.5%)</span>
                </label>

                {!fraisAcqForfait && (
                  <InputField label="Frais de notaire réels" value={fraisAcqReels} onChange={setFraisAcqReels} icon={Euro} />
                )}
              </div>

              {/* Travaux */}
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={travauxForfait}
                    onChange={(e) => setTravauxForfait(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-slate-300 group-hover:text-white transition-colors">Forfait travaux 15% (si {'>'} 5 ans)</span>
                </label>

                {!travauxForfait && (
                  <InputField label="Travaux réels (justifiés)" value={travauxReels} onChange={setTravauxReels} icon={PlusCircle} />
                )}
              </div>
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <TableIcon size={20} className="text-amber-500" />
              Évolution selon la durée
            </h3>
            <div className="overflow-x-auto max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
              <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-slate-900/50 text-slate-300 sticky top-0 z-10">
                  <tr>
                    <th className="p-3">Années</th>
                    <th className="p-3 text-right">PV Brute</th>
                    <th className="p-3 text-right">Taxes</th>
                    <th className="p-3 text-right">PV Nette</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {projection.map((row) => (
                    <tr key={row.year} className={row.year === holdingYears ? 'bg-amber-500/10 text-slate-100 font-bold' : ''}>
                      <td className="p-3">{row.year} ans</td>
                      <td className="p-3 text-right">{formatEuro(row.pvBrute)}</td>
                      <td className="p-3 text-right text-red-400">-{formatEuro(row.totalImpot)}</td>
                      <td className="p-3 text-right text-emerald-400">{formatEuro(row.pvNette)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
            <h3 className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-xs">Plus-Value Nette d'Impôts</h3>
            <span className="text-5xl font-bold text-emerald-400 block mb-2">
              {formatEuro(results.pvNette)}
            </span>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 border border-slate-700">
              <AlertCircle size={14} className="text-amber-500" />
              Impôt total : {formatEuro(results.totalImpot)}
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <Percent size={20} className="text-amber-500" />
              Détails des taxes
            </h3>
            <div className="space-y-3">
              <ResultRow label="Plus-value brute" value={results.pvBrute} />
              <ResultRow label="Impôt sur le revenu (19%)" value={results.impotIR} subValue={`Après abattement durée`} />
              <ResultRow label="Prélèvements sociaux (17.2%)" value={results.impotPS} subValue={`Après abattement durée`} />
              {results.surtaxe > 0 && (
                <ResultRow label="Surtaxe (PV > 50k€)" value={results.surtaxe} subValue="Taxe supplémentaire TPVIE" />
              )}
            </div>
            <div className="mt-6 p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-[10px] text-slate-500 leading-relaxed italic">
              <p>Exonération totale d'impôt sur le revenu après 22 ans.</p>
              <p>Exonération totale de prélèvements sociaux après 30 ans.</p>
              <p>Note : Cette simulation concerne les résidences secondaires et investissements locatifs.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculHonorairesGestion = ({ onBack }) => {
  const [loyerCC, setLoyerCC] = useState(850);
  const [tauxGestion, setTauxGestion] = useState(7.2);

  const TAUX_GLI = 2.10;
  const TAUX_LOCATION = 7.0;

  const loyer = parseFloat(loyerCC) || 0;
  const gestionMensuelle = loyer * (tauxGestion / 100);
  const gliMensuelle = loyer * (TAUX_GLI / 100);
  const totalFraisMensuels = gestionMensuelle + gliMensuelle;
  const netProprietaireMensuel = loyer - totalFraisMensuels;
  const loyerAnnuel = loyer * 12;
  const honorairesLocation = loyerAnnuel * (TAUX_LOCATION / 100);

  const formatEuro = (montant) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(montant);

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Honoraires Gestion" onBack={onBack} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="flex items-center gap-2 mb-6 text-amber-400">
              <Building2 size={24} />
              <h3 className="font-bold text-lg">Paramètres de Gestion</h3>
            </div>
            <InputField
              label="Loyer Charges Comprises"
              value={loyerCC}
              onChange={setLoyerCC}
              icon={Euro}
              step="10"
            />
            <label className="block text-slate-400 text-sm font-medium mb-3">Honoraires de Gestion (TTC)</label>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[7.2, 8.4, 9.6].map((t) => (
                <button
                  key={t}
                  onClick={() => setTauxGestion(t)}
                  className={`py-3 rounded-xl border font-bold transition-all ${tauxGestion === t ? 'bg-amber-500 border-amber-500 text-slate-900' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'}`}
                >
                  {t.toString().replace('.', ',')}%
                </button>
              ))}
            </div>
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-sm text-slate-500 space-y-2">
              <div className="flex justify-between">
                <span>Assurance GLI (Fixe) :</span>
                <span className="font-bold text-slate-300">2,10 %</span>
              </div>
              <div className="flex justify-between">
                <span>Honoraires Location (Mise en place) :</span>
                <span className="font-bold text-slate-300">7,00 % / an</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
            <h3 className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-xs">Net Mensuel Propriétaire</h3>
            <span className="text-4xl font-bold text-emerald-400 block mb-2">
              {formatEuro(netProprietaireMensuel)}
            </span>
            <span className="text-xs text-slate-500">Avant impôts sur le revenu</span>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <Wallet size={18} className="text-amber-500" />
              Décomptes Mensuels
            </h3>
            <div className="space-y-3">
              <ResultRow label="Honoraires de Gestion" value={gestionMensuelle} subValue={`Taux ${tauxGestion}%`} />
              <ResultRow label="Assurance Loyers Impayés" value={gliMensuelle} subValue="Taux 2,10%" />
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-4 flex items-center gap-2">
              <ShieldCheck size={18} className="text-amber-500" />
              Mise en Location (Ponctuel)
            </h3>
            <ResultRow
              label="Frais de mise en place"
              value={honorairesLocation}
              subValue="Basé sur 7% du loyer annuel"
              highlight={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculAugmentationLoyer = ({ onBack }) => {
  const [loyerHC, setLoyerHC] = useState(800);
  const [montantTravaux, setMontantTravaux] = useState(6000);
  const [loyerVise, setLoyerVise] = useState(1000); // Pour le cas déplafonné

  const loyerAnnuel = loyerHC * 12;
  const seuilPlafond = loyerAnnuel * 0.5; // 50% loyer annuel
  const seuilDeplafonnement = loyerAnnuel; // 100% loyer annuel

  const isDeplafonne = montantTravaux >= seuilDeplafonnement;
  const isEligiblePlafond = montantTravaux >= seuilPlafond;

  // Calcul Augmentation (15% du montant TTC des travaux est l'augmentation annuelle max)
  const maxAnnualIncrease = montantTravaux * 0.15;
  const maxMonthlyIncrease = maxAnnualIncrease / 12;

  let nouveauLoyerHC = loyerHC;
  let increaseAmount = 0;
  let statusParams = { label: "Montant Insuffisant", color: "text-red-400", bg: "bg-red-500/10 border-red-500/30", icon: AlertCircle };

  if (isDeplafonne) {
    nouveauLoyerHC = loyerVise;
    increaseAmount = loyerVise - loyerHC;
    statusParams = { label: "Loyer Déplafonné (Libre)", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/30", icon: ShieldCheck };
  } else if (isEligiblePlafond) {
    nouveauLoyerHC = loyerHC + maxMonthlyIncrease;
    increaseAmount = maxMonthlyIncrease;
    statusParams = { label: "Augmentation Plafonnée", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/30", icon: TrendingUp };
  }

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Augmentation Loyer (Travaux)" onBack={onBack} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <div className="flex items-center gap-2 mb-6 text-amber-400">
              <Hammer size={24} />
              <h3 className="font-bold text-lg">Détails des Travaux</h3>
            </div>

            <InputField
              label="Loyer Actuel (Hors Charges)"
              value={loyerHC}
              onChange={setLoyerHC}
              icon={Wallet}
              step="10"
            />

            <InputField
              label="Montant des Travaux (TTC)"
              value={montantTravaux}
              onChange={setMontantTravaux}
              icon={Hammer}
              step="100"
            />

            {isDeplafonne && (
              <div className="animate-fade-in">
                <div className="mb-2 flex items-center gap-2">
                  <label className="text-amber-400 text-sm font-bold">Loyer Cible (Marché)</label>
                  <span className="text-[10px] px-2 py-0.5 bg-amber-500 text-slate-900 rounded-full font-bold">MODE LIBRE</span>
                </div>
                <InputField
                  label=""
                  value={loyerVise}
                  onChange={setLoyerVise}
                  icon={TrendingUp}
                  step="10"
                />
              </div>
            )}

            <div className={`p-4 rounded-xl border flex items-start gap-3 text-sm transition-colors ${statusParams.bg} ${statusParams.color}`}>
              <statusParams.icon size={18} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-bold mb-1 uppercase tracking-wide">
                  {statusParams.label}
                </p>
                <p className="opacity-80 leading-relaxed">
                  {!isEligiblePlafond && `Travaux < 50% loyer annuel (${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(seuilPlafond)}). Augmentation impossible.`}
                  {isEligiblePlafond && !isDeplafonne && `Travaux entre 50% et 100% du loyer annuel. Augmentation plafonnée à 15% du montant TTC.`}
                  {isDeplafonne && `Travaux > 100% loyer annuel. Le loyer peut être fixé librement (sauf si Encadrement des Loyers local type Paris/Lille).`}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
            <h3 className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-xs">Nouveau Loyer Mensuel</h3>
            <span className={`text-4xl font-bold block mb-2 ${statusParams.color}`}>
              {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(nouveauLoyerHC)}
            </span>
            {(isEligiblePlafond || isDeplafonne) && (
              <span className={`inline-block px-3 py-1 bg-slate-800 rounded-full text-xs border ${statusParams.color} border-opacity-30`}>
                +{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(increaseAmount)} / mois
              </span>
            )}
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <TrendingUp size={18} className="text-amber-500" />
              Détails du Calcul
            </h3>

            <div className="space-y-3">
              <ResultRow
                label="Loyer Annuel Actuel"
                value={loyerAnnuel}
              />

              <div className="border-t border-slate-700 my-2"></div>

              <ResultRow
                label="Seuil 50% (Plafonné)"
                value={seuilPlafond}
                subValue="Minimum requis"
                highlight={isEligiblePlafond && !isDeplafonne}
              />
              <ResultRow
                label="Seuil 100% (Déplafonné)"
                value={seuilDeplafonnement}
                subValue="Pour fixation libre"
                highlight={isDeplafonne}
              />
            </div>

            <p className="text-xs text-slate-500 mt-6 italic bg-slate-900/50 p-3 rounded-lg border border-slate-800">
              Note : Applicable en zone tendue si les travaux d'amélioration (ou de performance énergétique) sont réalisés pour un montant au moins égal à la moitié de la dernière année de loyer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculPinel = ({ onBack }) => {
  const [zone, setZone] = useState('A');
  const [surfaceHab, setSurfaceHab] = useState(45);
  const [surfaceAnnexes, setSurfaceAnnexes] = useState(5);

  // Données Officielles 2025 (Baux 2025)
  const PLAFONDS_LOYER = {
    'Abis': 19.51,
    'A': 14.49,
    'B1': 11.68
  };

  const PLAFONDS_RESSOURCES = {
    'Abis': { 'solo': 44344, 'couple': 66276, 'plus1': 86878, 'plus2': 103727, 'plus3': 122841, 'plus4': 138290, 'supp': 15455 },
    'A': { 'solo': 44344, 'couple': 66276, 'plus1': 79666, 'plus2': 94585, 'plus3': 111860, 'plus4': 125901, 'supp': 14040 },
    'B1': { 'solo': 36144, 'couple': 48268, 'plus1': 58043, 'plus2': 69927, 'plus3': 82254, 'plus4': 92787, 'supp': 10376 }
  };

  const sHab = parseFloat(surfaceHab) || 0;
  const sAnnexes = parseFloat(surfaceAnnexes) || 0;
  const surfaceUtile = sHab + Math.min(sAnnexes, 16) / 2;

  let coeff = 0.7 + (19 / surfaceUtile);
  coeff = Math.round(Math.min(Math.max(coeff, 0.7), 1.2) * 100) / 100;

  const ceiling = PLAFONDS_LOYER[zone] || 0;
  const loyerMaxM2 = ceiling * coeff;
  const loyerMaxTotal = loyerMaxM2 * surfaceUtile;

  const formatEuro = (v) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(isNaN(v) ? 0 : v);

  const res = PLAFONDS_RESSOURCES[zone] || PLAFONDS_RESSOURCES['A'];

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Simulateur Pinel (2025)" onBack={onBack} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">

          {/* Saisie */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-amber-400 font-bold mb-6 flex items-center gap-2">
              <Home size={20} />
              Caractéristiques du Bien
            </h3>

            <div className="mb-4">
              <label className="block text-slate-400 text-sm font-medium mb-2">Zone du Bien</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.keys(PLAFONDS_LOYER).map((z) => (
                  <button
                    key={z}
                    onClick={() => setZone(z)}
                    className={`py-3 rounded-xl border font-bold transition-all uppercase ${zone === z ? 'bg-amber-500 border-amber-500 text-slate-900' : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'}`}
                  >
                    Zone {z.replace('Abis', 'A bis')}
                  </button>
                ))}
              </div>
            </div>

            <InputField label="Surface Habitable (m²)" value={surfaceHab} onChange={setSurfaceHab} icon={Home} step="1" />
            <InputField label="Surfaces Annexes (m²)" value={surfaceAnnexes} onChange={setSurfaceAnnexes} icon={PlusCircle} step="1" />

            <div className="mt-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-xs text-slate-500">
              <p>Note : Les surfaces annexes (balcon, terrasse) sont prises en compte à 50% dans la limite de 8m² maximum ajoutés.</p>
            </div>
          </div>

          {/* Plafonds de Ressources HTML Table */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <Briefcase size={20} className="text-amber-500" />
              Plafonds de Ressources Locataires (N-2)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-slate-400">
                <thead className="bg-slate-900/50 text-slate-300">
                  <tr>
                    <th className="p-2 text-left">Composition Foyer</th>
                    <th className="p-2 text-right">Max. Annuel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  <tr><td className="p-2">Personne seule</td><td className="p-2 text-right text-slate-200 font-medium">{formatEuro(res.solo)}</td></tr>
                  <tr><td className="p-2">Couple</td><td className="p-2 text-right text-slate-200 font-medium">{formatEuro(res.couple)}</td></tr>
                  <tr><td className="p-2">Personne seule ou couple + 1</td><td className="p-2 text-right text-slate-200 font-medium">{formatEuro(res.plus1)}</td></tr>
                  <tr><td className="p-2">Personne seule ou couple + 2</td><td className="p-2 text-right text-slate-200 font-medium">{formatEuro(res.plus2)}</td></tr>
                  <tr><td className="p-2">Personne seule ou couple + 3</td><td className="p-2 text-right text-slate-200 font-medium">{formatEuro(res.plus3)}</td></tr>
                  <tr><td className="p-2">Personne seule ou couple + 4</td><td className="p-2 text-right text-slate-200 font-medium">{formatEuro(res.plus4)}</td></tr>
                  <tr><td className="p-2 text-xs italic">+ par personne supp.</td><td className="p-2 text-right text-xs italic opacity-75">{formatEuro(res.supp)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Résultats */}
        <div className="space-y-6">

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl text-center">
            <h3 className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-xs">Plafond Loyer Mensuel</h3>
            <span className="text-5xl font-bold text-emerald-400 block mb-2">
              {formatEuro(loyerMaxTotal)}
            </span>
            <span className="inline-block px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 border border-slate-700">
              Soit {loyerMaxM2.toFixed(2)} € / m² utile
            </span>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <h3 className="text-slate-100 font-bold mb-6 flex items-center gap-2">
              <Calculator size={20} className="text-amber-500" />
              Détails du Coefficient
            </h3>

            <div className="space-y-3">
              <ResultRow label="Surface Utile" value={`${surfaceUtile} m²`} subValue={`(Hab. ${surfaceHab} + Annexes pondérées)`} />
              <ResultRow label="Coefficient Multiplicateur" value={coeff} highlight={true} subValue="Plafonné à 1.20" />
              <ResultRow label="Plafond Zone (2025)" value={`${PLAFONDS_LOYER[zone]} € / m²`} />
            </div>

            <div className="mt-8 pt-6 border-t border-slate-700/50">
              <h4 className="font-bold text-slate-300 text-sm mb-2">Formule Officielle :</h4>
              <p className="font-mono text-xs bg-black/30 p-3 rounded-lg text-slate-400">
                0,7 + (19 / Surface Utile)
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const OutilsAgence = ({ onBack }) => {
  const [subView, setSubView] = useState('menu');

  if (subView === 'vente') return <CalculHonorairesVente onBack={() => setSubView('menu')} />;
  if (subView === 'gestion') return <CalculHonorairesGestion onBack={() => setSubView('menu')} />;

  return (
    <div className="animate-fade-in pb-10">
      <SectionHeader title="Outils Agence" onBack={onBack} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card
          title="Honoraires Vente"
          description="Calcul des commissions et simulation de rémunération."
          icon={Handshake}
          onClick={() => setSubView('vente')}
        />
        <Card
          title="Honoraires Gestion"
          description="Calcul des frais de gestion et rentabilité bailleur."
          icon={Briefcase}
          onClick={() => setSubView('gestion')}
        />
      </div>
    </div>
  );
};

// --- Composant Principal (Dashboard) ---

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [initialData, setInitialData] = useState(null);

  const navigateTo = (view, data = null) => {
    setInitialData(data);
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'credit': return <CalculCredit onBack={() => setCurrentView('dashboard')} />;

      case 'notaire': return <CalculNotaire onBack={() => setCurrentView('dashboard')} />;
      case 'rentabilite': return <CalculRentabilite onBack={() => setCurrentView('dashboard')} onNavigate={navigateTo} />;
      case 'jeanbrun': return <CalculJeanbrun onBack={() => setCurrentView('dashboard')} />;
      case 'agence': return <OutilsAgence onBack={() => setCurrentView('dashboard')} />;
      case 'plusvalue': return <CalculPlusValue onBack={() => setCurrentView('dashboard')} initialData={initialData} />;
      case 'pinel': return <CalculPinel onBack={() => setCurrentView('dashboard')} />;
      case 'augmentation': return <CalculAugmentationLoyer onBack={() => setCurrentView('dashboard')} />;
      default: return (
        <div className="animate-fade-in">
          {/* Hero / Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">
              Bienvenue sur <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600">Calcul Gold</span>
            </h1>
            <p className="text-slate-400">
              Votre suite d'outils premium pour l'immobilier et la finance.
            </p>
          </div>

          {/* Grid Menu */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
            <Card
              title="Calcul du Crédit"
              description="Mensualités, taux d'endettement et capacité d'emprunt."
              icon={Calculator}
              onClick={() => setCurrentView('credit')}
            />



            {/* Rentabilité - Bientôt disponible */}
            <div className="group relative overflow-hidden bg-slate-900/50 p-6 rounded-2xl border border-slate-800 border-dashed hover:border-slate-600 transition-all flex flex-col justify-center items-center text-center">
              <div className="mb-3 p-3 bg-slate-800 rounded-full">
                <TrendingUp size={24} className="text-slate-500" />
              </div>
              <h3 className="text-lg font-medium text-slate-400 mb-1">Rentabilité</h3>
              <p className="text-slate-600 text-sm">Bientôt disponible</p>
            </div>

            <Card
              title="Frais de Notaire"
              description="Estimation précise des frais d'acquisition (Droits de mutation)."
              icon={ScrollText}
              onClick={() => setCurrentView('notaire')}
            />

            <Card
              title="Plus-Value"
              description="Calcul de la taxation sur la plus-value immobilière."
              icon={TrendingUp}
              onClick={() => setCurrentView('plusvalue')}
            />

            <Card
              title="Simulateur Pinel"
              description="Éligibilité, loyers plafonds et ressources 2025."
              icon={Building2}
              onClick={() => setCurrentView('pinel')}
            />

            <Card
              title="Loi Jeanbrun"
              description="Nouveau régime 2026 : Amortissement sans réintégration PV."
              icon={Percent}
              onClick={() => setCurrentView('jeanbrun')}
            />

            <Card
              title="Augmentation Travaux"
              description="Calcul hausse loyer après travaux (Zone Tendue)."
              icon={Hammer}
              onClick={() => setCurrentView('augmentation')}
            />

            <Card
              title="Outils Agence"
              description="Honoraires : Vente, Location & Gestion."
              icon={ShieldCheck}
              onClick={() => setCurrentView('agence')}
            />


          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-amber-500/30">
      {/* Top Bar Fixe */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setCurrentView('dashboard')}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Percent size={20} className="text-slate-900 font-bold" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-100">
              Calcul <span className="text-amber-500">Gold</span>
            </span>
          </div>

          {/* Indicateur simple si on n'est pas sur le dashboard */}
          {currentView !== 'dashboard' && (
            <button
              onClick={() => setCurrentView('dashboard')}
              className="text-slate-400 hover:text-amber-400 transition-colors"
            >
              <Home size={20} />
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} Calcul Gold Application.</p>
          <p className="mt-1 flex items-center justify-center gap-1">
            Développé avec précision <Euro size={12} />
          </p>
        </div>
      </footer>
    </div>
  );
}
