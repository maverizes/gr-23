import { Router } from "express";

const products = [
    { id: 1, name: "Olma", price: 12000 },
    { id: 2, name: "Banan", price: 18000 },
    { id: 3, name: "Apelsin", price: 15000 },
    { id: 4, name: "Mandarin", price: 14000 },
    { id: 5, name: "Uzum", price: 20000 },
    { id: 6, name: "Nok", price: 16000 },
    { id: 7, name: "Shaftoli", price: 17000 },
    { id: 8, name: "O'rik", price: 19000 },
    { id: 9, name: "Gilos", price: 30000 },
    { id: 10, name: "Olcha", price: 25000 },
    { id: 11, name: "Qulupnay", price: 35000 },
    { id: 12, name: "Tarvuz", price: 5000 },
    { id: 13, name: "Qovun", price: 8000 },
    { id: 14, name: "Anor", price: 22000 },
    { id: 15, name: "Xurmo", price: 21000 },
    { id: 16, name: "Kivi", price: 28000 },
    { id: 17, name: "Ananas", price: 40000 },
    { id: 18, name: "Mango", price: 45000 },
    { id: 19, name: "Limon", price: 13000 },
    { id: 20, name: "Anjir", price: 26000 }
];

const router = Router()

router.get("/", (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const start = (page - 1) * limit;
    const end = page * limit;

    const result = products.slice(start, end);

    res.json({
        page,
        limit,
        total: products.length,
        data: result
    });
});

router.get("/filter", (req, res) => {
    let { minPrice, maxPrice } = req.query;

    minPrice = Number(minPrice) || 0;
    maxPrice = Number(maxPrice) || Infinity;

    const result = products.filter(
        item => item.price >= minPrice && item.price <= maxPrice
    );

    res.json({
        success: true,
        result
    });
});


router.get('/:id', (req, res) => {
    const id = req.params.id
    res.send(`${id}-idli mahsulot topildi`)
})

router.post('/add', (req, res) => {
    const { name } = req.body

    res.send(`${name} product qo'shildi.`)
})

router.put('/:id', (req, res) => {
    const id = req.params.id
    const { name } = req.body

    res.send(`${id}-idli mahsulot nomi -- ${name}ga o'zgartirildi.`)
})

router.delete('/:id', (req, res) => {
    const id = req.params.id

    res.send(`${id}-idli mahsulot o'chirildi.`)
})

export default router;