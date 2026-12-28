import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ポンチョを着たピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ほっぺたの 両側に 小さい 電気袋を 持つ。 ピンチのときに 放電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ピカパンチ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "げきりん？" },
			damage: "20×",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンにのっているダメカンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602135,
				cardmarket: 553868,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
