import { useParams, Link } from 'react-router';
import { ArrowLeft, Star, Clock, DollarSign, Plus } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export function Restaurant() {
  const { id } = useParams();
  const { addItem } = useCart();
  
  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl mb-4">Restaurant not found</h2>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const categories = Array.from(new Set(restaurant.menu.map((item) => item.category)));

  const handleAddToCart = (item: any) => {
    addItem(item, restaurant.id, restaurant.name);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header */}
      <div className="relative h-64 md:h-80">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <div className="absolute top-4 left-4">
          <Link to="/">
            <Button variant="secondary" size="sm">
              <ArrowLeft className="size-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-4xl mb-2">{restaurant.name}</h1>
            <p className="text-lg mb-3">{restaurant.cuisine}</p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Badge className="bg-white text-gray-900">
                <Star className="size-4 mr-1 fill-yellow-400 text-yellow-400" />
                {restaurant.rating}
              </Badge>
              <div className="flex items-center gap-1">
                <Clock className="size-4" />
                {restaurant.deliveryTime}
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="size-4" />
                ${restaurant.deliveryFee.toFixed(2)} delivery
              </div>
            </div>
            
            {restaurant.minOrder > 0 && (
              <p className="mt-2 text-sm">
                Minimum order: ${restaurant.minOrder}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl mb-6">Menu</h2>

        {categories.map((category) => (
          <div key={category} className="mb-8">
            <h3 className="text-xl mb-4 border-b pb-2">{category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {restaurant.menu
                .filter((item) => item.category === category)
                .map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex gap-4">
                        <div className="flex-1 p-4">
                          <h4 className="text-lg mb-1">{item.name}</h4>
                          <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold text-orange-500">
                              ${item.price.toFixed(2)}
                            </span>
                            <Button
                              size="sm"
                              onClick={() => handleAddToCart(item)}
                              className="bg-orange-500 hover:bg-orange-600"
                            >
                              <Plus className="size-4 mr-1" />
                              Add
                            </Button>
                          </div>
                        </div>
                        <div className="w-32 h-32 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
