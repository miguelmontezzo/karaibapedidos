import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Star, Clock, MapPin, Plus, Minus, X, Search, Filter, Leaf, Wheat, Zap, Check } from "lucide-react";
import { categories, menuItems, restaurantInfo, type Category, type MenuItem } from "@/data/deliveryData";
import { useToast } from "@/hooks/use-toast";
import karaibaLogo from "@/assets/karaiba-logo-original.png";

interface CartItem extends MenuItem {
  quantity: number;
}

const DeliveryApp = () => {
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    vegetarian: false,
    glutenFree: false,
    popular: false
  });
  const { toast } = useToast();

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === "todos" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVegetarian = !filters.vegetarian || item.vegetarian;
    const matchesGlutenFree = !filters.glutenFree || item.glutenFree;
    const matchesPopular = !filters.popular || item.popular;
    
    return matchesCategory && matchesSearch && matchesVegetarian && matchesGlutenFree && matchesPopular;
  });

  const addToCart = (item: MenuItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        const newCart = prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
        
        toast({
          title: "Quantidade atualizada!",
          description: `${item.name} - Quantidade: ${existingItem.quantity + 1}`,
          action: <Check className="w-4 h-4" />,
        });
        
        return newCart;
      }
      
      toast({
        title: "Item adicionado!",
        description: `${item.name} foi adicionado ao carrinho`,
        action: <Check className="w-4 h-4" />,
      });
      
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    const item = cart.find(cartItem => cartItem.id === itemId);
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
    
    if (item) {
      toast({
        title: "Item removido!",
        description: `${item.name} foi removido do carrinho`,
      });
    }
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const toggleFilter = (filterKey: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [filterKey]: !prev[filterKey] }));
  };

  const clearFilters = () => {
    setFilters({
      vegetarian: false,
      glutenFree: false,
      popular: false
    });
    setSelectedCategory("todos");
    setSearchTerm("");
  };

  const hasActiveFilters = filters.vegetarian || filters.glutenFree || filters.popular || selectedCategory !== "todos" || searchTerm;

  return (
    <div className="max-w-6xl mx-auto pb-24">
      {/* Hero Section */}
      <div className="relative mb-8 rounded-2xl overflow-hidden bg-gradient-to-r from-red-700 to-red-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative p-8 text-center">
          {/* Logo como foto de perfil */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-white p-2 shadow-lg">
              <img 
                src={karaibaLogo} 
                alt="Karaíba" 
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{restaurantInfo.name}</h1>
          <p className="text-xl mb-4">{restaurantInfo.description}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{restaurantInfo.deliveryTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-300" />
              <span>{restaurantInfo.rating} ({restaurantInfo.reviewCount.toLocaleString()} avaliações)</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>{restaurantInfo.deliveryFee}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Buscar pratos, bebidas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-3 text-base"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 justify-center items-center">
          <Button
            variant={filters.vegetarian ? "default" : "outline"}
            size="sm"
            onClick={() => toggleFilter("vegetarian")}
            className="flex items-center space-x-2"
          >
            <Leaf className="w-4 h-4" />
            <span>Vegetariano</span>
          </Button>
          <Button
            variant={filters.glutenFree ? "default" : "outline"}
            size="sm"
            onClick={() => toggleFilter("glutenFree")}
            className="flex items-center space-x-2"
          >
            <Wheat className="w-4 h-4" />
            <span>Sem Glúten</span>
          </Button>
          <Button
            variant={filters.popular ? "default" : "outline"}
            size="sm"
            onClick={() => toggleFilter("popular")}
            className="flex items-center space-x-2"
          >
            <Zap className="w-4 h-4" />
            <span>Populares</span>
          </Button>
          
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Limpar Filtros
            </Button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Categorias</h2>
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors flex-shrink-0 ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span className="font-medium">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Items */}
      {selectedCategory === "todos" && searchTerm === "" && !filters.vegetarian && !filters.glutenFree && !filters.popular && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Mais Populares</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.filter(item => item.popular).map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedItem(item)}>
                <div className="relative">
                  <div className="aspect-video bg-muted flex items-center justify-center">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {item.popular && (
                    <Badge className="absolute top-2 left-2 bg-orange-500 text-white">
                      ⭐ Popular
                    </Badge>
                  )}
                  <div className="absolute top-2 right-2 flex flex-col gap-1">
                    {item.vegetarian && (
                      <Badge className="bg-green-500 text-white text-xs">
                        🌱 Veg
                      </Badge>
                    )}
                    {item.glutenFree && (
                      <Badge className="bg-blue-500 text-white text-xs">
                        🌾 Sem Glúten
                      </Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg text-foreground mb-2">{item.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{item.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-primary">
                      R$ {item.price.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-foreground">
            {searchTerm ? `Resultados para "${searchTerm}"` : "Cardápio"}
          </h2>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span>{filteredItems.length} itens</span>
          </div>
        </div>
        
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Nenhum item encontrado</p>
            <p className="text-muted-foreground">Tente ajustar sua busca, categoria ou filtros</p>
            {hasActiveFilters && (
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={clearFilters}
              >
                Limpar Filtros
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => setSelectedItem(item)}>
                <div className="relative">
                  <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {item.popular && (
                    <Badge className="absolute top-2 left-2 bg-orange-500 text-white">
                      ⭐ Popular
                    </Badge>
                  )}
                  <div className="absolute top-2 right-2 flex flex-col gap-1">
                    {item.vegetarian && (
                      <Badge className="bg-green-500 text-white text-xs">
                        🌱 Veg
                      </Badge>
                    )}
                    {item.glutenFree && (
                      <Badge className="bg-blue-500 text-white text-xs">
                        🌾 Sem Glúten
                      </Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg text-foreground">{item.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {item.preparationTime} min
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{item.rating}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold text-primary">
                        R$ {item.price.toFixed(2)}
                      </span>
                      <Button 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(item);
                        }}
                        className="bg-primary hover:bg-primary/90"
                      >
                        Adicionar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-2xl">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedItem.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-muted-foreground">{selectedItem.description}</p>
                
                {/* Special badges */}
                <div className="flex flex-wrap gap-2">
                  {selectedItem.popular && (
                    <Badge className="bg-orange-500 text-white">
                      ⭐ Popular
                    </Badge>
                  )}
                  {selectedItem.vegetarian && (
                    <Badge className="bg-green-500 text-white">
                      🌱 Vegetariano
                    </Badge>
                  )}
                  {selectedItem.glutenFree && (
                    <Badge className="bg-blue-500 text-white">
                      🌾 Sem Glúten
                    </Badge>
                  )}
                </div>
                
                {selectedItem.ingredients && (
                  <div>
                    <h4 className="font-semibold mb-2">Ingredientes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.ingredients.map((ingredient, index) => (
                        <Badge key={index} variant="outline">
                          {ingredient}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{selectedItem.rating}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{selectedItem.preparationTime} min</span>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-primary">
                    R$ {selectedItem.price.toFixed(2)}
                  </span>
                </div>
                
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => {
                    addToCart(selectedItem);
                    setSelectedItem(null);
                  }}
                >
                  Adicionar ao Carrinho
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg p-4 z-50">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCart(true)}
                className="relative"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Ver Carrinho
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
              <div>
                <p className="font-medium">{cartItemCount} item(s) no carrinho</p>
                <p className="text-sm text-muted-foreground">
                  Total: R$ {cartTotal.toFixed(2)}
                </p>
              </div>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              Finalizar Pedido
            </Button>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Seu Carrinho</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {cart.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Seu carrinho está vazio
              </p>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        R$ {item.price.toFixed(2)} x {item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                
                <Separator />
                
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total:</span>
                  <span>R$ {cartTotal.toFixed(2)}</span>
                </div>
                
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Finalizar Pedido
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DeliveryApp; 