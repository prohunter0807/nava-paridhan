const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const productData = {
        name: name.trim(),
        price: parseFloat(price),
        originalPrice: parseFloat(originalPrice),
        category: category.toLowerCase(),
        subcategory: subcategory.trim(),
        brand: brand.trim(),
        description: description.trim(),
        images: imageUrls, // Array of strings (Backend will convert to objects)
        stock: parseInt(stock, 10),
        featured,
        trending,
        newArrival,
      };

      if (product?._id) {
        // UPDATE EXISTING
        await axios.put(`http://localhost:5000/api/products/${product._id}`, productData);
        alert('✅ Product Updated in MongoDB');
      } else {
        // CREATE NEW
        await axios.post('http://localhost:5000/api/products', productData);
        alert('✅ Product Added to MongoDB');
      }

      onSuccess?.();
      onClose();
    } catch (err: any) {
      alert(`❌ Error: ${err.response?.data?.error || err.message}`);
    } finally {
      setIsSaving(false);
    }
  };