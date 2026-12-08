// Facts below come from the plugin source at
// https://github.com/AmazingPlugins/stale-order-cleaner-for-woocommerce
// (readme.txt, includes/class-cleaner.php, includes/class-admin.php, assets/admin.js).
export const staleOrderCleaner = {
  name: 'Stale Order Cleaner for WooCommerce',
  shortName: 'Stale Order Cleaner',
  path: '/plugins/stale-order-cleaner-for-woocommerce/',
  source: 'https://github.com/AmazingPlugins/stale-order-cleaner-for-woocommerce',
  status: 'On GitHub',
  version: '1.1.1',
  updated: '2026-12-08',
  description: 'Find old pending, failed, cancelled, draft, and trashed WooCommerce orders by status and age, review and export the matches, then move them to the WooCommerce trash or delete them permanently.',
};

export const staleOrderFAQs = [
  {
    question: 'Which orders does Stale Order Cleaner remove?',
    answer: 'Orders with a Pending Payment, Failed, Cancelled, Draft, or Trashed status, filtered by the minimum age you pick. Completed, processing, and on-hold orders are never included.',
  },
  {
    question: 'Can I undo a deletion?',
    answer: 'It depends on the option you pick. "Move to the trash" is the default. It puts Pending Payment, Failed, Cancelled, and Draft orders in the WooCommerce trash, and you can restore them from WooCommerce > Orders > Trash with the Restore bulk action until WooCommerce empties the trash (30 days unless your site sets EMPTY_TRASH_DAYS differently). "Delete permanently" cannot be undone. Orders that are already in the trash can only be deleted permanently. Take a database backup before a permanent delete.',
  },
  {
    question: 'What if the trash is turned off on my site?',
    answer: 'If EMPTY_TRASH_DAYS is set to 0 in wp-config.php, WordPress has no working trash. The plugin then disables the "Move to the trash" option, says why on the screen, and refuses a trash request without changing anything. You can still delete permanently.',
  },
  {
    question: 'What does the scan show?',
    answer: 'It shows how many orders match your status and age filters, for example "12 orders found", and lists them 25 per page: order number, date, status, customer name, and total, each linking to the order. The scan changes nothing. The delete button stays disabled until a scan finds at least one matching order.',
  },
  {
    question: 'Can I export the matching orders?',
    answer: 'Yes. Export CSV downloads the orders your last scan matched: order number, date created, status, total, currency, payment method, and customer name. It leaves out email addresses, phone numbers, and street addresses. Text that starts with =, +, - or @ is saved as plain text so a spreadsheet does not run it as a formula.',
  },
  {
    question: 'Does it ask before deleting?',
    answer: 'Yes. After a scan you choose "Move to the trash" or "Delete permanently", then confirm a browser prompt that says how many orders will be affected. Nothing changes until you confirm.',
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
    answer: 'Users with the WooCommerce manage_woocommerce capability, usually shop managers and administrators. Its scan, list, export, and delete requests are nonce-protected.',
  },
  {
    question: 'Is there a paid version?',
    answer: 'No. The plugin is free and licensed GPLv2 or later, with no Pro version.',
  },
  {
    question: 'Is it on WordPress.org?',
    answer: 'No. It is available from the GitHub repository. Download the ZIP from the latest release and upload it under Plugins > Add New Plugin > Upload Plugin.',
  },
  {
    question: 'How do I find it after installing?',
    answer: 'Open WooCommerce > Order Cleaner in your admin menu.',
  },
];
