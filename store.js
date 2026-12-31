const AlmassaStore = {
    STORAGE_KEY: 'almassa_assets_db_v1',
    DEFAULT_ASSETS: [
        {
            serial: '1',
            code: 'ALM-2026-0001',
            description: 'شاشة عرض ذكية Samsung 65 بوصة',
            acquisitionDate: '2026-01-10',
            operationDate: '2026-01-15',
            decliningDep: 'لا',
            quantity: '1',
            extraDep: '0',
            extraDepPercent: '0',
            purchaseCurrency: 'SAR',
            purchaseFxRate: '1',
            purchaseValue: '4200',
            otherCurrency: 'SAR',
            otherFxRate: '1',
            otherCosts: '150',
            annualDepPercent: '20',
            fromDate: '2026-01-15',
            usefulLifeMonths: '60',
            nominalValuePerUnit: '4350',
            taxAnnualDep: '870',
            costCenter: 'CC-1001',
            minDepValue: '100',
            custodian: 'أحمد العتيبي',
            region: 'الجناح الملكي — الطابق 14',
            invoiceNo: 'INV-2026-501',
            poNo: 'PO-2026-112',
            notes: 'أصل جاهز ويعمل بحالة ممتازة',
            openingDepValue: '0',
            openingDepDate: '',
            totalPurchaseValue: '4350.00',
            status: 'active',
            image: '',
            createdAt: '2026/01/10 09:30:00',
            updatedAt: '2026/01/15 14:20:00'
        },
        {
            serial: '2',
            code: 'ALM-2026-0002',
            description: 'ثلاجة ميني بار فندقية صامتة',
            acquisitionDate: '2026-02-05',
            operationDate: '2026-02-10',
            decliningDep: 'لا',
            quantity: '2',
            extraDep: '0',
            extraDepPercent: '0',
            purchaseCurrency: 'SAR',
            purchaseFxRate: '1',
            purchaseValue: '1800',
            otherCurrency: 'SAR',
            otherFxRate: '1',
            otherCosts: '100',
            annualDepPercent: '15',
            fromDate: '2026-02-10',
            usefulLifeMonths: '80',
            nominalValuePerUnit: '950',
            taxAnnualDep: '285',
            costCenter: 'CC-1002',
            minDepValue: '50',
            custodian: 'سعيد القحطاني',
            region: 'الدور الثامن — غرفة 812',
            invoiceNo: 'INV-2026-612',
            poNo: 'PO-2026-145',
            notes: 'تحت المراجعة في لجنة الجرد',
            openingDepValue: '0',
            openingDepDate: '',
            totalPurchaseValue: '1900.00',
            status: 'audit',
            image: '',
            createdAt: '2026/02/05 11:15:00',
            updatedAt: '2026/12/20 10:05:00'
        }
    ],
    nowTimestamp() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}/${pad(d.getMonth()+1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    },
    getAll() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            if (!raw) {
                localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.DEFAULT_ASSETS));
                return [...this.DEFAULT_ASSETS];
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [...this.DEFAULT_ASSETS];
        }
    },
    saveAll(list) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    },
    nextSerial() {
        const list = this.getAll();
        const max = list.reduce((m, a) => Math.max(m, parseInt(a.serial, 10) || 0), 0);
        return String(max + 1);
    },
    upsert(asset, isEdit = false) {
        const list = this.getAll();
        const now = this.nowTimestamp();
        if (isEdit) {
            const idx = list.findIndex(x => x.code === asset.code || x.serial === asset.serial);
            if (idx !== -1) {
                asset.createdAt = list[idx].createdAt || now;
                asset.updatedAt = now;
                list[idx] = asset;
            } else {
                asset.createdAt = now;
                asset.updatedAt = now;
                list.push(asset);
            }
        } else {
            asset.createdAt = now;
            asset.updatedAt = now;
            list.push(asset);
        }
        list.sort((a, b) => (parseInt(a.serial, 10) || 0) - (parseInt(b.serial, 10) || 0));
        this.saveAll(list);
    },
    removeByCode(code) {
        const list = this.getAll().filter(x => x.code !== code);
        this.saveAll(list);
    },
    getPassword() {
        return localStorage.getItem('almassa_password') || '1234';
    },
    mountLogos() {
        const cx = 100, cy = 100, sides = 16, outerR = 88, midR = 72, innerR = 46;
        const pt = (r, i, off = 0) => ({ x: cx + r * Math.cos((Math.PI * 2 * (i + off)) / sides), y: cy + r * Math.sin((Math.PI * 2 * (i + off)) / sides) });
        let svgMarkup = '';
        for (let i = 0; i < sides; i++) {
            const o1 = pt(outerR, i), o2 = pt(outerR, i + 1), m1 = pt(midR, i, 0.5), in1 = pt(innerR, i), in2 = pt(innerR, i + 1);
            svgMarkup += `<line x1="${o1.x}" y1="${o1.y}" x2="${o2.x}" y2="${o2.y}" stroke-width="3.4" stroke-linecap="round"/><line x1="${o1.x}" y1="${o1.y}" x2="${m1.x}" y2="${m1.y}" stroke-width="2.3"/><line x1="${o2.x}" y1="${o2.y}" x2="${m1.x}" y2="${m1.y}" stroke-width="2.3"/><line x1="${m1.x}" y1="${m1.y}" x2="${in1.x}" y2="${in1.y}" stroke-width="2"/><line x1="${m1.x}" y1="${m1.y}" x2="${in2.x}" y2="${in2.y}" stroke-width="2"/><line x1="${in1.x}" y1="${in1.y}" x2="${cx}" y2="${cy}" stroke-width="1.5" opacity="0.72"/>`;
        }
        svgMarkup += `<circle cx="${cx}" cy="${cy}" r="5" fill="currentColor" stroke="none"/>`;
        document.querySelectorAll('[data-diamond-logo]').forEach(el => { el.innerHTML = svgMarkup; });
    }
};
