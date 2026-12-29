import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "カラカラ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほねでたたく" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "コインを1個投げウラなら、このワザは失敗する。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613600,
				cardmarket: 571047,
			},
		},
	],
	rarity: "Promo",
	dexId: [104],
}

export default card
