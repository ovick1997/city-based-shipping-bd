/* global jQuery */
/**
 * City Based Shipping front‑end helper.
 *
 * Listens for changes on common city and state inputs during the WooCommerce
 * checkout process and triggers an update of the cart totals so that
 * shipping rates refresh immediately.  This file intentionally uses
 * unobtrusive jQuery event binding and supports select2‑enhanced fields.
 */
(function ($) {
    'use strict';
    /**
     * Trigger the WooCommerce update_checkout event.
     */
    function refreshShipping() {
        $(document.body).trigger('update_checkout');
    }
    $(function () {
        // Identify selectors for city and state fields in both billing and shipping sections.
        var selectors = [
            '#billing_city',
            '#shipping_city',
            'select[name="billing_city"]',
            'select[name="shipping_city"]',
            '#billing_state',
            '#shipping_state',
            'select[name="billing_state"]',
            'select[name="shipping_state"]',
            '#ship-to-different-address-checkbox'
        ];
        var combined = selectors.join(', ');
        // Trigger refresh on change or keyup events.
        $(document.body).on('change keyup', combined, function () {
            refreshShipping();
        });
        // Support select2 selections.
        $(document.body).on('select2:select', combined, function () {
            refreshShipping();
        });
    });
})(jQuery);