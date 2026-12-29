import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "イマクニ?のドゴーム" },
	illustrator: "Imakuni?",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "イマクニ?のゴニョニョ" },

	attacks: [
		{
			name: { ja: "「    」（←自分の名前を書く）" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の名前を言わないと、このワザは失敗だ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613968,
				cardmarket: 571153,
			},
		},
	],
	rarity: "Promo",
	dexId: [294],
}

export default card
