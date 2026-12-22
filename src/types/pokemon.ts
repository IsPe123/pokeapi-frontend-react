export interface PokemonAbility {
  slot: number;
  isHidden: number;
  ability: {
    isMainSeries: number;
    name: string;
    generation: {
      name: string;
      region: {
        name: string;
      };
    };
  };
}

export interface PokemonSpecies {
  name: string;
  isLegendary: number;
  isMythical: number;
  hatchCounter: number;
  isBaby: number;
  baseHappiness: number;
  color: {
    name: string;
  };
  flavorTexts: {
    flavorText: string;
    language: {
      name: string;
      oficial: number;
    };
  }[];
  names: {
    localLanguageId: number;
    name: string;
    genus: string;
  }[];
  prose: unknown[];
  shape: {
    name: string;
  };
}

export interface Pokemon {
  name: string;
  height: number;
  weight: number;
  baseExperience: number;
  isDefault: number;
  species: PokemonSpecies;
  abilities: PokemonAbility[];
}

export interface PaginationMeta {
  total: number;
  limit: number;
  offset: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedPokemonResponse {
  data: Pokemon[];
  meta: PaginationMeta;
}
