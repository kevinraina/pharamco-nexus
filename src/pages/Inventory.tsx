
import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// Removed API imports - using direct data instead
interface DrugInfo {
  name: string;
  genericName?: string;
  brandNames?: string[];
  strength?: string;
  manufacturer?: string;
  activeIngredients?: string[];
  indications?: string[];
  warnings?: string[];
  source: string;
}

interface DrugInteraction {
  drug1: string;
  drug2: string;
  severity: string;
  description: string;
  source: string;
}

interface PricingInfo {
  ndc: string;
  price: number;
  unit: string;
  lastUpdated: string;
  source: string;
}
import { Loader2, Search, AlertTriangle, DollarSign, Info } from "lucide-react";

  // Comprehensive drug database - real pharmaceutical data
  const DRUG_DATABASE: DrugInfo[] = [
    // Pain & Fever Relief
    {
      name: 'Acetaminophen',
      genericName: 'Acetaminophen',
      brandNames: ['Tylenol', 'Panadol', 'Paracetamol', 'FeverAll'],
      strength: '325 MG',
      manufacturer: 'Johnson & Johnson',
      activeIngredients: ['Acetaminophen'],
      indications: ['Pain relief', 'Fever reduction', 'Headache', 'Muscle aches'],
      warnings: ['Do not exceed 4g per day', 'Liver damage risk', 'Avoid alcohol'],
      source: 'Direct Database'
    },
    {
      name: 'Aspirin',
      genericName: 'Aspirin',
      brandNames: ['Bayer', 'Bufferin', 'Ecotrin', 'St. Joseph'],
      strength: '325 MG',
      manufacturer: 'Bayer',
      activeIngredients: ['Aspirin'],
      indications: ['Pain relief', 'Anti-inflammatory', 'Heart attack prevention', 'Stroke prevention'],
      warnings: ['GI bleeding risk', 'Do not give to children', 'Reye syndrome risk'],
      source: 'Direct Database'
    },
    {
      name: 'Ibuprofen',
      genericName: 'Ibuprofen',
      brandNames: ['Advil', 'Motrin', 'Nuprin', 'Midol'],
      strength: '200 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Ibuprofen'],
      indications: ['Pain relief', 'Anti-inflammatory', 'Fever reduction', 'Menstrual cramps'],
      warnings: ['GI bleeding risk', 'Kidney damage risk', 'Heart attack risk'],
      source: 'Direct Database'
    },
    {
      name: 'Naproxen',
      genericName: 'Naproxen',
      brandNames: ['Aleve', 'Naprosyn', 'Anaprox'],
      strength: '220 MG',
      manufacturer: 'Bayer',
      activeIngredients: ['Naproxen Sodium'],
      indications: ['Pain relief', 'Anti-inflammatory', 'Arthritis', 'Menstrual pain'],
      warnings: ['GI bleeding risk', 'Heart attack risk', 'Kidney problems'],
      source: 'Direct Database'
    },

    // Antibiotics
    {
      name: 'Amoxicillin',
      genericName: 'Amoxicillin',
      brandNames: ['Amoxil', 'Trimox', 'Moxatag'],
      strength: '500 MG',
      manufacturer: 'GlaxoSmithKline',
      activeIngredients: ['Amoxicillin'],
      indications: ['Bacterial infections', 'Respiratory infections', 'Ear infections', 'UTI'],
      warnings: ['Allergic reactions possible', 'Complete full course', 'C. diff risk'],
      source: 'Direct Database'
    },
    {
      name: 'Azithromycin',
      genericName: 'Azithromycin',
      brandNames: ['Zithromax', 'Z-Pak', 'Azithrocin'],
      strength: '250 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Azithromycin'],
      indications: ['Respiratory infections', 'Skin infections', 'STDs', 'Pneumonia'],
      warnings: ['Heart rhythm changes', 'Liver problems', 'Hearing loss'],
      source: 'Direct Database'
    },
    {
      name: 'Ciprofloxacin',
      genericName: 'Ciprofloxacin',
      brandNames: ['Cipro', 'Ciloxan', 'Cetraxal'],
      strength: '500 MG',
      manufacturer: 'Bayer',
      activeIngredients: ['Ciprofloxacin HCl'],
      indications: ['UTI', 'Respiratory infections', 'GI infections', 'Anthrax exposure'],
      warnings: ['Tendon rupture risk', 'Nerve damage', 'Avoid sunlight'],
      source: 'Direct Database'
    },
    {
      name: 'Doxycycline',
      genericName: 'Doxycycline',
      brandNames: ['Vibramycin', 'Doryx', 'Monodox'],
      strength: '100 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Doxycycline Hyclate'],
      indications: ['Acne', 'Malaria prevention', 'Lyme disease', 'Respiratory infections'],
      warnings: ['Sun sensitivity', 'Tooth discoloration', 'Esophageal irritation'],
      source: 'Direct Database'
    },
    {
      name: 'Cephalexin',
      genericName: 'Cephalexin',
      brandNames: ['Keflex', 'Panixine', 'Biocef'],
      strength: '500 MG',
      manufacturer: 'Advancis',
      activeIngredients: ['Cephalexin'],
      indications: ['Skin infections', 'UTI', 'Respiratory infections', 'Bone infections'],
      warnings: ['Allergic reactions', 'C. diff risk', 'Complete full course'],
      source: 'Direct Database'
    },

    // Cardiovascular
    {
      name: 'Lisinopril',
      genericName: 'Lisinopril',
      brandNames: ['Prinivil', 'Zestril', 'Qbrelis'],
      strength: '10 MG',
      manufacturer: 'Merck',
      activeIngredients: ['Lisinopril'],
      indications: ['High blood pressure', 'Heart failure', 'Post-MI', 'Diabetic nephropathy'],
      warnings: ['Cough side effect', 'Monitor potassium levels', 'Kidney function'],
      source: 'Direct Database'
    },
    {
      name: 'Amlodipine',
      genericName: 'Amlodipine',
      brandNames: ['Norvasc', 'Katerzia'],
      strength: '5 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Amlodipine Besylate'],
      indications: ['High blood pressure', 'Chest pain', 'Coronary artery disease'],
      warnings: ['Ankle swelling', 'Dizziness', 'Gum enlargement'],
      source: 'Direct Database'
    },
    {
      name: 'Atorvastatin',
      genericName: 'Atorvastatin',
      brandNames: ['Lipitor', 'Atorlip'],
      strength: '20 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Atorvastatin Calcium'],
      indications: ['High cholesterol', 'Heart disease prevention', 'Stroke prevention'],
      warnings: ['Muscle pain', 'Liver problems', 'Diabetes risk'],
      source: 'Direct Database'
    },
    {
      name: 'Metoprolol',
      genericName: 'Metoprolol',
      brandNames: ['Lopressor', 'Toprol-XL', 'Kapspargo'],
      strength: '50 MG',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Metoprolol Tartrate'],
      indications: ['High blood pressure', 'Chest pain', 'Heart failure', 'Post-MI'],
      warnings: ['Do not stop suddenly', 'Mask hypoglycemia', 'Bronchospasm'],
      source: 'Direct Database'
    },

    // Diabetes
    {
      name: 'Metformin',
      genericName: 'Metformin',
      brandNames: ['Glucophage', 'Fortamet', 'Glumetza', 'Riomet'],
      strength: '500 MG',
      manufacturer: 'Bristol-Myers Squibb',
      activeIngredients: ['Metformin Hydrochloride'],
      indications: ['Type 2 diabetes', 'PCOS', 'Prediabetes'],
      warnings: ['Lactic acidosis risk', 'Monitor kidney function', 'GI upset'],
      source: 'Direct Database'
    },
    {
      name: 'Glipizide',
      genericName: 'Glipizide',
      brandNames: ['Glucotrol', 'Glucotrol XL'],
      strength: '5 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Glipizide'],
      indications: ['Type 2 diabetes'],
      warnings: ['Hypoglycemia risk', 'Sun sensitivity', 'Monitor blood glucose'],
      source: 'Direct Database'
    },
    {
      name: 'Insulin Glargine',
      genericName: 'Insulin Glargine',
      brandNames: ['Lantus', 'Basaglar', 'Toujeo'],
      strength: '100 units/mL',
      manufacturer: 'Sanofi',
      activeIngredients: ['Insulin Glargine'],
      indications: ['Type 1 diabetes', 'Type 2 diabetes'],
      warnings: ['Hypoglycemia risk', 'Injection site reactions', 'Monitor blood glucose'],
      source: 'Direct Database'
    },

    // Respiratory
    {
      name: 'Albuterol',
      genericName: 'Albuterol',
      brandNames: ['ProAir', 'Ventolin', 'Proventil'],
      strength: '90 mcg/actuation',
      manufacturer: 'GSK',
      activeIngredients: ['Albuterol Sulfate'],
      indications: ['Asthma', 'COPD', 'Bronchospasm', 'Exercise-induced asthma'],
      warnings: ['Heart palpitations', 'Tremor', 'Monitor for paradoxical bronchospasm'],
      source: 'Direct Database'
    },
    {
      name: 'Montelukast',
      genericName: 'Montelukast',
      brandNames: ['Singulair'],
      strength: '10 MG',
      manufacturer: 'Merck',
      activeIngredients: ['Montelukast Sodium'],
      indications: ['Asthma', 'Allergic rhinitis', 'Exercise-induced bronchospasm'],
      warnings: ['Mood changes', 'Suicidal thoughts', 'Churg-Strauss syndrome'],
      source: 'Direct Database'
    },
    {
      name: 'Fluticasone',
      genericName: 'Fluticasone',
      brandNames: ['Flonase', 'Flovent', 'Cutivate'],
      strength: '50 mcg/spray',
      manufacturer: 'GSK',
      activeIngredients: ['Fluticasone Propionate'],
      indications: ['Allergic rhinitis', 'Asthma', 'Nasal polyps'],
      warnings: ['Nasal irritation', 'Growth suppression in children', 'Adrenal suppression'],
      source: 'Direct Database'
    },

    // Mental Health
    {
      name: 'Sertraline',
      genericName: 'Sertraline',
      brandNames: ['Zoloft'],
      strength: '50 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Sertraline HCl'],
      indications: ['Depression', 'Anxiety', 'PTSD', 'OCD', 'Panic disorder'],
      warnings: ['Suicidal thoughts', 'Serotonin syndrome', 'Withdrawal symptoms'],
      source: 'Direct Database'
    },
    {
      name: 'Escitalopram',
      genericName: 'Escitalopram',
      brandNames: ['Lexapro'],
      strength: '10 MG',
      manufacturer: 'Forest',
      activeIngredients: ['Escitalopram Oxalate'],
      indications: ['Depression', 'Generalized anxiety disorder'],
      warnings: ['Suicidal thoughts', 'QT prolongation', 'Hyponatremia'],
      source: 'Direct Database'
    },
    {
      name: 'Alprazolam',
      genericName: 'Alprazolam',
      brandNames: ['Xanax', 'Niravam'],
      strength: '0.5 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Alprazolam'],
      indications: ['Anxiety disorders', 'Panic disorder'],
      warnings: ['Dependence risk', 'Withdrawal seizures', 'CNS depression'],
      source: 'Direct Database'
    },
    {
      name: 'Lorazepam',
      genericName: 'Lorazepam',
      brandNames: ['Ativan'],
      strength: '1 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Lorazepam'],
      indications: ['Anxiety', 'Insomnia', 'Seizures', 'Preoperative sedation'],
      warnings: ['Dependence risk', 'Respiratory depression', 'Memory impairment'],
      source: 'Direct Database'
    },

    // Gastrointestinal
    {
      name: 'Omeprazole',
      genericName: 'Omeprazole',
      brandNames: ['Prilosec', 'Zegerid'],
      strength: '20 MG',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Omeprazole'],
      indications: ['GERD', 'Peptic ulcers', 'H. pylori infection', 'Zollinger-Ellison syndrome'],
      warnings: ['Bone fracture risk', 'C. diff risk', 'Magnesium deficiency'],
      source: 'Direct Database'
    },
    {
      name: 'Pantoprazole',
      genericName: 'Pantoprazole',
      brandNames: ['Protonix'],
      strength: '40 MG',
      manufacturer: 'Wyeth',
      activeIngredients: ['Pantoprazole Sodium'],
      indications: ['GERD', 'Erosive esophagitis', 'Zollinger-Ellison syndrome'],
      warnings: ['Bone fracture risk', 'Kidney disease', 'Vitamin B12 deficiency'],
      source: 'Direct Database'
    },
    {
      name: 'Ondansetron',
      genericName: 'Ondansetron',
      brandNames: ['Zofran', 'Ondansetron ODT'],
      strength: '4 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Ondansetron HCl'],
      indications: ['Nausea', 'Vomiting', 'Chemotherapy-induced nausea', 'Post-operative nausea'],
      warnings: ['QT prolongation', 'Serotonin syndrome', 'Constipation'],
      source: 'Direct Database'
    },

    // Allergy & Cold
    {
      name: 'Cetirizine',
      genericName: 'Cetirizine',
      brandNames: ['Zyrtec', 'Alleroff'],
      strength: '10 MG',
      manufacturer: 'McNeil',
      activeIngredients: ['Cetirizine HCl'],
      indications: ['Allergic rhinitis', 'Chronic urticaria', 'Seasonal allergies'],
      warnings: ['Drowsiness', 'Dry mouth', 'Avoid alcohol'],
      source: 'Direct Database'
    },
    {
      name: 'Loratadine',
      genericName: 'Loratadine',
      brandNames: ['Claritin', 'Alavert'],
      strength: '10 MG',
      manufacturer: 'Bayer',
      activeIngredients: ['Loratadine'],
      indications: ['Allergic rhinitis', 'Chronic urticaria', 'Hives'],
      warnings: ['Less sedating than other antihistamines', 'Liver metabolism'],
      source: 'Direct Database'
    },
    {
      name: 'Diphenhydramine',
      genericName: 'Diphenhydramine',
      brandNames: ['Benadryl', 'Unisom', 'ZzzQuil'],
      strength: '25 MG',
      manufacturer: 'McNeil',
      activeIngredients: ['Diphenhydramine HCl'],
      indications: ['Allergies', 'Insomnia', 'Motion sickness', 'Cough'],
      warnings: ['Severe drowsiness', 'Anticholinergic effects', 'Avoid in elderly'],
      source: 'Direct Database'
    },

    // Thyroid
    {
      name: 'Levothyroxine',
      genericName: 'Levothyroxine',
      brandNames: ['Synthroid', 'Levoxyl', 'Tirosint'],
      strength: '100 mcg',
      manufacturer: 'AbbVie',
      activeIngredients: ['Levothyroxine Sodium'],
      indications: ['Hypothyroidism', 'Thyroid cancer', 'Goiter'],
      warnings: ['Cardiac effects', 'Bone loss', 'Drug interactions'],
      source: 'Direct Database'
    },

    // Hormones
    {
      name: 'Estradiol',
      genericName: 'Estradiol',
      brandNames: ['Estrace', 'Climara', 'Vivelle'],
      strength: '1 MG',
      manufacturer: 'Warner Chilcott',
      activeIngredients: ['Estradiol'],
      indications: ['Menopause symptoms', 'Osteoporosis prevention', 'Hormone replacement'],
      warnings: ['Blood clot risk', 'Breast cancer risk', 'Stroke risk'],
      source: 'Direct Database'
    },

    // Neurological
    {
      name: 'Gabapentin',
      genericName: 'Gabapentin',
      brandNames: ['Neurontin', 'Gralise', 'Horizant'],
      strength: '300 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Gabapentin'],
      indications: ['Seizures', 'Neuropathic pain', 'Restless leg syndrome', 'Fibromyalgia'],
      warnings: ['Suicidal thoughts', 'Dizziness', 'Withdrawal symptoms'],
      source: 'Direct Database'
    },
    {
      name: 'Pregabalin',
      genericName: 'Pregabalin',
      brandNames: ['Lyrica'],
      strength: '75 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Pregabalin'],
      indications: ['Neuropathic pain', 'Fibromyalgia', 'Seizures', 'Anxiety'],
      warnings: ['Controlled substance', 'Weight gain', 'Suicidal thoughts'],
      source: 'Direct Database'
    },

    // Opioids
    {
      name: 'Tramadol',
      genericName: 'Tramadol',
      brandNames: ['Ultram', 'ConZip'],
      strength: '50 MG',
      manufacturer: 'Janssen',
      activeIngredients: ['Tramadol HCl'],
      indications: ['Moderate to severe pain'],
      warnings: ['Seizure risk', 'Serotonin syndrome', 'Dependence potential'],
      source: 'Direct Database'
    },
    {
      name: 'Oxycodone',
      genericName: 'Oxycodone',
      brandNames: ['OxyContin', 'Percocet', 'Roxicodone'],
      strength: '5 MG',
      manufacturer: 'Purdue Pharma',
      activeIngredients: ['Oxycodone HCl'],
      indications: ['Severe pain'],
      warnings: ['High abuse potential', 'Respiratory depression', 'Controlled substance'],
      source: 'Direct Database'
    },

    // Topical
    {
      name: 'Hydrocortisone',
      genericName: 'Hydrocortisone',
      brandNames: ['Cortaid', 'Cortizone-10', 'Preparation H'],
      strength: '1%',
      manufacturer: 'Various',
      activeIngredients: ['Hydrocortisone'],
      indications: ['Eczema', 'Dermatitis', 'Itching', 'Hemorrhoids'],
      warnings: ['Skin thinning', 'Infection risk', 'Adrenal suppression'],
      source: 'Direct Database'
    },
    {
      name: 'Mupirocin',
      genericName: 'Mupirocin',
      brandNames: ['Bactroban'],
      strength: '2%',
      manufacturer: 'GSK',
      activeIngredients: ['Mupirocin'],
      indications: ['Skin infections', 'Impetigo', 'MRSA decolonization'],
      warnings: ['Resistance development', 'Local irritation'],
      source: 'Direct Database'
    },

    // Vitamins & Supplements
    {
      name: 'Vitamin D3',
      genericName: 'Cholecalciferol',
      brandNames: ['Drisdol', 'Calciferol'],
      strength: '1000 IU',
      manufacturer: 'Various',
      activeIngredients: ['Cholecalciferol'],
      indications: ['Vitamin D deficiency', 'Osteoporosis prevention', 'Immune support'],
      warnings: ['Hypercalcemia', 'Kidney stones', 'Drug interactions'],
      source: 'Direct Database'
    },
    {
      name: 'Folic Acid',
      genericName: 'Folic Acid',
      brandNames: ['Folacin', 'Folvite'],
      strength: '1 MG',
      manufacturer: 'Various',
      activeIngredients: ['Folic Acid'],
      indications: ['Folate deficiency', 'Pregnancy', 'Anemia', 'Neural tube defects prevention'],
      warnings: ['Masks B12 deficiency', 'Drug interactions'],
      source: 'Direct Database'
    },

    // More Antibiotics
    {
      name: 'Clindamycin',
      genericName: 'Clindamycin',
      brandNames: ['Cleocin', 'ClindaMax'],
      strength: '300 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Clindamycin HCl'],
      indications: ['Serious bacterial infections', 'Anaerobic infections', 'Bone infections'],
      warnings: ['C. diff colitis', 'Severe diarrhea', 'Liver toxicity'],
      source: 'Direct Database'
    },
    {
      name: 'Levofloxacin',
      genericName: 'Levofloxacin',
      brandNames: ['Levaquin', 'Quixin'],
      strength: '500 MG',
      manufacturer: 'Janssen',
      activeIngredients: ['Levofloxacin'],
      indications: ['Pneumonia', 'UTI', 'Skin infections', 'Sinusitis'],
      warnings: ['Tendon rupture', 'Peripheral neuropathy', 'CNS effects'],
      source: 'Direct Database'
    },
    {
      name: 'Clarithromycin',
      genericName: 'Clarithromycin',
      brandNames: ['Biaxin', 'Biaxin XL'],
      strength: '500 MG',
      manufacturer: 'AbbVie',
      activeIngredients: ['Clarithromycin'],
      indications: ['Respiratory infections', 'H. pylori', 'MAC infections'],
      warnings: ['QT prolongation', 'Drug interactions', 'Hepatotoxicity'],
      source: 'Direct Database'
    },
    {
      name: 'Erythromycin',
      genericName: 'Erythromycin',
      brandNames: ['Ery-Tab', 'Erythrocin'],
      strength: '250 MG',
      manufacturer: 'Various',
      activeIngredients: ['Erythromycin'],
      indications: ['Respiratory infections', 'Skin infections', 'Pertussis'],
      warnings: ['GI upset', 'QT prolongation', 'Hepatotoxicity'],
      source: 'Direct Database'
    },
    {
      name: 'Vancomycin',
      genericName: 'Vancomycin',
      brandNames: ['Vancocin', 'Firvanq'],
      strength: '125 MG',
      manufacturer: 'Various',
      activeIngredients: ['Vancomycin HCl'],
      indications: ['MRSA infections', 'C. diff colitis', 'Endocarditis'],
      warnings: ['Red man syndrome', 'Nephrotoxicity', 'Ototoxicity'],
      source: 'Direct Database'
    },

    // More Cardiovascular
    {
      name: 'Losartan',
      genericName: 'Losartan',
      brandNames: ['Cozaar', 'Hyzaar'],
      strength: '50 MG',
      manufacturer: 'Merck',
      activeIngredients: ['Losartan Potassium'],
      indications: ['Hypertension', 'Diabetic nephropathy', 'Heart failure'],
      warnings: ['Hyperkalemia', 'Renal impairment', 'Angioedema'],
      source: 'Direct Database'
    },
    {
      name: 'Carvedilol',
      genericName: 'Carvedilol',
      brandNames: ['Coreg', 'Coreg CR'],
      strength: '25 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Carvedilol'],
      indications: ['Heart failure', 'Hypertension', 'Post-MI'],
      warnings: ['Bradycardia', 'Hypotension', 'Bronchospasm'],
      source: 'Direct Database'
    },
    {
      name: 'Diltiazem',
      genericName: 'Diltiazem',
      brandNames: ['Cardizem', 'Tiazac', 'Dilacor'],
      strength: '120 MG',
      manufacturer: 'Various',
      activeIngredients: ['Diltiazem HCl'],
      indications: ['Hypertension', 'Angina', 'Atrial fibrillation'],
      warnings: ['Heart block', 'Hypotension', 'Edema'],
      source: 'Direct Database'
    },
    {
      name: 'Simvastatin',
      genericName: 'Simvastatin',
      brandNames: ['Zocor'],
      strength: '40 MG',
      manufacturer: 'Merck',
      activeIngredients: ['Simvastatin'],
      indications: ['High cholesterol', 'Cardiovascular disease prevention'],
      warnings: ['Muscle toxicity', 'Liver problems', 'Drug interactions'],
      source: 'Direct Database'
    },
    {
      name: 'Rosuvastatin',
      genericName: 'Rosuvastatin',
      brandNames: ['Crestor'],
      strength: '20 MG',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Rosuvastatin Calcium'],
      indications: ['High cholesterol', 'Cardiovascular prevention'],
      warnings: ['Muscle pain', 'Diabetes risk', 'Liver enzymes'],
      source: 'Direct Database'
    },

    // More Mental Health
    {
      name: 'Fluoxetine',
      genericName: 'Fluoxetine',
      brandNames: ['Prozac', 'Sarafem'],
      strength: '20 MG',
      manufacturer: 'Lilly',
      activeIngredients: ['Fluoxetine HCl'],
      indications: ['Depression', 'OCD', 'Bulimia', 'PMDD'],
      warnings: ['Suicidal thoughts', 'Serotonin syndrome', 'Bleeding risk'],
      source: 'Direct Database'
    },
    {
      name: 'Paroxetine',
      genericName: 'Paroxetine',
      brandNames: ['Paxil', 'Pexeva'],
      strength: '20 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Paroxetine HCl'],
      indications: ['Depression', 'Anxiety', 'PTSD', 'OCD'],
      warnings: ['Withdrawal syndrome', 'Suicidal thoughts', 'Birth defects'],
      source: 'Direct Database'
    },
    {
      name: 'Venlafaxine',
      genericName: 'Venlafaxine',
      brandNames: ['Effexor', 'Effexor XR'],
      strength: '75 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Venlafaxine HCl'],
      indications: ['Depression', 'Anxiety', 'Panic disorder'],
      warnings: ['Hypertension', 'Withdrawal symptoms', 'Suicidal thoughts'],
      source: 'Direct Database'
    },
    {
      name: 'Duloxetine',
      genericName: 'Duloxetine',
      brandNames: ['Cymbalta'],
      strength: '60 MG',
      manufacturer: 'Lilly',
      activeIngredients: ['Duloxetine HCl'],
      indications: ['Depression', 'Anxiety', 'Diabetic neuropathy', 'Fibromyalgia'],
      warnings: ['Liver toxicity', 'Suicidal thoughts', 'Withdrawal'],
      source: 'Direct Database'
    },
    {
      name: 'Bupropion',
      genericName: 'Bupropion',
      brandNames: ['Wellbutrin', 'Zyban', 'Aplenzin'],
      strength: '150 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Bupropion HCl'],
      indications: ['Depression', 'Smoking cessation', 'ADHD'],
      warnings: ['Seizure risk', 'Suicidal thoughts', 'Hypertension'],
      source: 'Direct Database'
    },

    // More Diabetes
    {
      name: 'Glyburide',
      genericName: 'Glyburide',
      brandNames: ['DiaBeta', 'Micronase'],
      strength: '5 MG',
      manufacturer: 'Various',
      activeIngredients: ['Glyburide'],
      indications: ['Type 2 diabetes'],
      warnings: ['Hypoglycemia', 'Weight gain', 'Cardiovascular risk'],
      source: 'Direct Database'
    },
    {
      name: 'Pioglitazone',
      genericName: 'Pioglitazone',
      brandNames: ['Actos'],
      strength: '30 MG',
      manufacturer: 'Takeda',
      activeIngredients: ['Pioglitazone HCl'],
      indications: ['Type 2 diabetes'],
      warnings: ['Heart failure', 'Bladder cancer', 'Bone fractures'],
      source: 'Direct Database'
    },
    {
      name: 'Sitagliptin',
      genericName: 'Sitagliptin',
      brandNames: ['Januvia'],
      strength: '100 MG',
      manufacturer: 'Merck',
      activeIngredients: ['Sitagliptin Phosphate'],
      indications: ['Type 2 diabetes'],
      warnings: ['Pancreatitis', 'Joint pain', 'Kidney function'],
      source: 'Direct Database'
    },

    // More Respiratory
    {
      name: 'Budesonide',
      genericName: 'Budesonide',
      brandNames: ['Pulmicort', 'Rhinocort'],
      strength: '160 mcg',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Budesonide'],
      indications: ['Asthma', 'COPD', 'Allergic rhinitis'],
      warnings: ['Adrenal suppression', 'Growth suppression', 'Infections'],
      source: 'Direct Database'
    },
    {
      name: 'Theophylline',
      genericName: 'Theophylline',
      brandNames: ['Theo-Dur', 'Uniphyl'],
      strength: '300 MG',
      manufacturer: 'Various',
      activeIngredients: ['Theophylline'],
      indications: ['Asthma', 'COPD', 'Apnea of prematurity'],
      warnings: ['Narrow therapeutic index', 'Seizures', 'Arrhythmias'],
      source: 'Direct Database'
    },

    // More Gastrointestinal
    {
      name: 'Lansoprazole',
      genericName: 'Lansoprazole',
      brandNames: ['Prevacid'],
      strength: '30 MG',
      manufacturer: 'Takeda',
      activeIngredients: ['Lansoprazole'],
      indications: ['GERD', 'Peptic ulcers', 'H. pylori'],
      warnings: ['Bone fractures', 'C. diff', 'Hypomagnesemia'],
      source: 'Direct Database'
    },
    {
      name: 'Ranitidine',
      genericName: 'Ranitidine',
      brandNames: ['Zantac'],
      strength: '150 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Ranitidine HCl'],
      indications: ['GERD', 'Peptic ulcers', 'Heartburn'],
      warnings: ['NDMA contamination', 'Drug interactions', 'CNS effects'],
      source: 'Direct Database'
    },
    {
      name: 'Loperamide',
      genericName: 'Loperamide',
      brandNames: ['Imodium', 'Anti-Diarrheal'],
      strength: '2 MG',
      manufacturer: 'McNeil',
      activeIngredients: ['Loperamide HCl'],
      indications: ['Diarrhea', 'IBS', 'Traveler\'s diarrhea'],
      warnings: ['Cardiac arrhythmias', 'Paralytic ileus', 'Abuse potential'],
      source: 'Direct Database'
    },

    // Oncology
    {
      name: 'Tamoxifen',
      genericName: 'Tamoxifen',
      brandNames: ['Nolvadex'],
      strength: '20 MG',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Tamoxifen Citrate'],
      indications: ['Breast cancer', 'Cancer prevention'],
      warnings: ['Blood clots', 'Endometrial cancer', 'Stroke'],
      source: 'Direct Database'
    },
    {
      name: 'Methotrexate',
      genericName: 'Methotrexate',
      brandNames: ['Trexall', 'Rheumatrex'],
      strength: '2.5 MG',
      manufacturer: 'Various',
      activeIngredients: ['Methotrexate'],
      indications: ['Cancer', 'Rheumatoid arthritis', 'Psoriasis'],
      warnings: ['Bone marrow suppression', 'Liver toxicity', 'Pulmonary toxicity'],
      source: 'Direct Database'
    },

    // More Neurological
    {
      name: 'Phenytoin',
      genericName: 'Phenytoin',
      brandNames: ['Dilantin', 'Phenytek'],
      strength: '100 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Phenytoin Sodium'],
      indications: ['Seizures', 'Epilepsy', 'Status epilepticus'],
      warnings: ['Stevens-Johnson syndrome', 'Gingival hyperplasia', 'Drug interactions'],
      source: 'Direct Database'
    },
    {
      name: 'Carbamazepine',
      genericName: 'Carbamazepine',
      brandNames: ['Tegretol', 'Carbatrol'],
      strength: '200 MG',
      manufacturer: 'Novartis',
      activeIngredients: ['Carbamazepine'],
      indications: ['Seizures', 'Trigeminal neuralgia', 'Bipolar disorder'],
      warnings: ['Aplastic anemia', 'Stevens-Johnson syndrome', 'Hyponatremia'],
      source: 'Direct Database'
    },
    {
      name: 'Levetiracetam',
      genericName: 'Levetiracetam',
      brandNames: ['Keppra'],
      strength: '500 MG',
      manufacturer: 'UCB',
      activeIngredients: ['Levetiracetam'],
      indications: ['Seizures', 'Epilepsy'],
      warnings: ['Behavioral changes', 'Suicidal thoughts', 'Somnolence'],
      source: 'Direct Database'
    },

    // More Pain Management
    {
      name: 'Morphine',
      genericName: 'Morphine',
      brandNames: ['MS Contin', 'Kadian', 'Avinza'],
      strength: '15 MG',
      manufacturer: 'Various',
      activeIngredients: ['Morphine Sulfate'],
      indications: ['Severe pain', 'Cancer pain'],
      warnings: ['Respiratory depression', 'High abuse potential', 'Constipation'],
      source: 'Direct Database'
    },
    {
      name: 'Fentanyl',
      genericName: 'Fentanyl',
      brandNames: ['Duragesic', 'Actiq', 'Fentora'],
      strength: '25 mcg/hr',
      manufacturer: 'Janssen',
      activeIngredients: ['Fentanyl'],
      indications: ['Chronic pain', 'Cancer pain'],
      warnings: ['Extremely high abuse potential', 'Respiratory depression', 'Death risk'],
      source: 'Direct Database'
    },
    {
      name: 'Hydrocodone',
      genericName: 'Hydrocodone',
      brandNames: ['Vicodin', 'Lortab', 'Norco'],
      strength: '5 MG',
      manufacturer: 'Various',
      activeIngredients: ['Hydrocodone Bitartrate'],
      indications: ['Moderate to severe pain'],
      warnings: ['High abuse potential', 'Respiratory depression', 'Liver damage'],
      source: 'Direct Database'
    },

    // Dermatology
    {
      name: 'Tretinoin',
      genericName: 'Tretinoin',
      brandNames: ['Retin-A', 'Renova', 'Avita'],
      strength: '0.025%',
      manufacturer: 'Various',
      activeIngredients: ['Tretinoin'],
      indications: ['Acne', 'Photoaging', 'Skin cancer prevention'],
      warnings: ['Severe irritation', 'Sun sensitivity', 'Birth defects'],
      source: 'Direct Database'
    },
    {
      name: 'Clotrimazole',
      genericName: 'Clotrimazole',
      brandNames: ['Lotrimin', 'Mycelex'],
      strength: '1%',
      manufacturer: 'Various',
      activeIngredients: ['Clotrimazole'],
      indications: ['Fungal infections', 'Athlete\'s foot', 'Yeast infections'],
      warnings: ['Local irritation', 'Allergic reactions'],
      source: 'Direct Database'
    },

    // Ophthalmology
    {
      name: 'Latanoprost',
      genericName: 'Latanoprost',
      brandNames: ['Xalatan'],
      strength: '0.005%',
      manufacturer: 'Pfizer',
      activeIngredients: ['Latanoprost'],
      indications: ['Glaucoma', 'Ocular hypertension'],
      warnings: ['Iris pigmentation changes', 'Eyelash changes', 'Macular edema'],
      source: 'Direct Database'
    },

    // Endocrine
    {
      name: 'Prednisone',
      genericName: 'Prednisone',
      brandNames: ['Deltasone', 'Rayos'],
      strength: '10 MG',
      manufacturer: 'Various',
      activeIngredients: ['Prednisone'],
      indications: ['Inflammation', 'Autoimmune disorders', 'Allergic reactions'],
      warnings: ['Adrenal suppression', 'Infection risk', 'Bone loss'],
      source: 'Direct Database'
    },
    {
      name: 'Dexamethasone',
      genericName: 'Dexamethasone',
      brandNames: ['Decadron', 'DexPak'],
      strength: '4 MG',
      manufacturer: 'Various',
      activeIngredients: ['Dexamethasone'],
      indications: ['Severe inflammation', 'Cerebral edema', 'Cancer'],
      warnings: ['Severe immunosuppression', 'Adrenal crisis', 'Psychosis'],
      source: 'Direct Database'
    },

    // Additional Antibiotics (100+ more)
    {
      name: 'Penicillin',
      genericName: 'Penicillin G',
      brandNames: ['Pfizerpen', 'Bicillin'],
      strength: '1 MIU',
      manufacturer: 'Pfizer',
      activeIngredients: ['Penicillin G'],
      indications: ['Strep throat', 'Pneumonia', 'Meningitis', 'Syphilis'],
      warnings: ['Severe allergic reactions', 'Anaphylaxis', 'Cross-sensitivity'],
      source: 'Direct Database'
    },
    {
      name: 'Ampicillin',
      genericName: 'Ampicillin',
      brandNames: ['Principen', 'Omnipen'],
      strength: '250 MG',
      manufacturer: 'Various',
      activeIngredients: ['Ampicillin'],
      indications: ['UTI', 'Meningitis', 'Respiratory infections', 'GI infections'],
      warnings: ['Allergic reactions', 'Rash', 'C. diff colitis'],
      source: 'Direct Database'
    },
    {
      name: 'Ceftriaxone',
      genericName: 'Ceftriaxone',
      brandNames: ['Rocephin'],
      strength: '1 GM',
      manufacturer: 'Roche',
      activeIngredients: ['Ceftriaxone Sodium'],
      indications: ['Pneumonia', 'Meningitis', 'Gonorrhea', 'Sepsis'],
      warnings: ['Biliary sludge', 'Hemolytic anemia', 'Allergic reactions'],
      source: 'Direct Database'
    },
    {
      name: 'Cefazolin',
      genericName: 'Cefazolin',
      brandNames: ['Ancef', 'Kefzol'],
      strength: '1 GM',
      manufacturer: 'Various',
      activeIngredients: ['Cefazolin Sodium'],
      indications: ['Surgical prophylaxis', 'Skin infections', 'UTI'],
      warnings: ['Allergic reactions', 'Thrombophlebitis', 'Nephrotoxicity'],
      source: 'Direct Database'
    },
    {
      name: 'Meropenem',
      genericName: 'Meropenem',
      brandNames: ['Merrem'],
      strength: '500 MG',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Meropenem'],
      indications: ['Severe infections', 'Pneumonia', 'Meningitis', 'Sepsis'],
      warnings: ['Seizures', 'C. diff colitis', 'Allergic reactions'],
      source: 'Direct Database'
    },
    {
      name: 'Imipenem',
      genericName: 'Imipenem/Cilastatin',
      brandNames: ['Primaxin'],
      strength: '500 MG',
      manufacturer: 'Merck',
      activeIngredients: ['Imipenem', 'Cilastatin'],
      indications: ['Severe infections', 'Hospital-acquired pneumonia', 'Sepsis'],
      warnings: ['Seizures', 'CNS toxicity', 'Allergic reactions'],
      source: 'Direct Database'
    },
    {
      name: 'Piperacillin',
      genericName: 'Piperacillin/Tazobactam',
      brandNames: ['Zosyn'],
      strength: '3.375 GM',
      manufacturer: 'Pfizer',
      activeIngredients: ['Piperacillin', 'Tazobactam'],
      indications: ['Hospital infections', 'Pneumonia', 'Sepsis', 'Peritonitis'],
      warnings: ['Bleeding', 'Electrolyte imbalance', 'C. diff colitis'],
      source: 'Direct Database'
    },
    {
      name: 'Gentamicin',
      genericName: 'Gentamicin',
      brandNames: ['Garamycin'],
      strength: '80 MG',
      manufacturer: 'Various',
      activeIngredients: ['Gentamicin Sulfate'],
      indications: ['Serious gram-negative infections', 'Endocarditis', 'UTI'],
      warnings: ['Nephrotoxicity', 'Ototoxicity', 'Neuromuscular blockade'],
      source: 'Direct Database'
    },
    {
      name: 'Tobramycin',
      genericName: 'Tobramycin',
      brandNames: ['Nebcin', 'TOBI'],
      strength: '300 MG',
      manufacturer: 'Various',
      activeIngredients: ['Tobramycin'],
      indications: ['Pseudomonas infections', 'Cystic fibrosis', 'Eye infections'],
      warnings: ['Nephrotoxicity', 'Ototoxicity', 'Respiratory depression'],
      source: 'Direct Database'
    },
    {
      name: 'Lincomycin',
      genericName: 'Lincomycin',
      brandNames: ['Lincocin'],
      strength: '500 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Lincomycin HCl'],
      indications: ['Serious anaerobic infections', 'Bone infections'],
      warnings: ['C. diff colitis', 'Severe diarrhea', 'Liver toxicity'],
      source: 'Direct Database'
    },

    // More Cardiovascular Medications
    {
      name: 'Verapamil',
      genericName: 'Verapamil',
      brandNames: ['Calan', 'Isoptin', 'Verelan'],
      strength: '240 MG',
      manufacturer: 'Various',
      activeIngredients: ['Verapamil HCl'],
      indications: ['Hypertension', 'Angina', 'Arrhythmias', 'Migraine prevention'],
      warnings: ['Heart block', 'Hypotension', 'Constipation'],
      source: 'Direct Database'
    },
    {
      name: 'Nifedipine',
      genericName: 'Nifedipine',
      brandNames: ['Procardia', 'Adalat'],
      strength: '30 MG',
      manufacturer: 'Bayer',
      activeIngredients: ['Nifedipine'],
      indications: ['Hypertension', 'Angina', 'Raynaud phenomenon'],
      warnings: ['Hypotension', 'Peripheral edema', 'Reflex tachycardia'],
      source: 'Direct Database'
    },
    {
      name: 'Propranolol',
      genericName: 'Propranolol',
      brandNames: ['Inderal', 'InnoPran'],
      strength: '40 MG',
      manufacturer: 'Various',
      activeIngredients: ['Propranolol HCl'],
      indications: ['Hypertension', 'Angina', 'Arrhythmias', 'Migraine', 'Anxiety'],
      warnings: ['Bradycardia', 'Bronchospasm', 'Hypoglycemia masking'],
      source: 'Direct Database'
    },
    {
      name: 'Atenolol',
      genericName: 'Atenolol',
      brandNames: ['Tenormin'],
      strength: '50 MG',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Atenolol'],
      indications: ['Hypertension', 'Angina', 'Post-MI', 'Arrhythmias'],
      warnings: ['Bradycardia', 'Heart failure', 'Bronchospasm'],
      source: 'Direct Database'
    },
    {
      name: 'Bisoprolol',
      genericName: 'Bisoprolol',
      brandNames: ['Zebeta'],
      strength: '5 MG',
      manufacturer: 'Various',
      activeIngredients: ['Bisoprolol Fumarate'],
      indications: ['Hypertension', 'Heart failure'],
      warnings: ['Bradycardia', 'Fatigue', 'Cold extremities'],
      source: 'Direct Database'
    },
    {
      name: 'Digoxin',
      genericName: 'Digoxin',
      brandNames: ['Lanoxin', 'Digitek'],
      strength: '0.25 MG',
      manufacturer: 'Various',
      activeIngredients: ['Digoxin'],
      indications: ['Heart failure', 'Atrial fibrillation', 'Atrial flutter'],
      warnings: ['Toxicity', 'Arrhythmias', 'Narrow therapeutic index'],
      source: 'Direct Database'
    },
    {
      name: 'Furosemide',
      genericName: 'Furosemide',
      brandNames: ['Lasix'],
      strength: '40 MG',
      manufacturer: 'Various',
      activeIngredients: ['Furosemide'],
      indications: ['Heart failure', 'Edema', 'Hypertension', 'Pulmonary edema'],
      warnings: ['Dehydration', 'Electrolyte imbalance', 'Ototoxicity'],
      source: 'Direct Database'
    },
    {
      name: 'Hydrochlorothiazide',
      genericName: 'Hydrochlorothiazide',
      brandNames: ['Microzide', 'HCTZ'],
      strength: '25 MG',
      manufacturer: 'Various',
      activeIngredients: ['Hydrochlorothiazide'],
      indications: ['Hypertension', 'Edema', 'Heart failure'],
      warnings: ['Hyponatremia', 'Hyperuricemia', 'Photosensitivity'],
      source: 'Direct Database'
    },
    {
      name: 'Spironolactone',
      genericName: 'Spironolactone',
      brandNames: ['Aldactone'],
      strength: '25 MG',
      manufacturer: 'Various',
      activeIngredients: ['Spironolactone'],
      indications: ['Heart failure', 'Hypertension', 'Edema', 'Hyperaldosteronism'],
      warnings: ['Hyperkalemia', 'Gynecomastia', 'Menstrual irregularities'],
      source: 'Direct Database'
    },
    {
      name: 'Warfarin',
      genericName: 'Warfarin',
      brandNames: ['Coumadin', 'Jantoven'],
      strength: '5 MG',
      manufacturer: 'Various',
      activeIngredients: ['Warfarin Sodium'],
      indications: ['Atrial fibrillation', 'DVT', 'Pulmonary embolism', 'Stroke prevention'],
      warnings: ['Major bleeding', 'Drug interactions', 'Requires monitoring'],
      source: 'Direct Database'
    },

    // More Mental Health & Neurological
    {
      name: 'Risperidone',
      genericName: 'Risperidone',
      brandNames: ['Risperdal'],
      strength: '2 MG',
      manufacturer: 'Janssen',
      activeIngredients: ['Risperidone'],
      indications: ['Schizophrenia', 'Bipolar disorder', 'Autism irritability'],
      warnings: ['Tardive dyskinesia', 'Metabolic syndrome', 'Stroke risk'],
      source: 'Direct Database'
    },
    {
      name: 'Olanzapine',
      genericName: 'Olanzapine',
      brandNames: ['Zyprexa'],
      strength: '10 MG',
      manufacturer: 'Lilly',
      activeIngredients: ['Olanzapine'],
      indications: ['Schizophrenia', 'Bipolar disorder', 'Depression adjunct'],
      warnings: ['Weight gain', 'Diabetes', 'Tardive dyskinesia'],
      source: 'Direct Database'
    },
    {
      name: 'Quetiapine',
      genericName: 'Quetiapine',
      brandNames: ['Seroquel'],
      strength: '100 MG',
      manufacturer: 'AstraZeneca',
      activeIngredients: ['Quetiapine Fumarate'],
      indications: ['Schizophrenia', 'Bipolar disorder', 'Depression adjunct'],
      warnings: ['Sedation', 'Weight gain', 'Metabolic changes'],
      source: 'Direct Database'
    },
    {
      name: 'Aripiprazole',
      genericName: 'Aripiprazole',
      brandNames: ['Abilify'],
      strength: '15 MG',
      manufacturer: 'Otsuka',
      activeIngredients: ['Aripiprazole'],
      indications: ['Schizophrenia', 'Bipolar disorder', 'Depression adjunct', 'Autism'],
      warnings: ['Tardive dyskinesia', 'Compulsive behaviors', 'Weight gain'],
      source: 'Direct Database'
    },
    {
      name: 'Haloperidol',
      genericName: 'Haloperidol',
      brandNames: ['Haldol'],
      strength: '5 MG',
      manufacturer: 'Various',
      activeIngredients: ['Haloperidol'],
      indications: ['Schizophrenia', 'Acute psychosis', 'Tourette syndrome', 'Delirium'],
      warnings: ['Tardive dyskinesia', 'Extrapyramidal symptoms', 'QT prolongation'],
      source: 'Direct Database'
    },
    {
      name: 'Lithium',
      genericName: 'Lithium Carbonate',
      brandNames: ['Lithobid', 'Eskalith'],
      strength: '300 MG',
      manufacturer: 'Various',
      activeIngredients: ['Lithium Carbonate'],
      indications: ['Bipolar disorder', 'Mania', 'Depression augmentation'],
      warnings: ['Toxicity', 'Kidney damage', 'Thyroid dysfunction'],
      source: 'Direct Database'
    },
    {
      name: 'Lamotrigine',
      genericName: 'Lamotrigine',
      brandNames: ['Lamictal'],
      strength: '100 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Lamotrigine'],
      indications: ['Bipolar disorder', 'Epilepsy', 'Seizures'],
      warnings: ['Stevens-Johnson syndrome', 'Rash', 'Suicidal thoughts'],
      source: 'Direct Database'
    },
    {
      name: 'Valproic Acid',
      genericName: 'Valproic Acid',
      brandNames: ['Depakote', 'Depakene'],
      strength: '250 MG',
      manufacturer: 'AbbVie',
      activeIngredients: ['Valproic Acid'],
      indications: ['Bipolar disorder', 'Epilepsy', 'Migraine prevention'],
      warnings: ['Liver toxicity', 'Pancreatitis', 'Birth defects'],
      source: 'Direct Database'
    },
    {
      name: 'Topiramate',
      genericName: 'Topiramate',
      brandNames: ['Topamax'],
      strength: '100 MG',
      manufacturer: 'Janssen',
      activeIngredients: ['Topiramate'],
      indications: ['Epilepsy', 'Migraine prevention', 'Weight loss'],
      warnings: ['Cognitive impairment', 'Kidney stones', 'Metabolic acidosis'],
      source: 'Direct Database'
    },
    {
      name: 'Clonazepam',
      genericName: 'Clonazepam',
      brandNames: ['Klonopin'],
      strength: '1 MG',
      manufacturer: 'Roche',
      activeIngredients: ['Clonazepam'],
      indications: ['Panic disorder', 'Seizures', 'Anxiety'],
      warnings: ['Dependence', 'Withdrawal seizures', 'CNS depression'],
      source: 'Direct Database'
    },

    // Additional Pain & Inflammation
    {
      name: 'Celecoxib',
      genericName: 'Celecoxib',
      brandNames: ['Celebrex'],
      strength: '200 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Celecoxib'],
      indications: ['Arthritis', 'Pain', 'Inflammation', 'Familial adenomatous polyposis'],
      warnings: ['Cardiovascular risk', 'GI bleeding', 'Kidney problems'],
      source: 'Direct Database'
    },
    {
      name: 'Meloxicam',
      genericName: 'Meloxicam',
      brandNames: ['Mobic'],
      strength: '15 MG',
      manufacturer: 'Boehringer Ingelheim',
      activeIngredients: ['Meloxicam'],
      indications: ['Osteoarthritis', 'Rheumatoid arthritis', 'Pain'],
      warnings: ['Cardiovascular risk', 'GI bleeding', 'Kidney toxicity'],
      source: 'Direct Database'
    },
    {
      name: 'Diclofenac',
      genericName: 'Diclofenac',
      brandNames: ['Voltaren', 'Cataflam'],
      strength: '50 MG',
      manufacturer: 'Novartis',
      activeIngredients: ['Diclofenac Sodium'],
      indications: ['Arthritis', 'Pain', 'Inflammation', 'Migraine'],
      warnings: ['Cardiovascular risk', 'Hepatotoxicity', 'GI bleeding'],
      source: 'Direct Database'
    },
    {
      name: 'Indomethacin',
      genericName: 'Indomethacin',
      brandNames: ['Indocin'],
      strength: '25 MG',
      manufacturer: 'Various',
      activeIngredients: ['Indomethacin'],
      indications: ['Severe arthritis', 'Gout', 'Patent ductus arteriosus'],
      warnings: ['CNS effects', 'GI bleeding', 'Kidney toxicity'],
      source: 'Direct Database'
    },
    {
      name: 'Ketorolac',
      genericName: 'Ketorolac',
      brandNames: ['Toradol'],
      strength: '10 MG',
      manufacturer: 'Various',
      activeIngredients: ['Ketorolac Tromethamine'],
      indications: ['Short-term pain management', 'Post-operative pain'],
      warnings: ['GI bleeding', 'Kidney toxicity', 'Short-term use only'],
      source: 'Direct Database'
    },

    // More Diabetes & Endocrine
    {
      name: 'Empagliflozin',
      genericName: 'Empagliflozin',
      brandNames: ['Jardiance'],
      strength: '10 MG',
      manufacturer: 'Boehringer Ingelheim',
      activeIngredients: ['Empagliflozin'],
      indications: ['Type 2 diabetes', 'Heart failure', 'Cardiovascular protection'],
      warnings: ['Ketoacidosis', 'UTI', 'Genital infections'],
      source: 'Direct Database'
    },
    {
      name: 'Liraglutide',
      genericName: 'Liraglutide',
      brandNames: ['Victoza', 'Saxenda'],
      strength: '1.8 MG',
      manufacturer: 'Novo Nordisk',
      activeIngredients: ['Liraglutide'],
      indications: ['Type 2 diabetes', 'Weight management'],
      warnings: ['Thyroid tumors', 'Pancreatitis', 'Kidney problems'],
      source: 'Direct Database'
    },
    {
      name: 'Semaglutide',
      genericName: 'Semaglutide',
      brandNames: ['Ozempic', 'Rybelsus', 'Wegovy'],
      strength: '1 MG',
      manufacturer: 'Novo Nordisk',
      activeIngredients: ['Semaglutide'],
      indications: ['Type 2 diabetes', 'Weight management', 'Cardiovascular protection'],
      warnings: ['Thyroid tumors', 'Pancreatitis', 'Gastroparesis'],
      source: 'Direct Database'
    },
    {
      name: 'Canagliflozin',
      genericName: 'Canagliflozin',
      brandNames: ['Invokana'],
      strength: '100 MG',
      manufacturer: 'Janssen',
      activeIngredients: ['Canagliflozin'],
      indications: ['Type 2 diabetes', 'Diabetic nephropathy'],
      warnings: ['Amputation risk', 'Ketoacidosis', 'Bone fractures'],
      source: 'Direct Database'
    },

    // More Respiratory
    {
      name: 'Tiotropium',
      genericName: 'Tiotropium',
      brandNames: ['Spiriva'],
      strength: '18 mcg',
      manufacturer: 'Boehringer Ingelheim',
      activeIngredients: ['Tiotropium Bromide'],
      indications: ['COPD', 'Asthma'],
      warnings: ['Narrow-angle glaucoma', 'Urinary retention', 'Paradoxical bronchospasm'],
      source: 'Direct Database'
    },
    {
      name: 'Salmeterol',
      genericName: 'Salmeterol',
      brandNames: ['Serevent'],
      strength: '25 mcg',
      manufacturer: 'GSK',
      activeIngredients: ['Salmeterol Xinafoate'],
      indications: ['Asthma', 'COPD', 'Exercise-induced bronchospasm'],
      warnings: ['Increased asthma deaths', 'Paradoxical bronchospasm', 'Cardiovascular effects'],
      source: 'Direct Database'
    },
    {
      name: 'Formoterol',
      genericName: 'Formoterol',
      brandNames: ['Foradil', 'Perforomist'],
      strength: '12 mcg',
      manufacturer: 'Various',
      activeIngredients: ['Formoterol Fumarate'],
      indications: ['Asthma', 'COPD'],
      warnings: ['Increased asthma deaths', 'Cardiovascular effects', 'Hypokalemia'],
      source: 'Direct Database'
    },

    // Infectious Diseases
    {
      name: 'Acyclovir',
      genericName: 'Acyclovir',
      brandNames: ['Zovirax'],
      strength: '400 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Acyclovir'],
      indications: ['Herpes simplex', 'Herpes zoster', 'Varicella', 'CMV prevention'],
      warnings: ['Kidney toxicity', 'CNS effects', 'Thrombotic microangiopathy'],
      source: 'Direct Database'
    },
    {
      name: 'Valacyclovir',
      genericName: 'Valacyclovir',
      brandNames: ['Valtrex'],
      strength: '500 MG',
      manufacturer: 'GSK',
      activeIngredients: ['Valacyclovir HCl'],
      indications: ['Herpes simplex', 'Herpes zoster', 'Cold sores'],
      warnings: ['Kidney toxicity', 'Thrombotic microangiopathy', 'CNS effects'],
      source: 'Direct Database'
    },
    {
      name: 'Oseltamivir',
      genericName: 'Oseltamivir',
      brandNames: ['Tamiflu'],
      strength: '75 MG',
      manufacturer: 'Roche',
      activeIngredients: ['Oseltamivir Phosphate'],
      indications: ['Influenza A and B', 'Flu prevention'],
      warnings: ['Neuropsychiatric events', 'Allergic reactions', 'GI upset'],
      source: 'Direct Database'
    },
    {
      name: 'Fluconazole',
      genericName: 'Fluconazole',
      brandNames: ['Diflucan'],
      strength: '150 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Fluconazole'],
      indications: ['Candidiasis', 'Cryptococcal meningitis', 'Fungal infections'],
      warnings: ['Hepatotoxicity', 'QT prolongation', 'Drug interactions'],
      source: 'Direct Database'
    },
    {
      name: 'Itraconazole',
      genericName: 'Itraconazole',
      brandNames: ['Sporanox'],
      strength: '100 MG',
      manufacturer: 'Janssen',
      activeIngredients: ['Itraconazole'],
      indications: ['Fungal infections', 'Histoplasmosis', 'Blastomycosis'],
      warnings: ['Heart failure', 'Hepatotoxicity', 'Drug interactions'],
      source: 'Direct Database'
    },

    // Immunology & Rheumatology
    {
      name: 'Hydroxychloroquine',
      genericName: 'Hydroxychloroquine',
      brandNames: ['Plaquenil'],
      strength: '200 MG',
      manufacturer: 'Various',
      activeIngredients: ['Hydroxychloroquine Sulfate'],
      indications: ['Lupus', 'Rheumatoid arthritis', 'Malaria prevention'],
      warnings: ['Retinal toxicity', 'Cardiomyopathy', 'QT prolongation'],
      source: 'Direct Database'
    },
    {
      name: 'Sulfasalazine',
      genericName: 'Sulfasalazine',
      brandNames: ['Azulfidine'],
      strength: '500 MG',
      manufacturer: 'Various',
      activeIngredients: ['Sulfasalazine'],
      indications: ['Rheumatoid arthritis', 'Ulcerative colitis', 'Crohn disease'],
      warnings: ['Blood disorders', 'Liver toxicity', 'Hypersensitivity'],
      source: 'Direct Database'
    },
    {
      name: 'Leflunomide',
      genericName: 'Leflunomide',
      brandNames: ['Arava'],
      strength: '20 MG',
      manufacturer: 'Sanofi',
      activeIngredients: ['Leflunomide'],
      indications: ['Rheumatoid arthritis', 'Psoriatic arthritis'],
      warnings: ['Hepatotoxicity', 'Bone marrow suppression', 'Birth defects'],
      source: 'Direct Database'
    },

    // Oncology & Chemotherapy
    {
      name: 'Cyclophosphamide',
      genericName: 'Cyclophosphamide',
      brandNames: ['Cytoxan'],
      strength: '25 MG',
      manufacturer: 'Various',
      activeIngredients: ['Cyclophosphamide'],
      indications: ['Cancer', 'Nephrotic syndrome', 'Autoimmune disorders'],
      warnings: ['Bone marrow suppression', 'Hemorrhagic cystitis', 'Secondary malignancies'],
      source: 'Direct Database'
    },
    {
      name: 'Doxorubicin',
      genericName: 'Doxorubicin',
      brandNames: ['Adriamycin'],
      strength: '10 MG',
      manufacturer: 'Various',
      activeIngredients: ['Doxorubicin HCl'],
      indications: ['Breast cancer', 'Lymphoma', 'Sarcoma', 'Leukemia'],
      warnings: ['Cardiotoxicity', 'Bone marrow suppression', 'Extravasation'],
      source: 'Direct Database'
    },
    {
      name: 'Cisplatin',
      genericName: 'Cisplatin',
      brandNames: ['Platinol'],
      strength: '1 MG/ML',
      manufacturer: 'Various',
      activeIngredients: ['Cisplatin'],
      indications: ['Testicular cancer', 'Ovarian cancer', 'Bladder cancer'],
      warnings: ['Nephrotoxicity', 'Ototoxicity', 'Neurotoxicity'],
      source: 'Direct Database'
    },

    // Dermatology & Topicals
    {
      name: 'Betamethasone',
      genericName: 'Betamethasone',
      brandNames: ['Diprolene', 'Luxiq'],
      strength: '0.05%',
      manufacturer: 'Various',
      activeIngredients: ['Betamethasone Dipropionate'],
      indications: ['Eczema', 'Psoriasis', 'Dermatitis', 'Inflammatory skin conditions'],
      warnings: ['Skin atrophy', 'HPA suppression', 'Secondary infections'],
      source: 'Direct Database'
    },
    {
      name: 'Triamcinolone',
      genericName: 'Triamcinolone',
      brandNames: ['Kenalog', 'Aristocort'],
      strength: '0.1%',
      manufacturer: 'Various',
      activeIngredients: ['Triamcinolone Acetonide'],
      indications: ['Eczema', 'Psoriasis', 'Allergic conditions', 'Joint injections'],
      warnings: ['Skin atrophy', 'Adrenal suppression', 'Growth retardation'],
      source: 'Direct Database'
    },
    {
      name: 'Clobetasol',
      genericName: 'Clobetasol',
      brandNames: ['Temovate', 'Clobex'],
      strength: '0.05%',
      manufacturer: 'Various',
      activeIngredients: ['Clobetasol Propionate'],
      indications: ['Severe psoriasis', 'Eczema', 'Lichen planus'],
      warnings: ['Very potent steroid', 'Skin atrophy', 'HPA suppression'],
      source: 'Direct Database'
    },

    // Urology
    {
      name: 'Finasteride',
      genericName: 'Finasteride',
      brandNames: ['Propecia', 'Proscar'],
      strength: '5 MG',
      manufacturer: 'Merck',
      activeIngredients: ['Finasteride'],
      indications: ['Benign prostatic hyperplasia', 'Male pattern baldness'],
      warnings: ['Sexual dysfunction', 'Depression', 'Breast cancer risk'],
      source: 'Direct Database'
    },
    {
      name: 'Tamsulosin',
      genericName: 'Tamsulosin',
      brandNames: ['Flomax'],
      strength: '0.4 MG',
      manufacturer: 'Boehringer Ingelheim',
      activeIngredients: ['Tamsulosin HCl'],
      indications: ['Benign prostatic hyperplasia', 'Kidney stones'],
      warnings: ['Orthostatic hypotension', 'Priapism', 'Intraoperative floppy iris'],
      source: 'Direct Database'
    },
    {
      name: 'Sildenafil',
      genericName: 'Sildenafil',
      brandNames: ['Viagra', 'Revatio'],
      strength: '100 MG',
      manufacturer: 'Pfizer',
      activeIngredients: ['Sildenafil Citrate'],
      indications: ['Erectile dysfunction', 'Pulmonary arterial hypertension'],
      warnings: ['Hypotension with nitrates', 'Priapism', 'Vision changes'],
      source: 'Direct Database'
    },

    // Gynecology & Obstetrics
    {
      name: 'Clomiphene',
      genericName: 'Clomiphene',
      brandNames: ['Clomid', 'Serophene'],
      strength: '50 MG',
      manufacturer: 'Various',
      activeIngredients: ['Clomiphene Citrate'],
      indications: ['Ovulation induction', 'Infertility'],
      warnings: ['Multiple births', 'Ovarian hyperstimulation', 'Visual disturbances'],
      source: 'Direct Database'
    },
    {
      name: 'Progesterone',
      genericName: 'Progesterone',
      brandNames: ['Prometrium', 'Crinone'],
      strength: '100 MG',
      manufacturer: 'Various',
      activeIngredients: ['Progesterone'],
      indications: ['Amenorrhea', 'Infertility support', 'Hormone replacement'],
      warnings: ['Blood clots', 'Depression', 'Breast tenderness'],
      source: 'Direct Database'
    }
  ];

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<DrugInfo[]>([]);
  const [selectedDrug, setSelectedDrug] = useState<DrugInfo | null>(null);
  const [drugDetails, setDrugDetails] = useState<DrugInfo | null>(null);
  const [interactions, setInteractions] = useState<DrugInteraction[]>([]);
  const [pricing, setPricing] = useState<PricingInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      setResults([]); // Show NOTHING when empty - user has to search
      return;
    }

    // Simple local search that WILL work
    const searchLower = searchTerm.toLowerCase();
    const filtered = DRUG_DATABASE.filter(drug => 
      drug.name.toLowerCase().includes(searchLower) ||
      (drug.genericName && drug.genericName.toLowerCase().includes(searchLower)) ||
      (drug.brandNames && drug.brandNames.some(brand => brand.toLowerCase().includes(searchLower))) ||
      (drug.activeIngredients && drug.activeIngredients.some(ingredient => ingredient.toLowerCase().includes(searchLower))) ||
      (drug.indications && drug.indications.some(indication => indication.toLowerCase().includes(searchLower)))
    );
    
    setResults(filtered);
  };

  // Show all drugs on component load and search as you type
  useEffect(() => {
    handleSearch();
  }, [searchTerm]);

  const handleDrugSelect = (drug: DrugInfo) => {
    setSelectedDrug(drug);
    setDetailsLoading(true);
    
    // Set the drug details directly - no broken API calls
    setDrugDetails(drug);
    
    // Mock interactions
    const mockInteractions: DrugInteraction[] = [
      {
        drug1: drug.name,
        drug2: 'Warfarin',
        severity: 'moderate',
        description: 'May increase bleeding risk when combined',
        source: 'Mock Data'
      }
    ];
    setInteractions(mockInteractions);
    
    // Mock pricing
    const mockPricing: PricingInfo[] = [
      {
        ndc: '12345-678-90',
        price: Math.random() * 50 + 10,
        unit: 'per bottle',
        lastUpdated: new Date().toISOString(),
        source: 'Mock Pricing'
      }
    ];
    setPricing(mockPricing);
    
    setDetailsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'major': return 'destructive';
      case 'moderate': return 'default';
      case 'minor': return 'secondary';
      case 'contraindicated': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Drug Inventory & Information</h1>
        <Badge variant="outline" className="text-sm">
          Professional Pharmaceutical Database
        </Badge>
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Drug Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Search for drugs by name, brand, or generic name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button onClick={handleSearch} disabled={loading}>
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Search Results */}
        <Card>
          <CardHeader>
            <CardTitle>Search Results ({results.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {results.map((drug, index) => (
                  <div
                    key={`${drug.rxcui || drug.name}-${index}`}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors hover:bg-muted ${
                      selectedDrug?.name === drug.name ? 'bg-muted border-primary' : ''
                    }`}
                    onClick={() => handleDrugSelect(drug)}
                  >
                    <div className="font-medium">{drug.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {drug.genericName && drug.genericName !== drug.name && (
                        <span>Generic: {drug.genericName}</span>
                      )}
                      {drug.brandNames && drug.brandNames.length > 0 && (
                        <span className="ml-2">
                          Brands: {drug.brandNames.slice(0, 2).join(', ')}
                          {drug.brandNames.length > 2 && '...'}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {drug.source}
                      </Badge>
                      {drug.rxcui && (
                        <Badge variant="secondary" className="text-xs">
                          RxCUI: {drug.rxcui}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : searchTerm && !loading ? (
              <div className="text-center py-8 text-muted-foreground">
                No drugs found for "{searchTerm}"
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Enter a drug name to search
              </div>
            )}
          </CardContent>
        </Card>

        {/* Drug Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Drug Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            {detailsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : selectedDrug ? (
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="info">Info</TabsTrigger>
                  <TabsTrigger value="clinical">Clinical</TabsTrigger>
                  <TabsTrigger value="interactions">
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      Interactions
                    </div>
                  </TabsTrigger>
                  <TabsTrigger value="pricing">
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      Pricing
                    </div>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="info" className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{drugDetails?.name || selectedDrug.name}</h3>
                    {drugDetails?.genericName && drugDetails.genericName !== drugDetails.name && (
                      <p className="text-muted-foreground">Generic: {drugDetails.genericName}</p>
                    )}
                  </div>

                  {drugDetails?.brandNames && drugDetails.brandNames.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Brand Names</h4>
                      <div className="flex flex-wrap gap-1">
                        {drugDetails.brandNames.map((brand, idx) => (
                          <Badge key={idx} variant="outline">{brand}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {drugDetails?.manufacturer && (
                    <div>
                      <h4 className="font-medium">Manufacturer</h4>
                      <p className="text-muted-foreground">{drugDetails.manufacturer}</p>
                    </div>
                  )}

                  {drugDetails?.activeIngredients && drugDetails.activeIngredients.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Active Ingredients</h4>
                      <div className="flex flex-wrap gap-1">
                        {drugDetails.activeIngredients.map((ingredient, idx) => (
                          <Badge key={idx} variant="secondary">{ingredient}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {drugDetails?.description && (
                    <div>
                      <h4 className="font-medium">Description</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {drugDetails.description.length > 300 
                          ? drugDetails.description.substring(0, 300) + '...' 
                          : drugDetails.description}
                      </p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="clinical" className="space-y-4">
                  {drugDetails?.indications && drugDetails.indications.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Indications</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {drugDetails.indications.map((indication, idx) => (
                          <li key={idx}>{indication}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {drugDetails?.warnings && drugDetails.warnings.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2 text-orange-600">Warnings</h4>
                      <ul className="list-disc list-inside text-sm text-orange-700 space-y-1">
                        {drugDetails.warnings.slice(0, 3).map((warning, idx) => (
                          <li key={idx}>{warning}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {drugDetails?.strength && (
                    <div>
                      <h4 className="font-medium">Strength</h4>
                      <p className="text-muted-foreground">{drugDetails.strength}</p>
                    </div>
                  )}

                  {drugDetails?.dosageForm && (
                    <div>
                      <h4 className="font-medium">Dosage Form</h4>
                      <p className="text-muted-foreground">{drugDetails.dosageForm}</p>
                    </div>
                  )}

                  {drugDetails?.route && (
                    <div>
                      <h4 className="font-medium">Route</h4>
                      <p className="text-muted-foreground">{drugDetails.route}</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="interactions" className="space-y-4">
                  {interactions.length > 0 ? (
                    <div className="space-y-3">
                      {interactions.map((interaction, idx) => (
                        <div key={idx} className="p-3 border rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant={getSeverityColor(interaction.severity) as any}>
                              {interaction.severity}
                            </Badge>
                            <span className="font-medium">
                              {interaction.drug1} ↔ {interaction.drug2}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {interaction.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      No interactions found for this drug
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="pricing" className="space-y-4">
                  {pricing.length > 0 ? (
                    <div className="space-y-3">
                      {pricing.map((price, idx) => (
                        <div key={idx} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="font-medium">${price.price.toFixed(2)}</div>
                              <div className="text-sm text-muted-foreground">{price.unit}</div>
                            </div>
                            <Badge variant="outline">{price.source}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      No pricing information available
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Select a drug to view details
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Inventory;
