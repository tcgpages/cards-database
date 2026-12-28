import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ツチニン" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "地面の 下で 成長する。 ほとんど 見えない 目の 代わりに 触角で 様子を 探る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あなをほる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569078,
				tcgplayer: 601502,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569078,
				tcgplayer: 601502,
			},
		},
	],
	rarity: "Common",
	dexId: [290],
}

export default card
