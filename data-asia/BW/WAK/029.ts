import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "古代の 科学力に よって 粘土から つくられた ポケモン。 数千年 動き続ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "メガトンパンチ" },
			damage: 30,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604765,
				cardmarket: 567931,
			},
		},
	],
	rarity: "None",
	dexId: [622],
}

export default card
