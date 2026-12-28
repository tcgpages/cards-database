import { Card } from "../../../interfaces"
import Set from "../SVC"

const card: Card = {
	set: Set,

	name: {
		ja: "ピカチュウex",
		'zh-tw': "皮卡丘ex"
	},

	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 190,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [{
		name: {
			ja: "ピカパンチ",
			'zh-tw': "皮卡拳"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ダイナミックボルト",
			'zh-tw': "極限伏特"
		},

		effect: {
			ja: "コインを1回投げウラなら、このポケモンについているエネルギーを、すべてトラッシュする。",
			'zh-tw': "擲1次硬幣若為反面，則將這隻寶可夢身上附加的能量全部丟棄。"
		},

		damage: 220,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "G",
	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 702901 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [25]
}

export default card