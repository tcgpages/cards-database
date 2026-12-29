import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "グラシデアの花が 咲く 季節 感謝の 心を 届けるために 飛び立つと 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にあるたねポケモンを2枚まで、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "かっくう" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564860,
				tcgplayer: 596690,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [492],
}

export default card
