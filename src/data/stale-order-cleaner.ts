// Facts below come from the plugin source at
// https://github.com/AmazingPlugins/stale-order-cleaner-for-woocommerce
// (readme.txt, includes/class-cleaner.php, includes/class-admin.php, assets/admin.js).
export const staleOrderCleaner = {
  name: 'Stale Order Cleaner for WooCommerce',
  shortName: 'Stale Order Cleaner',
  path: '/plugins/stale-order-cleaner-for-woocommerce/',
  source: 'https://github.com/AmazingPlugins/stale-order-cleaner-for-woocommerce',
  status: 'On GitHub',
  version: '1.0.1',
  updated: '2026-12-08',
  description: 'Find old pending, failed, cancelled, draft, and trashed WooCommerce orders by status and age, check how many match with a dry scan, then permanently delete them.',
};

export const staleOrderFAQs = [
  {
    question: 'Which orders does Stale Order Cleaner remove?',
    answer: 'Orders with a Pending Payment, Failed, Cancelled, Draft, or Trashed status, filtered by the minimum age you pick. Completed, processing, and on-hold orders are never included.',
  },
  {
    question: 'Can I undo a deletion?',
    answer: 'No. Orders are force-deleted, not moved to the trash, so they cannot be restored from inside WooCommerce. Take a database backup first.',
  },
  {
    question: 'What does the dry scan show?',
    answer: 'It shows how many orders match your status and age filters, for example "12 orders found". It does not delete anything. The delete button stays disabled until a scan finds at least one matching order.',
  },
  {
    question: 'Does it ask before deleting?',
    answer: 'Yes. After a scan, choosing delete opens a browser confirmation prompt. Nothing is deleted until you confirm.',
  },
  {
    question: 'Which minimum ages can I choose?',
    answer: 'Any age, 7, 14, 30, 60, 90, 180, or 365 days. The default is 30 days.',
  },
  {
    question: 'Will it delete customer accounts?',
    answer: 'No. Deleting an order removes the order record. The customer account stays in place.',
  },
  {
    question: 'Who can use it?',
    answer: 'Users with the WooCommerce manage_woocommerce capability, usually shop managers and administrators. Its scan and delete requests are nonce-protected.',
  },
  {
    question: 'Is there a paid version?',
    answer: 'No. The plugin is free and licensed GPLv2 or later, with no Pro version.',
  },
  {
    question: 'Is it on WordPress.org?',
    answer: 'No. It is available from the GitHub repository. Install it by uploading the plugin folder to wp-content/plugins.',
  },
  {
    question: 'How do I find it after installing?',
    answer: 'Open WooCommerce > Order Cleaner in your admin menu.',
  },
];
