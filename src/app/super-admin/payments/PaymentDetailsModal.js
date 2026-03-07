import { FaTimes, FaDownload, FaEnvelope } from "react-icons/fa";
import { PiArrowsClockwiseLight } from "react-icons/pi";

export default function PaymentDetailsModal({ isOpen, onClose, paymentData }) {
  if (!isOpen || !paymentData) return null;

  return (
    <div className="fixed inset-0 z-[70] backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          

          <h2 className="text-xl font-semibold text-gray-900">Payment Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Payment Status */}
          <div className="mb-6">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              paymentData.status === 'Active' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              <div className="w-2 h-2 rounded-full bg-current"></div>
              <span className="font-medium">
                {paymentData.status === 'Active' ? 'Successful' : ' Failed'}
              </span>
            </div>
          </div>

          {/* Transaction Information */}
          <div className="mb-6 shadow-md p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Payment ID</p>
                <p className="font-medium text-gray-900">PAY-{paymentData.name.replace(' ', '').toUpperCase()}-{Math.floor(Math.random() * 1000)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Transaction ID</p>
                <p className="font-medium text-gray-900">TXN{Math.floor(Math.random() * 9000000000) + 1000000000}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Date & Time</p>
                <p className="font-medium text-gray-900">{paymentData.nextDue}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Amount</p>
                <p className="font-medium text-gray-900">{paymentData.installment}</p>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="mb-6 shadow-md p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Customer Name</p>
                <p className="font-medium text-gray-900">{paymentData.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Company</p>
                <p className="font-medium text-gray-900">{paymentData.company}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="font-medium text-gray-900">{paymentData.name.toLowerCase().replace(' ', '.')}@{paymentData.company.toLowerCase().replace(' ', '')}.com</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Phone</p>
                <p className="font-medium text-gray-900">+1 (555) {Math.floor(Math.random() * 900) + 100}-{Math.floor(Math.random() * 9000) + 1000}</p>
              </div>
            </div>
          </div>

          {/* Subscription Details */}
          <div className="mb-6 shadow-md p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Plan Name</p>
                <p className="font-medium text-gray-900">{paymentData.plan}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                <p className="font-medium text-gray-900">Credit Card</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Billing Cycle</p>
                <p className="font-medium text-gray-900">Monthly</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Next Billing Date</p>
                <p className="font-medium text-gray-900">{paymentData.nextDue}</p>
              </div>
            </div>
          </div>

          {/* EMI Payment Details */}
          <div className="mb-6 border-2 border-[#C6D2FF] shadow-md p-5 rounded-xl">
            <div className="flex items-center gap-2">
              <PiArrowsClockwiseLight className="w-5 h-5" />
              <h3 className="text-lg font-semibold text-[#312C85]">EMI Payment Details</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-[#432DD7] mb-1">Total Amount</p>
                <p className="font-medium text-[#312C85]">{paymentData.total}</p>
              </div>
              <div>
                <p className="text-sm text-[#432DD7] mb-1">EMI Tenure</p>
                <p className="font-medium text-[#312C85]">{paymentData.tenure}</p>
              </div>
              <div>
                <p className="text-sm text-[#432DD7] mb-1">Installment Amount</p>
                <p className="font-medium text-[#312C85]">{paymentData.installment}</p>
              </div>
              <div>
                <p className="text-sm text-[#432DD7] mb-1">EMI Status</p>
                <p className="font-medium text-[#312C85]">
                  <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium ${
                    paymentData.status === 'Active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {paymentData.status}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-[#432DD7] mb-1">Installments Paid</p>
                <p className="font-medium text-[#312C85]">{paymentData.paid}</p>
              </div>
              <div>
                <p className="text-sm text-[#432DD7] mb-1">Next Due Date</p>
                <p className="font-medium text-[#312C85]">{paymentData.nextDue}</p>
              </div>
            </div>
            
            {/* Payment Progress */}
            <div className="mt-6">
              <p className="text-sm text-[#432DD7] mb-2">Payment Progress</p>
              <div className="w-full bg-[#C6D2FF] rounded-full h-2.5">
                <div 
                  className="bg-[#4F39F6] h-2.5 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${(parseInt(paymentData.paid.split(' / ')[0]) / parseInt(paymentData.paid.split(' / ')[1])) * 100}%` 
                  }}
                ></div>
              </div>
              <p className="text-sm text-gray-500 mt-1 text-right">
                {Math.round((parseInt(paymentData.paid.split(' / ')[0]) / parseInt(paymentData.paid.split(' / ')[1])) * 100)}%
              </p>
            </div>
          </div>
          {/* Payment Status */}
          <div className="mb-6">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              paymentData.status === 'Active' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              <div className="w-2 h-2 rounded-full bg-current"></div>
              <span className="font-medium">
                {paymentData.status === 'Active' ? 'Payment Successful' : 'Payment Failed'}
              </span>
            </div>
          </div>
        </div>  
        

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 p-6 border-t border-gray-100 w-full">
          <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors w-full">
            <FaDownload size={16} />
            Download Receipt
          </button>
          <button className="flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors w-full">
            <FaEnvelope size={16} />
            Send Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
