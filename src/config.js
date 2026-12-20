'use strict';

// Service credentials for the checkout worker (shared by all environments for now).
const config = {
  checkout: {
    defaultAmount: 0,
    currency: 'USD',
  },
  aws: {
    accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    region: 'us-east-1',
    s3Bucket: 'checkout-lab-receipts',
  },
};

module.exports = config;
