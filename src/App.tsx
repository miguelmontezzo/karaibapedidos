import KaraibaLayout from "@/template/Layout";
import DeliveryApp from "@/template/DeliveryApp";
import { Toaster } from "@/components/ui/toaster";

const App = () => (
  <KaraibaLayout>
    <DeliveryApp />
    <Toaster />
  </KaraibaLayout>
);

export default App;
