/**
 * Pemesanan (Booking) Page - Calculator Logic
 * Handles package selection, participant count, extra services, and total cost calculation
 */
document.addEventListener('DOMContentLoaded', function () {
    const packageRadios = document.querySelectorAll('input[name="package"]');
    const participantsInput = document.getElementById('participants');
    const serviceAcc = document.getElementById('service-acc');
    const serviceTrans = document.getElementById('service-trans');
    const serviceMeal = document.getElementById('service-meal');

    const summaryPackageName = document.getElementById('summary-package-name');
    const summaryParticipants = document.getElementById('summary-participants');
    const summaryPackagePrice = document.getElementById('summary-package-price');
    const summaryServices = document.getElementById('summary-services');
    const summaryTotal = document.getElementById('summary-total');

    /**
     * Format a number as Indonesian Rupiah currency
     * @param {number} number - The amount to format
     * @returns {string} Formatted currency string
     */
    function formatRupiah(number) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(number);
    }

    /**
     * Get the currently selected package details
     * @returns {{price: number, name: string}} Package price and name
     */
    function getSelectedPackage() {
        for (const radio of packageRadios) {
            if (radio.checked) {
                return {
                    price: parseInt(radio.value),
                    name: radio.dataset.name
                };
            }
        }
        return { price: 0, name: '-' };
    }

    /**
     * Calculate and update the booking summary
     */
    function calculateTotal() {
        const selectedPkg = getSelectedPackage();
        let packagePrice = selectedPkg.price;
        let participants = parseInt(participantsInput.value) || 1;

        // Ensure participants is at least 1
        if (participants < 1) {
            participants = 1;
            participantsInput.value = 1;
        }

        let totalPackageCost = packagePrice * participants;
        let extraCost = 0;

        // Clear previous services
        summaryServices.innerHTML = '';

        summaryPackageName.textContent = selectedPkg.name;
        summaryParticipants.textContent = participants + 'x';
        summaryPackagePrice.textContent = formatRupiah(totalPackageCost);

        if (serviceAcc.checked) {
            let cost = parseInt(serviceAcc.value) * participants;
            extraCost += cost;
            summaryServices.innerHTML += `<div class="flex justify-between text-on-surface-variant"><span class="font-body-md text-body-md text-sm">+ Akomodasi</span><span class="font-label-md text-label-md text-sm">${formatRupiah(cost)}</span></div>`;
        }
        if (serviceTrans.checked) {
            let cost = parseInt(serviceTrans.value) * participants;
            extraCost += cost;
            summaryServices.innerHTML += `<div class="flex justify-between text-on-surface-variant"><span class="font-body-md text-body-md text-sm">+ Transportasi</span><span class="font-label-md text-label-md text-sm">${formatRupiah(cost)}</span></div>`;
        }
        if (serviceMeal.checked) {
            let cost = parseInt(serviceMeal.value) * participants;
            extraCost += cost;
            summaryServices.innerHTML += `<div class="flex justify-between text-on-surface-variant"><span class="font-body-md text-body-md text-sm">+ Makan</span><span class="font-label-md text-label-md text-sm">${formatRupiah(cost)}</span></div>`;
        }

        let finalTotal = totalPackageCost + extraCost;
        summaryTotal.textContent = formatRupiah(finalTotal);
    }

    // Event Listeners
    packageRadios.forEach(radio => radio.addEventListener('change', calculateTotal));
    participantsInput.addEventListener('input', calculateTotal);
    serviceAcc.addEventListener('change', calculateTotal);
    serviceTrans.addEventListener('change', calculateTotal);
    serviceMeal.addEventListener('change', calculateTotal);
});
