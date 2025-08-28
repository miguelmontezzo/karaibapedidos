import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, Coins } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface KaraibaLayoutProps {
  children: ReactNode;
}

const KaraibaLayout = ({ children }: KaraibaLayoutProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="shadow-md bg-red-700">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between bg-red-700">
          {/* Menu Sanduíche */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="text-white hover:bg-red-600 hover:text-white p-2">
                <Menu className="h-8 w-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-white">
              <SheetHeader className="pb-6">
                <SheetTitle className="text-left text-2xl font-bold text-red-700">Menu</SheetTitle>
              </SheetHeader>
              
              {/* Menu Items */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Categorias</h3>
                  <div className="space-y-1">
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      🍽️ Todos os Pratos
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      🥘 Pratos Principais
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      🥤 Bebidas
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      🍰 Sobremesas
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      🥗 Entradas
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Minha Conta</h3>
                  <div className="space-y-1">
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      👤 Perfil
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      📋 Histórico de Pedidos
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      ⭐ Avaliações
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      🎁 Promoções
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Suporte</h3>
                  <div className="space-y-1">
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      📞 Central de Ajuda
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      💬 Chat Online
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-gray-700 transition-colors">
                      📧 Contato
                    </button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Saldo de Pontos */}
          <div className="flex items-center space-x-2 bg-red-600 rounded-lg px-3 py-2">
            <Coins className="h-5 w-5 text-yellow-300" />
            <div className="text-white">
              <div className="text-xs font-medium">Pontos</div>
              <div className="text-sm font-bold">1,250</div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
};

export default KaraibaLayout;
