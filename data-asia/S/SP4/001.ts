import { Card } from "../../../interfaces"
import Set from "../SP4"

const card: Card = {
	set: Set,
	name: { ja: "ブースターVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Fire"],
	stage: "VMAX",
	evolveFrom: { ja: "ブースターV" },

	attacks: [
		{
			name: { ja: "ダイバクレツ" },
			damage: "100×",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から5枚トラッシュし、その中にあるエネルギーの枚数×100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564177,
				tcgplayer: 594230,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [136],
}

export default card
