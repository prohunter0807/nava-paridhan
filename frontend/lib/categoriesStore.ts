import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CategoryItem {
  name: string;
  slug: string;
  link: string;
}

export interface SubCategory {
  title: string;
  items: CategoryItem[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  link: string;
  submenu: SubCategory[];
}

interface CategoriesState {
  categories: Category[];
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addSubCategory: (categoryId: string, subCategory: SubCategory) => void;
  updateSubCategory: (categoryId: string, subCategoryIndex: number, subCategory: SubCategory) => void;
  deleteSubCategory: (categoryId: string, subCategoryIndex: number) => void;
  addItemToSubCategory: (categoryId: string, subCategoryIndex: number, item: CategoryItem) => void;
  deleteItemFromSubCategory: (categoryId: string, subCategoryIndex: number, itemIndex: number) => void;
}

export const useCategoriesStore = create<CategoriesState>()(
  persist(
    (set) => ({
      categories: [
        {
          id: '1',
          name: "MEN",
          slug: 'men',
          icon: '🕴️',
          link: '/products?category=men',
          submenu: [
            {
              title: 'Ethnic Wear',
              items: [
                { name: 'Kurtas', slug: 'kurtas', link: '/products?category=men&type=kurtas' },
                { name: 'Sherwanis', slug: 'sherwanis', link: '/products?category=men&type=sherwanis' },
              ]
            }
          ]
        },
        {
          id: '2',
          name: "WOMEN",
          slug: 'women',
          icon: '👗',
          link: '/products?category=women',
          submenu: [
            {
              title: 'Ethnic Wear',
              items: [
                { name: 'Kurtas', slug: 'kurtas', link: '/products?category=women&type=kurtas' },
                { name: 'Sarees', slug: 'sarees', link: '/products?category=women&type=sarees' },
              ]
            }
          ]
        },
        {
          id: '3',
          name: "SPIRITUAL",
          slug: 'spiritual',
          icon: '🕉️',
          link: '/products?category=spiritual',
          submenu: [
            {
              title: 'Prayer Essentials',
              items: [
                { name: 'Prayer Shawls', slug: 'prayer-shawls', link: '/products?category=spiritual&type=prayer-shawls' },
                { name: 'Malas', slug: 'malas', link: '/products?category=spiritual&type=malas' },
              ]
            }
          ]
        },
      ],
      
      addCategory: (category) =>
        set((state) => ({
          categories: [
            ...state.categories,
            { ...category, id: Date.now().toString() },
          ],
        })),
      
      updateCategory: (id, updatedCategory) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === id ? { ...cat, ...updatedCategory } : cat
          ),
        })),
      
      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== id),
        })),
      
      addSubCategory: (categoryId, subCategory) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? { ...cat, submenu: [...cat.submenu, subCategory] }
              : cat
          ),
        })),
      
      updateSubCategory: (categoryId, subCategoryIndex, subCategory) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  submenu: cat.submenu.map((sub, idx) =>
                    idx === subCategoryIndex ? subCategory : sub
                  ),
                }
              : cat
          ),
        })),
      
      deleteSubCategory: (categoryId, subCategoryIndex) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  submenu: cat.submenu.filter((_, idx) => idx !== subCategoryIndex),
                }
              : cat
          ),
        })),
      
      addItemToSubCategory: (categoryId, subCategoryIndex, item) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  submenu: cat.submenu.map((sub, idx) =>
                    idx === subCategoryIndex
                      ? { ...sub, items: [...sub.items, item] }
                      : sub
                  ),
                }
              : cat
          ),
        })),
      
      deleteItemFromSubCategory: (categoryId, subCategoryIndex, itemIndex) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  submenu: cat.submenu.map((sub, idx) =>
                    idx === subCategoryIndex
                      ? { ...sub, items: sub.items.filter((_, i) => i !== itemIndex) }
                      : sub
                  ),
                }
              : cat
          ),
        })),
    }),
    {
      name: 'categories-storage',
    }
  )
);