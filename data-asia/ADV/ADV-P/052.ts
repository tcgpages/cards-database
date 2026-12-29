import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "いかり" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613596,
				cardmarket: 571039,
			},
		},
	],
	rarity: "Promo",
	dexId: [4],
}

export default card
