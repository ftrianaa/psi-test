const checkoutService = (data: any) => {
  const { voucher, price, uid } = data;
    let currentPoints = 0;

    if (uid !== undefined && uid !== null) {
        currentPoints = 1000; // Simulasi pengambilan poin user dari database
    }

    let finalPrice = price;
    let pointEarned = 0;

    if (voucher === 0.5){
        finalPrice = price * 0.5;
        pointEarned = finalPrice * 0.02;
        currentPoints += pointEarned;
    }

    // Proses pengurangan stok produk di database
    // Proses penyimpanan data checkout ke database, misalnya tabel 'checkouts', 'shippings', dll.

    const responseData = {
        message: 'Checkout processed successfully',
        status: true,
        data: {
            finalPrice,
            pointEarned,
            currentPoints
        }
    };
    
    return responseData;
}

export { checkoutService };