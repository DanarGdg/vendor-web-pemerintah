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

        // Ensure participants is at least 1 and max 100
        if (participants < 1) {
            participants = 1;
            participantsInput.value = 1;
        }
        if (participants > 100) {
            participants = 100;
            participantsInput.value = 100;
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

        let subtotal = totalPackageCost + extraCost;
        
        // Discount Logic
        let discountPercent = 0;
        if (participants > 10) {
            discountPercent = 20;
        } else if (participants > 5) {
            discountPercent = 10;
        }
        
        let discountAmount = subtotal * (discountPercent / 100);
        let finalTotal = subtotal - discountAmount;
        
        if (discountPercent > 0) {
            summaryServices.innerHTML += `<div class="flex justify-between text-primary mt-2 border-t border-outline-variant/30 pt-2"><span class="font-bold text-sm">Diskon ${discountPercent}%</span><span class="font-bold text-sm">-${formatRupiah(discountAmount)}</span></div>`;
        }

        // Store final total in data attribute for confirmation modal
        summaryTotal.dataset.value = finalTotal;
        summaryTotal.textContent = formatRupiah(finalTotal);
    }

    // Event Listeners
    packageRadios.forEach(radio => radio.addEventListener('change', calculateTotal));
    participantsInput.addEventListener('input', calculateTotal);
    serviceAcc.addEventListener('change', calculateTotal);
    serviceTrans.addEventListener('change', calculateTotal);
    serviceMeal.addEventListener('change', calculateTotal);

    // Modal Logic
    const btnConfirm = document.getElementById('btn-confirm');
    const alertModal = document.getElementById('alert-modal');
    const confirmModal = document.getElementById('confirm-modal');
    const successModal = document.getElementById('success-modal');
    
    const alertMessage = document.getElementById('alert-message');
    const btnCloseAlert = document.getElementById('btn-close-alert');
    const btnCancelConfirm = document.getElementById('btn-cancel-confirm');
    const btnAgreeConfirm = document.getElementById('btn-agree-confirm');
    const btnCloseSuccess = document.getElementById('btn-close-success');
    
    function showModal(modalElement) {
        modalElement.classList.remove('hidden');
        modalElement.classList.add('flex');
        setTimeout(() => {
            modalElement.querySelector('div').classList.remove('scale-95', 'opacity-0');
            modalElement.querySelector('div').classList.add('scale-100', 'opacity-100');
        }, 10);
    }
    
    function hideModal(modalElement) {
        modalElement.querySelector('div').classList.remove('scale-100', 'opacity-100');
        modalElement.querySelector('div').classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modalElement.classList.add('hidden');
            modalElement.classList.remove('flex');
        }, 300);
    }

    btnCloseAlert.addEventListener('click', () => hideModal(alertModal));
    btnCancelConfirm.addEventListener('click', () => hideModal(confirmModal));
    btnCloseSuccess.addEventListener('click', () => {
        hideModal(successModal);
        // Optional: reset form after success
        document.getElementById('booking-form').reset();
        calculateTotal();
    });

    btnConfirm.addEventListener('click', (e) => {
        e.preventDefault();
        
        const fullname = document.getElementById('fullname').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const date = document.getElementById('date').value;
        const selectedPkg = getSelectedPackage();
        
        // Validation
        if (!fullname || !phone || !date) {
            alertMessage.textContent = "Harap lengkapi Nama, Nomor Telepon, dan Tanggal.";
            showModal(alertModal);
            return;
        }
        if (selectedPkg.name === '-') {
            alertMessage.textContent = "Harap pilih salah satu Paket Wisata.";
            showModal(alertModal);
            return;
        }

        // Setup confirmation details
        const detailsContainer = document.getElementById('confirm-details');
        const participants = parseInt(participantsInput.value) || 1;
        
        detailsContainer.innerHTML = `
            <div class="flex justify-between"><span>Nama:</span> <span class="font-medium">${fullname}</span></div>
            <div class="flex justify-between"><span>Telepon:</span> <span class="font-medium">${phone}</span></div>
            <div class="flex justify-between"><span>Tanggal:</span> <span class="font-medium">${date}</span></div>
            <div class="flex justify-between"><span>Paket:</span> <span class="font-medium text-right max-w-[60%]">${selectedPkg.name}</span></div>
            <div class="flex justify-between"><span>Peserta:</span> <span class="font-medium">${participants} Orang</span></div>
            <div class="border-t border-outline-variant/30 mt-3 pt-3 flex justify-between font-bold text-primary">
                <span>Total Biaya:</span> <span>${formatRupiah(summaryTotal.dataset.value)}</span>
            </div>
        `;
        showModal(confirmModal);
    });

    btnAgreeConfirm.addEventListener('click', () => {
        hideModal(confirmModal);
        const phone = document.getElementById('phone').value.trim();
        const successMessage = document.getElementById('success-message');
        successMessage.innerHTML = `Pesanan Anda telah berhasil dicatat. Detail pemesanan dan panduan pembayaran akan segera dikirimkan ke nomor <strong>${phone}</strong>.`;
        
        setTimeout(() => {
            showModal(successModal);
        }, 300);
    });
});
