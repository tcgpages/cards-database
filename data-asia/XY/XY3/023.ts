import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ウデッポウ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "大きな ハサミから 圧縮した 水を ピストルのように 撃ち出し 飛んでいる獲物を 撃ち落とす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あわ" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "クラブハンマー" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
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
				cardmarket: 564078,
				tcgplayer: 603448,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564078 },
		},
	],
	rarity: "Common",
	dexId: [692],
}

export default card
