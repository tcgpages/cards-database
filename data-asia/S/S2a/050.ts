import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "レパルダス" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "美しい 毛並みと スタイルに 惑わされがちだが 気まぐれで 狂暴な ポケモンなのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョロネコ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "じゅうなん" },
			effect: { ja: "このポケモンはマヒにならない。" },
		},
	],

	attacks: [
		{
			name: { ja: "スラッシュクロー" },
			damage: 90,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570324 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [510],
}

export default card
