import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Fetch danh sách pokemon từ API
async function getPokemonList() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=24");
  if (!res.ok) {
    throw new Error("Không thể tải danh sách Pokémon");
  }
  return res.json();
}

export default async function PokemonPage() {
  const data = await getPokemonList();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center text-red-600">Pokédex</h1>
      
      {/* Grid responsive: 2 cột trên mobile, 4 trên tablet, 6 trên desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {data.results.map((poke: any, index: number) => {
          const id = index + 1; // Mẹo lấy ID dựa vào index cho 24 con đầu tiên
          return (
            <Link key={id} href={`/pokemon/${id}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer text-center h-full border-2 hover:border-red-400">
                <CardHeader className="p-4 pb-0">
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                    alt={poke.name}
                    className="mx-auto h-24 w-24 drop-shadow-md"
                  />
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <Badge variant="secondary" className="mb-2">#{id}</Badge>
                  <CardTitle className="capitalize text-lg truncate">{poke.name}</CardTitle>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}