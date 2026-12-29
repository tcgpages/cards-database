import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "２つの 体が かみ合い 回転することで 生きるための エネルギーを 作り出している。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スマッシュターン" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569286,
				tcgplayer: 601396,
			},
		},
	],
	rarity: "Common",
	dexId: [599],
}

export default card
