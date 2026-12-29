import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Hiromichi Sugiyama",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },

	attacks: [
		{
			name: { ja: "あわ" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「マヒ」状態にする。" },
		},
		{
			name: { ja: "ダブルキャノン" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、「おもて」の数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613699,
				cardmarket: 571195,
			},
		},
	],
	rarity: "Promo",
	dexId: [9],
}

export default card
