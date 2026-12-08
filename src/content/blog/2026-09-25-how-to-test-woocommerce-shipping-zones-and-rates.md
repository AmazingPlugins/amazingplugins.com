---
title: "Which Shipping Zone Is WooCommerce Matching? Debug a Missing Rate"
description: "Find the shipping zone WooCommerce matches when a rate is missing at checkout: built-in debug mode, zone order, free shipping, and plugins that test a package."
pubDate: 2026-09-25T00:00:00.000Z
updatedDate: 2026-12-08T00:00:00.000Z
author: Harun Ray
tags:
  - WooCommerce
  - Shipping
  - Troubleshooting
seoKeywords:
  - which shipping zone is WooCommerce matching
  - WooCommerce shipping rate missing at checkout
  - WooCommerce shipping debug mode
  - test WooCommerce shipping zones
  - WooCommerce shipping zone order
  - WooCommerce free shipping threshold
seoCategory: woocommerce
gscSubmitted: false
---

A customer enters a valid address, but checkout says no shipping options are available. Another customer gets the national flat rate when they should qualify for local delivery. Both problems can start with the same thing: the wrong shipping zone matched their address.

To see which zone WooCommerce matched, you don't need a plugin. WooCommerce has a built-in shipping debug mode that names the matched zone. It has limits, though, and a plugin can help when you want to try several addresses or packages without building a cart each time. This guide covers both, then walks through the zone, method, and package checks that explain most missing rates.

Write down the result you expect first. Then change one input at a time.

## Start with WooCommerce's built-in debug mode

WooCommerce's [core shipping troubleshooting guide](https://woocommerce.com/document/troubleshooting-core-shipping/) describes a debug mode for the built-in methods: Flat Rate, Free Shipping, and Local Pickup.

1. Go to **WooCommerce > Settings > Shipping > Shipping settings**.
2. Select **Enable debug mode** and save the changes.
3. On the classic Cart page, add a shippable product and enter the test address.
4. Look for the notice that names the matched shipping zone, then confirm the available methods at checkout.

While debug mode is on, WooCommerce bypasses the shipping rate cache, so you aren't looking at a rate saved from an earlier test. The same guide warns that the notice shows on the front end to customers. Turn debug mode off when you finish.

The limit to know about: WooCommerce says not to rely on the notice appearing in the Cart or Checkout blocks, during AJAX updates, or on the classic Checkout page. If your store uses the block checkout, you may not see it. It also needs a real cart with a shippable product each time you change the address.

## Three ways to see the matched zone

### WooCommerce's built-in debug mode

- **What it is:** a WooCommerce setting, free, with nothing to install.
- **How you use it:** load the classic Cart page with a shippable product and the test address.
- **What it shows:** a notice naming the matched zone.
- **Limits:** not reliable in the Cart and Checkout blocks, and it needs a cart each time you change the address. It's a setting you turn on and off, and customers can see its notice while it's on.

### Shipping Doctor for WooCommerce

- **What it is:** a free plugin by tinywebtools on WordPress.org.
- **How you use it:** a shipping health check, plus an address test.
- **What it shows, according to its listing:** likely zone and Free Shipping problems, and the zone and built-in methods an address returns.
- **Limits, according to its listing:** it's read-only and covers the built-in methods.

### Shipping Rules Tester

- **What it is:** our own free plugin on WordPress.org.
- **How you use it:** enter a destination and a sample package in WooCommerce admin.
- **What it shows:** the matched zone, calculated flat rate, free shipping and local pickup results, and why a method was skipped.
- **Limits:** it's read-only and saves nothing. It doesn't simulate coupons, customer roles, subscriptions, live-cart state, or carrier rates.

