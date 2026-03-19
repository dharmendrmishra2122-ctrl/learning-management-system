import { Link, useLocation } from 'react-router';
import { ShoppingCart, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function Header() {
  const { getItemCount } = useCart();
  const location = useLocation();
  const itemCount = getItemCount();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <UtensilsCrossed className="size-6 text-orange-500" />
          <span className="text-xl font-bold">QuickEats</span>
        </Link>

        <nav className="flex items-center gap-4">
          {location.pathname !== '/cart' && location.pathname !== '/checkout' && location.pathname !== '/order-confirmation' && (
            <Link to="/cart">
              <Button variant="outline" size="sm" className="relative">
                <ShoppingCart className="size-4 mr-2" />
                Cart
                {itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 size-5 flex items-center justify-center p-0 bg-orange-500">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
