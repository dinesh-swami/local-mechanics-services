import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import apiClient from "@/utilis/apiClient";
import { useNavigate, useSearchParams } from "react-router-dom";

interface Category {
  _id: string;
  name: string;
  services_name: string[];
}

function CategoryArea() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const [searchParams] = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = (await apiClient.getCategories()) as {
          data: { categories: Category[] };
        };
        setCategories(response.data.categories || []);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    void fetchCategories();
  }, []);

  return (
    <div className="mt-10">
      <Card className="overflow-hidden border-white/70 bg-white/90 shadow-xl shadow-slate-200/60 backdrop-blur">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-cyan-50/80 pb-4">
          <Button
            variant="ghost"
            onClick={() => setIsExpanded((value) => !value)}
            className="w-full justify-between rounded-2xl px-2 text-lg font-semibold text-slate-800 hover:bg-white/70"
          >
            Explore categories
            <ChevronDown className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
          </Button>
        </CardHeader>
        {isExpanded && (
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <div
                  key={category._id}
                  onClick={() => {
                    params.set("query", category._id);
                    params.set("name", category.name);
                    navigate(`/category?${params.toString()}`);
                  }}
                  className="cursor-pointer rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition duration-200 hover:-translate-y-1 hover:border-cyan-200 hover:bg-white hover:shadow-lg hover:shadow-cyan-100/60"
                >
                  <h3 className="text-md font-semibold text-slate-900">{category.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Browse verified providers and available slots in this category.
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}

export default CategoryArea;
