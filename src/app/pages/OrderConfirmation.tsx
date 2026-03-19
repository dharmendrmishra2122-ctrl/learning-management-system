import { useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { CheckCircle, Package, Truck, Home as HomeIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';

export function OrderConfirmation() {
  const { orderId } = useParams();
  const { clearCart } = useCart();

  useEffect(() => {
    // Clear cart when order is confirmed
    clearCart();
  }, [clearCart]);

  // Simulate order status (in real app, this would come from backend)
  const orderStatus = {
    current: 1,
    steps: [
      { name: 'Order Placed', icon: CheckCircle, completed: true },
      { name: 'Preparing', icon: Package, completed: false },
      { name: 'Out for Delivery', icon: Truck, completed: false },
      { name: 'Delivered', icon: HomeIcon, completed: false },
    ],
  };

  const progress = (orderStatus.current / (orderStatus.steps.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle className="size-12 text-green-600" />
            </div>
            <h1 className="text-3xl mb-2">Order Confirmed!</h1>
            <p className="text-gray-600 text-lg">
              Your order has been successfully placed
            </p>
          </div>

          {/* Order Details */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Order Number</p>
                  <p className="font-semibold">{orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Order Date</p>
                  <p className="font-semibold">
                    {new Date().toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Estimated Delivery</p>
                  <p className="font-semibold">30-45 minutes</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Delivery Address</p>
                  <p className="font-semibold">Your Address</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Tracking */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Order Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <Progress value={progress} className="h-2" />
              </div>

              <div className="space-y-6">
                {orderStatus.steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === orderStatus.current;
                  const isCompleted = step.completed || index < orderStatus.current;

                  return (
                    <div key={step.name} className="flex items-center gap-4">
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-full ${
                          isCompleted
                            ? 'bg-orange-500 text-white'
                            : isActive
                            ? 'bg-orange-100 text-orange-500'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Icon className="size-6" />
                      </div>
                      <div className="flex-1">
                        <p
                          className={`font-semibold ${
                            isActive || isCompleted ? 'text-gray-900' : 'text-gray-400'
                          }`}
                        >
                          {step.name}
                        </p>
                        {isActive && (
                          <p className="text-sm text-gray-600">In progress...</p>
                        )}
                        {isCompleted && (
                          <p className="text-sm text-green-600">Completed</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button variant="outline" size="lg">
                Continue Shopping
              </Button>
            </Link>
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Track Order
            </Button>
          </div>

          {/* Additional Info */}
          <Card className="mt-6 bg-orange-50 border-orange-200">
            <CardContent className="p-4">
              <p className="text-sm text-center text-gray-700">
                We've sent a confirmation email to your registered email address with order details.
                You can track your order status in real-time.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
