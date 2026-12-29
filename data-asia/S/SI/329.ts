import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オニドリル",
		'zh-tw': "大嘴雀"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: {
		ja: "オニドリルの 縄張りで 食べ物を 持って 歩くのは 危険だ。 あっという 間に かっさらわれるぞ。",
		'zh-tw': "在大嘴雀的地盤上帶著食物走動是件危險的事， 食物轉眼間就會被奪走。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ドリルくちばし",
			'zh-tw': "啄鑽"
		},

		damage: 70,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 0,
	regulationMark: "E",
	evolveFrom: { ja: "オニスズメ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588039,
				tcgplayer: 595919,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595920 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [22]
}

export default card