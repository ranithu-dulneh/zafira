"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db, storage } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { LogOut, Plus, Trash2, Edit2, Loader2 } from "lucide-react";

type Product = {
  id: string;
  title: string;
  price: number;
  description: string;
  material: string;
  category: string;
  imageUrl: string;
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [material, setMaterial] = useState("Champagne Gold");
  const [category, setCategory] = useState("Rings");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/admin/login");
      } else {
        fetchProducts();
      }
    });
    return () => unsubscribe();
  }, [router]);

  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const data: Product[] = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/admin/login");
  };

  const resetForm = () => {
    setTitle("");
    setPrice("");
    setDescription("");
    setMaterial("Champagne Gold");
    setCategory("Rings");
    setImageFile(null);
    setIsAdding(false);
    setEditingId(null);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      let imageUrl = editingId ? products.find(p => p.id === editingId)?.imageUrl || "" : "";

      if (imageFile) {
        const storageRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      const productData = {
        title,
        price: Number(price),
        description,
        material,
        category,
        imageUrl: imageUrl || "https://images.unsplash.com/photo-1599643478524-fb66f4568ddf?auto=format&fit=crop&q=80&w=800" // Fallback
      };

      if (editingId) {
        await updateDoc(doc(db, "products", editingId), productData);
      } else {
        await addDoc(collection(db, "products"), productData);
      }

      await fetchProducts();
      resetForm();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Error saving product. Check console for details.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteDoc(doc(db, "products", id));
        setProducts(products.filter(p => p.id !== id));
      } catch (error) {
        console.error("Error deleting product", error);
      }
    }
  };

  const handleEdit = (product: Product) => {
    setTitle(product.title);
    setPrice(product.price.toString());
    setDescription(product.description || "");
    setMaterial(product.material || "Champagne Gold");
    setCategory(product.category || "Rings");
    setEditingId(product.id);
    setIsAdding(true);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#111111]/40" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="flex justify-between items-center mb-12 animate-fade-in">
        <div>
          <h1 className="font-serif text-3xl">Admin Dashboard</h1>
          <p className="text-xs uppercase tracking-widest text-[#111111]/60 mt-2">luxe-2a0f1 Database</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center text-xs uppercase tracking-widest text-[#111111]/60 hover:text-[#111111] transition-colors"
        >
          <LogOut className="w-4 h-4 mr-2 stroke-1" />
          Sign Out
        </button>
      </div>

      <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
        {!isAdding ? (
          <button
            onClick={() => setIsAdding(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add New Product
          </button>
        ) : (
          <div className="bg-[#111111]/5 p-8 border border-[#111111]/10 relative">
            <h2 className="font-serif text-xl mb-6">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSaveProduct} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#111111]/60 mb-2">Title</label>
                  <input type="text" required value={title} onChange={e => setTitle(e.target.value)} className="w-full border-b border-[#111111]/20 py-2 bg-transparent focus:outline-none focus:border-[#111111]" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#111111]/60 mb-2">Price (Rs.)</label>
                  <input type="number" required value={price} onChange={e => setPrice(e.target.value)} className="w-full border-b border-[#111111]/20 py-2 bg-transparent focus:outline-none focus:border-[#111111]" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#111111]/60 mb-2">Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border-b border-[#111111]/20 py-2 bg-transparent focus:outline-none focus:border-[#111111]">
                    <option value="Rings">Rings</option>
                    <option value="Necklaces">Necklaces</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelets">Bracelets</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#111111]/60 mb-2">Material</label>
                  <select value={material} onChange={e => setMaterial(e.target.value)} className="w-full border-b border-[#111111]/20 py-2 bg-transparent focus:outline-none focus:border-[#111111]">
                    <option value="Champagne Gold">Champagne Gold</option>
                    <option value="Silver-Platinum">Silver-Platinum</option>
                    <option value="Rose Gold">Rose Gold</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] uppercase tracking-widest text-[#111111]/60 mb-2">Description</label>
                  <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} className="w-full border-b border-[#111111]/20 py-2 bg-transparent focus:outline-none focus:border-[#111111] resize-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] uppercase tracking-widest text-[#111111]/60 mb-2">Product Image</label>
                  <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files?.[0] || null)} className="w-full py-2 text-sm text-[#111111]/60 file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-xs file:font-semibold file:bg-[#111111] file:text-[#fcfcfc] hover:file:bg-[#111111]/80 transition-colors" />
                </div>
              </div>
              <div className="flex gap-4 mt-4">
                <button type="submit" disabled={uploading} className="btn-primary">
                  {uploading ? 'Saving...' : 'Save Product'}
                </button>
                <button type="button" onClick={resetForm} className="btn-ghost">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      <div className="overflow-x-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#111111]/20">
              <th className="py-4 px-4 text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium">Product</th>
              <th className="py-4 px-4 text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium">Category</th>
              <th className="py-4 px-4 text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium">Price</th>
              <th className="py-4 px-4 text-[10px] uppercase tracking-widest text-[#111111]/60 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-sm text-[#111111]/60">
                  No products found. Add one above.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="border-b border-[#111111]/10 hover:bg-[#111111]/5 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-16 bg-[#111111]/5 relative overflow-hidden">
                        {product.imageUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <span className="font-serif text-sm">{product.title}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-[#111111]/80">{product.category}</td>
                  <td className="py-4 px-4 text-sm font-medium">Rs. {Number(product.price).toLocaleString("en-IN")}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => handleEdit(product)} className="text-[#111111]/40 hover:text-[#111111] transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4 stroke-1" />
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="text-[#111111]/40 hover:text-red-600 transition-colors" title="Remove">
                        <Trash2 className="w-4 h-4 stroke-1" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
