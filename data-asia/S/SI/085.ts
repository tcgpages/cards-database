import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヒトデマン",
		'zh-tw': "海星星"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: {
		ja: "夏の終わりの 浜辺に 行くと 規則的な リズムで 光る ヒトデマンの 群れが 見られるよ。",
		'zh-tw': "在夏天快結束時到海邊，就能看見成群的海星星 有規律地一閃一閃發光。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ダブルスピン",
			'zh-tw': "雙重旋轉"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×10ダメージ。",
			'zh-tw': "擲2次硬幣，造成正面出現的次數×10點傷害。"
		},

		damage: "10×",
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587795,
				tcgplayer: 595619,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595620 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [120]
}

export default card