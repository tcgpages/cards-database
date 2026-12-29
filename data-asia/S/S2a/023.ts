import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ツンベアー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "吐息を 凍らせ つくった キバは 鋼より 硬い。 寒い 海を エサを 探して 泳ぎまわる。" },
	stage: "Stage1",
	evolveFrom: { ja: "クマシュン" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ひょうけつざん" },
			damage: 150,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570296 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [614],
}

export default card
