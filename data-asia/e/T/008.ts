import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "マグマラシ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒノアラシ" },

	attacks: [
		{
			name: { ja: "ひのことばし" },
			cost: ["Fire"],
			effect: { ja: "相手の場のポケモン1匹に、「弱点・抵抗力」に関係なく、10ダメージ。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613955,
				cardmarket: 571138,
			},
		},
	],
	rarity: "Promo",
	dexId: [156],
}

export default card
