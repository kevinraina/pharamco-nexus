import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, ShoppingCart, Search } from "lucide-react";
import { addOrder } from "@/lib/dataStore";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// Comprehensive drug database - same as inventory
interface DrugInfo {
  name: string;
  genericName?: string;
  brandNames?: string[];
  strength: string;
  manufacturer: string;
  activeIngredients?: string[];
  indications?: string[];
  warnings?: string[];
  source: string;
}

interface InventoryItem {
  id: string;
  name: string;
  genericName?: string;
  brandNames?: string[];
  strength: string;
  price: number;
  stock: number;
  manufacturer: string;
  activeIngredients?: string[];
  indications?: string[];
  warnings?: string[];
}

// Convert drug database to inventory with pricing and stock
const generateInventory = (): InventoryItem[] => {
  const drugDatabase: DrugInfo[] = [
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

    // Popular medications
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
    }
  ];

  return drugDatabase.map((drug, index) => ({
    id: (index + 1).toString(),
    name: `${drug.name} ${drug.strength}`,
    genericName: drug.genericName,
    brandNames: drug.brandNames,
    strength: drug.strength,
    price: Math.round((Math.random() * 50 + 10) * 100) / 100, // Random price $10-60
    stock: Math.floor(Math.random() * 100) + 10, // Random stock 10-110
    manufacturer: drug.manufacturer,
    activeIngredients: drug.activeIngredients,
    indications: drug.indications,
    warnings: drug.warnings
  }));
};

const inventory = generateInventory();

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const PointOfSale = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.genericName && item.genericName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (item.brandNames && item.brandNames.some(brand => brand.toLowerCase().includes(searchTerm.toLowerCase()))) ||
    (item.indications && item.indications.some(indication => indication.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const addToCart = (product: InventoryItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return prevCart.filter(item => item.id !== productId);
      }
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    // Professional confirmation dialog
    const customerName = prompt("Enter customer name for receipt:");
    if (!customerName) return;

    const paymentMethod = confirm("Payment method:\nOK = Card\nCancel = Cash") ? "Card" : "Cash";

    setIsProcessing(true);
    try {
      // Simulate processing time (realistic for payment processing)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Add order to our data store (with tax included)
      const finalTotal = total * 1.0825; // Include 8.25% tax
      const order = addOrder({
        items: cart.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        total: finalTotal
      });

      // Generate professional receipt
      const receiptItems = cart.map(item => 
        `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
      ).join('\n');

      const receipt = `
PHARMACONEXUS RECEIPT
Order #: ${order.id}
Customer: ${customerName}
Date: ${new Date().toLocaleString()}

ITEMS:
${receiptItems}

SUBTOTAL: $${total.toFixed(2)}
TAX (8.25%): $${(total * 0.0825).toFixed(2)}
TOTAL: $${(total * 1.0825).toFixed(2)}

Payment: ${paymentMethod}
Status: PAID

Thank you for your business!
      `;

      alert(receipt);
      setCart([]);
      navigate("/"); // Go back to dashboard
    } catch (error) {
      alert("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <h1 className="text-3xl font-bold mb-4">Point of Sale</h1>
        <Input
          placeholder="Search for products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mb-4"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredInventory.length === 0 ? (
            <p className="col-span-2 text-center text-muted-foreground">No products found.</p>
          ) : (
            filteredInventory.map((product) => (
              <Card key={product.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{product.name}</h3>
                      {product.brandNames && product.brandNames.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Brands: {product.brandNames.slice(0, 2).join(', ')}
                          {product.brandNames.length > 2 && '...'}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {product.manufacturer}
                      </p>
                    </div>
                    <Badge variant={product.stock > 10 ? "secondary" : "destructive"}>
                      {product.stock} in stock
                    </Badge>
                  </div>
                  <p className="text-lg font-bold text-green-600 mb-3">
                    ${product.price.toFixed(2)}
                  </p>
                  <Button 
                    onClick={() => addToCart(product)}
                    className="w-full"
                    disabled={product.stock === 0}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
      
      <div className="lg:sticky lg:top-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {cart.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">The cart is empty.</p>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-2 border-b">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, stock: 999 })}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="w-20 text-right">
                      <p className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          <CardFooter>
            <div className="w-full space-y-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={clearCart} 
                  variant="outline" 
                  className="flex-1"
                  disabled={cart.length === 0}
                >
                  Clear Cart
                </Button>
                <Button 
                  onClick={handleCheckout}
                  className="flex-1"
                  disabled={cart.length === 0 || isProcessing}
                >
                  {isProcessing ? "Processing..." : "Checkout"}
                </Button>
              </div>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default PointOfSale;