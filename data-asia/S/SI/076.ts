import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "コダック",
		'zh-tw': "可達鴨"
	},

	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "みずかけ",
			'zh-tw': "潑水"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "頭痛が 発生している 間 脳細胞が 普段の １０倍 活動 していることが わかった。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587786,
				tcgplayer: 595608,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595609 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [54]
}

export default card