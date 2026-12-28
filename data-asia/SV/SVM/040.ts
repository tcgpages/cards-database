import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ゴローン" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "好物の 石の 影響で 全身が 電気を 帯びている。 とても 喧嘩っ早い 性格。" },
	stage: "Stage1",
	evolveFrom: { ja: "アローラ イシツブテ" },

	attacks: [
		{
			name: { ja: "ころがりタックル" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ビリリパンチ" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801267,
				tcgplayer: 630194,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [75],
}

export default card
