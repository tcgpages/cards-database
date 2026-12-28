import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "kantaro",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "危なくなると 甲羅に 手足を 引っこめて 身を 守りながら 口から 水を 吹き出している。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "からにこもる" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "ロケットずつき" },
			damage: 20,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744977,
				tcgplayer: 589058,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [7],
}

export default card
