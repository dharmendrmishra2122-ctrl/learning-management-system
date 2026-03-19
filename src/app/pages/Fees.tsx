import { useState } from 'react';
import { DollarSign, CreditCard, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { feeRecords } from '../data/lms-data';
import { toast } from 'sonner';

export function Fees() {
  const [selectedFee, setSelectedFee] = useState<any>(null);
  const [paymentAmount, setPaymentAmount] = useState('');

  const handlePayment = () => {
    if (!paymentAmount || parseFloat(paymentAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    toast.success('Payment processed successfully!');
    setSelectedFee(null);
    setPaymentAmount('');
  };

  const totalFees = feeRecords.reduce((sum, f) => sum + f.totalFee, 0);
  const totalPaid = feeRecords.reduce((sum, f) => sum + f.paidAmount, 0);
  const totalDue = totalFees - totalPaid;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Fee Management</h1>
        <p className="text-gray-600">View and manage your fee payments</p>
      </div>

      {/* Fee Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
            <DollarSign className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalFees.toFixed(2)}</div>
            <p className="text-xs text-gray-600 mt-1">All semesters</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Amount Paid</CardTitle>
            <CheckCircle className="size-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalPaid.toFixed(2)}</div>
            <Progress value={(totalPaid / totalFees) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Balance Due</CardTitle>
            <AlertCircle className="size-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">${totalDue.toFixed(2)}</div>
            <p className="text-xs text-gray-600 mt-1">
              {feeRecords.filter(f => f.status !== 'paid').length} pending
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Fee Records */}
      <div className="space-y-4">
        {feeRecords.map((fee) => {
          const balance = fee.totalFee - fee.paidAmount;
          const paymentPercentage = (fee.paidAmount / fee.totalFee) * 100;

          return (
            <Card key={fee.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Semester {fee.semester} Fees</CardTitle>
                  <Badge 
                    variant={
                      fee.status === 'paid' ? 'default' :
                      fee.status === 'overdue' ? 'destructive' :
                      'secondary'
                    }
                  >
                    {fee.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Fee Breakdown */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600">Tuition Fee</p>
                    <p className="font-semibold">${fee.tuitionFee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Library Fee</p>
                    <p className="font-semibold">${fee.libraryFee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Lab Fee</p>
                    <p className="font-semibold">${fee.labFee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="font-semibold text-blue-600">${fee.totalFee}</p>
                  </div>
                </div>

                {/* Payment Status */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Payment Progress</span>
                    <span className="text-sm text-gray-600">
                      ${fee.paidAmount} / ${fee.totalFee}
                    </span>
                  </div>
                  <Progress value={paymentPercentage} className="h-2" />
                </div>

                {/* Due Date & Balance */}
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600">Due Date</p>
                    <p className="font-semibold">{new Date(fee.dueDate).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Balance Due</p>
                    <p className="text-xl font-bold text-orange-600">${balance.toFixed(2)}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {balance > 0 && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="flex-1"
                          onClick={() => setSelectedFee(fee)}
                        >
                          <CreditCard className="size-4 mr-2" />
                          Make Payment
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Make Payment</DialogTitle>
                          <DialogDescription>
                            Semester {fee.semester} - Balance: ${balance.toFixed(2)}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Payment Amount</Label>
                            <Input
                              type="number"
                              value={paymentAmount}
                              onChange={(e) => setPaymentAmount(e.target.value)}
                              placeholder={`Max: ${balance.toFixed(2)}`}
                              max={balance}
                            />
                          </div>

                          <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                            <h4 className="font-semibold text-sm">Payment Details</h4>
                            <div className="space-y-2">
                              <div>
                                <Label>Card Number</Label>
                                <Input placeholder="1234 5678 9012 3456" />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <Label>Expiry</Label>
                                  <Input placeholder="MM/YY" />
                                </div>
                                <div>
                                  <Label>CVV</Label>
                                  <Input placeholder="123" />
                                </div>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full" onClick={handlePayment}>
                            Pay ${paymentAmount || '0.00'}
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                  <Button variant="outline">
                    <Download className="size-4 mr-2" />
                    Receipt
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