We make Shipping Rules Tester, so weigh that. The Shipping Doctor details come from its [WordPress.org listing](https://wordpress.org/plugins/shipping-doctor-for-woocommerce/); we haven't compared the plugins in a test store, and this list says nothing about which is better. If the built-in notice answers your question, use it and skip the plugins.

A tester earns its place when you want to compare several addresses or packages quickly, when the block checkout hides the notice, or when you need to know why one method returned no rate. Whichever you use, finish with a real checkout test.

## Checklist when a rate is missing

WooCommerce's guide for "No shipping options are available for this address" points at the same short list. Work through it in order:

1. **The zone.** Does the address match the zone you expect? See the next section on order.
2. **The methods.** Does that zone have an enabled method?
3. **Postcode rules.** Check ranges and wildcards against WooCommerce's [shipping zone documentation](https://woocommerce.com/document/setting-up-shipping-zones/).
4. **The product.** Check its shipping settings. Virtual products don't trigger shipping.
5. **Free shipping.** Check the "Free Shipping Requires" setting, the minimum amount, and coupon rules.
6. **Shipping classes.** Compare the product's class with the class costs in the zone's flat rate method.
7. **Store location settings.** Check **WooCommerce > Settings > General > Shipping location(s)**.

## Check zone order before changing a rate

Go to **WooCommerce > Settings > Shipping > Shipping zones**. WooCommerce checks the zones from top to bottom and uses the first matching zone for the shipping destination. It doesn't combine the methods from every matching zone.

Suppose you have two zones:

- **Local delivery:** a specific group of postcodes, with a local flat rate.
- **United States:** all US destinations, with a national flat rate.

If the United States zone comes first, it can match the local address before WooCommerce reaches Local delivery. Changing the price in Local delivery won't fix that. The customer isn't reaching that zone.

Place the more specific zone above the broader one. Test an address inside the local area and another outside it. The first should match your local zone; the second should fall through to the national zone.

WooCommerce's [shipping zone documentation](https://woocommerce.com/document/setting-up-shipping-zones/) explains this first-match behavior and the supported postcode formats. Check exact postcodes, numeric ranges, and wildcard rules against that documentation. A wildcard can cover more addresses than its name suggests.

Also check **WooCommerce > Settings > General > Shipping location(s)**. Your zone list isn't the only setting that controls where the store ships.

In WooCommerce 11.1 and later, the zones list can show zone-order warnings. WooCommerce notes that no warning doesn't mean no overlap: the check compares continent, country, and state coverage, so it skips zones defined by postcode. Test a postcode-specific zone yourself.

## Write a small test list

Choose destinations and packages that exercise the edges of your rules. Six useful cases are:

1. **A normal order in your main shipping area.** Use one ordinary physical product and an address you expect to serve.
2. **An address inside a local postcode rule.** Expect the narrow local zone, not the wider country zone.
3. **An address just outside that rule.** Expect the next applicable zone, or no available shipping if you intentionally exclude the area.
4. **A destination outside every named zone.** Check the fallback zone and whether it has any methods configured.
5. **An order near a free-shipping threshold.** At checkout, test just below the minimum, exactly at it, and just above it.
6. **A product with a different shipping class.** Compare it with your ordinary product, then test both together.

For each case, record the destination, expected zone, product or sample package, and expected methods. Include the quantity and currency. A note that says “shipping wrong” is hard to reproduce; a note that says “two items, this postcode, expected Local delivery” gives you somewhere to start.

Use staging when a test requires changing rules. A read-only check can inspect the current configuration without saving those changes.

## Run a sample package through Shipping Rules Tester

[AP Shipping Rules Tester for WooCommerce](/plugins/shipping-rules-tester-for-woocommerce/) is our free, read-only tool for local shipping rules. Install version 1.2.8 from [WordPress.org](https://wordpress.org/plugins/ap-shipping-rules-tester-for-woocommerce/). [The announcement](/blog/shipping-rules-tester-for-woocommerce-is-on-wordpress-org/) covers what the tester checks and what it skips.

Once installed, open **WooCommerce > Shipping Rules Tester**:

1. Enter the country, state or province, postcode, and city for your test destination.
2. Enter a sample package value, total weight, and quantity. Use the currency and weight unit configured in your store.
3. Select a saved product if its shipping class or dimensions matter. The tester reads that product's saved details without editing it.
4. Choose **Test shipping rules**.
5. Read the matched zone before looking at the rates. If the zone is wrong, investigate its location rules and position in the zone list first.

<img src="/images/shipping-rules-tester/scenario-builder.webp" alt="Shipping Rules Tester with destination fields, sample package inputs, and quick scenario presets" width="1078" height="903" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:12px;margin:24px 0;" />

The standard-order and other quick presets are starting points. Adjust their inputs to match the case you're investigating. For a mixed package, use the advanced builder to add multiple items, per-item quantities, dimensions, and shipping classes.

Choose **Keep result and test another** to compare a second destination or package. Change one thing: the postcode, the product, or the quantity. If you change all three, you won't know which one explains the difference.

Comparisons stay in the current browser tab. They aren't saved as reports and disappear when you leave the page or clear the comparison. Copy the relevant details into your own test notes if you need to share them.

## Read “no rate” and “skipped” differently

A matched zone doesn't guarantee an available rate. Inspect each method's result rather than treating an empty result as proof of a broken configuration.

**A disabled method** isn't available for the test. Open the matched zone's settings and check whether the method is supposed to be enabled.

**A method returning no rate** needs a closer look at its settings and the package supplied. Check the product context and any conditions the method expects. The result is a clue to investigate, not a reason to turn every shipping method on.

**A skipped method** wasn't fully tested. It may need live-cart information or an external provider. The tester deliberately avoids external carrier calls, so a skipped carrier method doesn't mean that the carrier is offline.

In the plugin's example result, a local flat rate returns a price while a free-shipping rule is skipped because it needs live-cart or coupon context. Those are different outcomes. Don't report the skipped rule as a failed shipping calculation.

Check the method's explanation, then move to checkout if the missing context lives there.

## Test free shipping at the threshold and with coupons

Open the free-shipping method inside the matched shipping zone. Read its requirement before testing. WooCommerce can make free shipping depend on a minimum amount, a valid coupon, either condition, or both conditions.

For an illustrative minimum of 50 in your store currency, test 49.99, 50, and 50.01 using a currency that supports two decimal places. These are example test values, not plugin defaults. Use your store's configured threshold and precision.

Then test a discount. WooCommerce's **Apply minimum order rule before coupon discount** option changes which amount is used for eligibility. An order above the threshold before a coupon may fall below it afterward. Check the setting rather than assuming the original subtotal is the relevant amount.

If a free-shipping coupon is required, confirm that the coupon allows free shipping and meets the method's requirement. “Minimum amount OR coupon” and “minimum amount AND coupon” produce different results.

These coupon checks belong in a real cart and checkout session. Shipping Rules Tester doesn't simulate coupons or live-cart state, and rules requiring that context can be skipped. See the official [free-shipping setup guide](https://woocommerce.com/document/free-shipping/) for the available requirements and discount behavior.

## Check product classes, units, and mixed packages

A flat-rate method can use shipping-class costs. That makes a test with a generic item different from a test with a saved product assigned to a particular class.

Start with the product that produced the unexpected charge. Check its saved shipping class, weight, and dimensions. A manually entered weight of 2 means something different in a store configured for kilograms than in one configured for pounds.

Next, test the product on its own and with a second item. Review the method's class-cost calculation settings. Don't assume that the price for a mixed package should equal the sum of the rates you saw for two separate packages.

Weight by itself doesn't make every flat-rate configuration weight-based. Whether an input affects the price depends on the shipping method and its configuration. WooCommerce's [flat-rate documentation](https://woocommerce.com/document/flat-rate-shipping/) is the reference for its built-in cost fields and class calculations.

## Finish with the customer's checkout journey

A local diagnostic result tells you about the configuration and sample package. It doesn't prove the complete customer journey works.

Using the same destination and real products, open the storefront and check:

- The available methods and final shipping total at checkout.
- Coupon behavior, including the free-shipping threshold after discounts.
- Carrier-provided rates, if your store uses an external shipping service.
- Any rules tied to customer roles, subscriptions, or other live-cart context.
- Local pickup in the checkout your store actually uses. [Pickup configured for Cart and Checkout blocks](https://woocommerce.com/document/woocommerce-blocks-local-pickup/) has its own setup; a zone-method check isn't a complete test of that interface.

Use a staging store and your payment gateway's test mode if you need to place an order. The diagnostic plugin itself doesn't create orders or alter customers, products, or shipping settings.

Keep the final test notes with the change you made. Include the zone order, destination, package, and observed checkout result. That gives you a useful starting point after a future shipping extension or WooCommerce update.

## Frequently asked questions

### Is there a WooCommerce plugin that shows which shipping zone a package matches?

Yes, a few. WooCommerce itself has a debug mode that names the matched zone on the classic Cart page, with no plugin. Shipping Doctor for WooCommerce and our Shipping Rules Tester are free plugins on WordPress.org that check an address or sample package from the admin. The section above compares them, including their limits.

### Do I need a plugin to see which shipping zone matched?

No. Turn on **Enable debug mode** under **WooCommerce > Settings > Shipping > Shipping settings**, load the classic Cart page with a shippable product and the test address, and read the notice. A plugin only saves time when you test many addresses or packages, or when your store uses the block checkout.

### Why is WooCommerce choosing the wrong shipping zone?

Check the destination and zone order first. WooCommerce uses the first matching zone, so a broad country zone above a postcode-specific zone can take precedence. Verify that the intended zone's region and postcode rules actually include the test address.

### Why are no shipping methods available for a valid address?

A valid address can still match a zone with no enabled methods, or fall into a fallback zone with none configured. Method conditions can also prevent a rate from appearing. Find the matched zone first, then inspect its methods and test any cart-dependent requirements at checkout.

### Can I test shipping without placing an order?

Yes. Shipping Rules Tester can match a destination and calculate supported local methods with an unsaved sample package. You can also inspect shipping choices in a real cart before submitting an order. Carrier integrations and cart-dependent rules still need their own checkout tests.

### Does Shipping Rules Tester check live carrier prices?

No. It doesn't contact external shipping providers. Such methods are marked as skipped. Use the carrier extension's supported testing process and check the result at checkout.

Start with one address that gives the wrong result. Turn on debug mode, read the matched zone, and work through the checklist. The [Shipping Rules Tester page](/plugins/shipping-rules-tester-for-woocommerce/) shows the supported checks and current installation options. For other store maintenance tasks, browse the [WooCommerce plugin catalog](/plugins/).
