import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ゲコガシラ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "泡で 包んだ 小石を 投げる 技を 使う。 ３０メートル 先の 空き缶に 当てる コントロール。" },
	stage: "Stage1",
	evolveFrom: { ja: "ケロマツ" },

	attacks: [
		{
			name: { ja: "したでなめる" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564510,
				tcgplayer: 603098,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564510,
				tcgplayer: 603098,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [657],
}

export default card
