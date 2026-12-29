import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },

	attacks: [
		{
			name: { ja: "いわくだき" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613946,
				cardmarket: 571150,
			},
		},
	],
	rarity: "Promo",
	dexId: [247],
}

export default card
