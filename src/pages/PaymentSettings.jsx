import React from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { QrCode, UploadCloud, Link as LinkIcon, Save } from 'lucide-react';
import './Payments.css';

const PaymentSettings = () => {
  return (
    <div className="payments-container animate-fade-in">
      <div className="page-header mb-8">
        <h1>Payment Methods & Setup</h1>
        <p>Configure how clients can pay you. These details will appear on your invoices.</p>
      </div>

      <div className="payment-settings-grid">
        <div className="settings-card glass-panel">
          <div className="settings-header">
            <h3>UPI & QR Code Setup</h3>
            <span className="badge-primary">Recommended</span>
          </div>
          <p className="text-muted text-sm mb-6">Upload your UPI QR code so clients can scan and pay instantly in ₹ Rupees.</p>
          
          <div className="qr-upload-area flex-col flex-center mb-6">
            <QrCode size={48} className="text-muted mb-4" />
            <Button variant="secondary" icon={UploadCloud}>Upload QR Code Image</Button>
            <span className="text-xs text-muted mt-2">Supports JPG, PNG (Max 2MB)</span>
          </div>

          <div className="input-wrapper mb-4">
            <label className="input-label">UPI ID / VPA</label>
            <Input placeholder="yourname@upi" />
          </div>
          
          <Button className="w-full" icon={Save}>Save UPI Code</Button>
        </div>

        <div className="settings-card glass-panel">
          <div className="settings-header">
            <h3>Bank Account Details</h3>
          </div>
          <p className="text-muted text-sm mb-6">Add traditional bank transfer details for RTGS / NEFT / IMPS payments.</p>
          
          <div className="flex-col gap-4 mb-6">
            <Input label="Account Name" placeholder="e.g. Pixel Studios" />
            <Input label="Bank Name" placeholder="e.g. HDFC Bank" />
            <Input label="Account Number" placeholder="xxxx xxxx xxxx" />
            <Input label="IFSC Code" placeholder="HDFC0001234" />
          </div>
          
          <Button className="w-full" icon={Save}>Save Bank Details</Button>
        </div>

        <div className="settings-card glass-panel">
          <div className="settings-header">
            <h3>Payment Gateway Links</h3>
          </div>
          <p className="text-muted text-sm mb-6">Add an external payment link (Razorpay, Stripe) to embed in the invoice.</p>
          
          <div className="flex-col gap-4 mb-6">
            <Input label="Gateway Provider" placeholder="e.g. Razorpay Payment Page" />
            <Input label="Payment Link URL" placeholder="https://rzp.io/l/..." icon={LinkIcon} />
          </div>
          
          <Button className="w-full" icon={Save}>Save Gateway Link</Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSettings;
