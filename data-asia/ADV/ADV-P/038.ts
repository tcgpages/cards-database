import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "タケシのミズゴロウ" },
	illustrator: "2003 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613592,
				cardmarket: 571025,
			},
		},
	],
	rarity: "Promo",
	dexId: [258],
}

export default card
