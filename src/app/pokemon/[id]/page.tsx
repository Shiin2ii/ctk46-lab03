import Link from "next/link";
import { notFound } from "next/navigation";
import { PokemonDetail } from "@/types/pokemon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PokemonPageProps {
  params: Promise<{ id: string }>;
}

// Fetch chi tiết 1 pokemon
async function getPokemon(id: string): Promise<PokemonDetail> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!res.ok) {
    // Kích hoạt trang 404 nếu người dùng nhập sai ID
    notFound();
  }
  return res.json();
}

export default async function PokemonDetailPage({ params }: PokemonPageProps) {
  const { id } = await params;
  const pokemon = await getPokemon(id);

  // Lấy ảnh artwork chất lượng cao, nếu không có thì dùng ảnh pixel mặc định
  const imageUrl = pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Link href="/pokemon" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Quay lại Pokédex
      </Link>

      <Card className="overflow-hidden border-2 shadow-lg">
        {/* Phần nền xám hiển thị ảnh lớn */}
        <div className="bg-slate-100 flex justify-center p-8">
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="h-64 w-64 drop-shadow-2xl transition-transform hover:scale-110 duration-300"
          />
        </div>
        
        <CardHeader className="text-center">
          <p className="text-gray-500 font-bold text-lg">#{pokemon.id}</p>
          <CardTitle className="text-4xl capitalize mb-2">{pokemon.name}</CardTitle>
          
          <div className="flex justify-center gap-2 mt-4">
            {pokemon.types.map((t) => (
              <Badge key={t.type.name} className="capitalize text-sm px-4 py-1 bg-red-500 hover:bg-red-600">
                {t.type.name}
              </Badge>
            ))}
          </div>
        </CardHeader>
        
        <CardContent className="flex justify-around text-center py-6 border-t bg-gray-50">
          <div>
            <p className="text-gray-500 text-sm mb-1">Chiều cao</p>
            <p className="font-bold text-xl">{pokemon.height / 10} m</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-1">Cân nặng</p>
            <p className="font-bold text-xl">{pokemon.weight / 10} kg</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}