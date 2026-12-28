import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ウデッポウ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "大きな ハサミから 圧縮した 水を ピストルのように 撃ち出し 飛んでいる 獲物を 撃ち落とす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564568,
				tcgplayer: 606188,
			},
		},
	],
	rarity: "None",
	dexId: [692],
}

export default card
