import { useEffect, useState } from 'react';
import type { Pokemon, PaginatedPokemonResponse, PaginationMeta } from '../types/pokemon';
import './PokemonList.css';

const API_URL = import.meta.env.VITE_API_URL;

export function PokemonList() {
  const [pokemones, setPokemones] = useState<Pokemon[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [offset, setOffset] = useState<number>(0);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const limit = 20;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPokemones() {
      try {
        setCargando(true);
        setError(null);

        const token = localStorage.getItem('token');

        const respuesta = await fetch(
          `${API_URL}/pokemon?limit=${limit}&offset=${offset}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            signal: controller.signal,
          }
        );

        if (!respuesta.ok) {
          throw new Error(`Error ${respuesta.status}: No se pudieron cargar los Pokémon`);
        }

        const resultado: PaginatedPokemonResponse = await respuesta.json();
        setPokemones(resultado.data);
        setMeta(resultado.meta);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Error de conexión');
      } finally {
        setCargando(false);
      }
    }

    fetchPokemones();

    return () => controller.abort();
  }, [offset]);

  if (cargando) return <p>Cargando Pokédex...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="pokedex-container">
      <h2>Pokédex {meta ? `(${meta.total} en total)` : ''}</h2>

      <div className="pokemon-grid">
        {pokemones.map((poke) => {
          const nombreMostrar = poke.species.names[0]?.name || poke.name;
          const descripcion = poke.species.flavorTexts[0]?.flavorText
            .replace(/[\n\f]/g, ' ')
            ?? 'Sin descripción';

          return (
            <article key={poke.name} className="pokemon-card">
              <header>
                <h3>{nombreMostrar}</h3>
                <span>{poke.species.names[0]?.genus}</span>
              </header>

              <p>{descripcion}</p>

              <ul>
                <li>Altura: {poke.height}</li>
                <li>Peso: {poke.weight}</li>
                <li>Color: {poke.species.color.name}</li>
              </ul>

              <div>
                <strong>Habilidades:</strong>
                <ul>
                  {poke.abilities.map((item) => (
                    <li key={item.ability.name}>
                      {item.ability.name} {item.isHidden === 1 ? '(Oculta)' : ''}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {meta && (
        <div className="pagination">
          <button
            disabled={!meta.hasPreviousPage}
            onClick={() => setOffset(Math.max(0, offset - limit))}
          >
            Anterior
          </button>

          <span>
            Página {meta.currentPage} de {meta.totalPages}
          </span>

          <button
            disabled={!meta.hasNextPage}
            onClick={() => setOffset(offset + limit)}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
