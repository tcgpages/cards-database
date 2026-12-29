import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "警戒心が 強く 戦いは 好まないが しなやかな 足から パワフルな キックを 繰り出すぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },

	attacks: [
		{
			name: { ja: "ホッピングシュート" },
			damage: 70,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564266,
				tcgplayer: 593940,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [428],
}

export default card
