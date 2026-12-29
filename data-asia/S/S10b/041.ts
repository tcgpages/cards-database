import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "アローラ コラッタ",
		'zh-tw': "阿羅拉 小拉達"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 40,
	types: ["Darkness"],

	description: {
		ja: "エサを 求めて 夜な夜な 民家に 忍び込む。 大量 発生が 社会 問題と なっている。",
		'zh-tw': "每天夜裡都會為了尋找食物而潛入人們家中。牠們的大量出現已經成了社會問題。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひっさつまえば",
			'zh-tw': "必殺門牙"
		},

		effect: {
			ja: "コインを1回投げウラなら、このワザは失敗。",
			'zh-tw': "擲1次硬幣若為反面，則這個招式失敗。"
		},

		damage: 50,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576661 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [19]
}

export default card