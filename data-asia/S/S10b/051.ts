import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ラッキー",
		'zh-tw': "吉利蛋"
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: {
		ja: "タマゴは 栄養満点で 味も 抜群。 高級な 食材として 扱われる。",
		'zh-tw': "牠的蛋不僅營養豐富，而且非常美味。因此被視為是高級的食材。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "おいしいたまご",
			'zh-tw': "美味蛋"
		},

		effect: {
			ja: "自分のベンチポケモンを1匹選び、HPを「30」回復する。",
			'zh-tw': "選擇自己的1隻備戰寶可夢，恢復「30」HP。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ひっぱたく",
			'zh-tw': "重摑"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576677 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [113]
}

export default card