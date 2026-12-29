import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ビブラーバ",
		'zh-tw': "超音波幼蟲"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "するどいはね",
			'zh-tw': "銳利羽"
		},

		damage: 30,
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "２枚の ハネを 高速で 振動させて だす 超音波は 激しい 頭痛を ひきおこす。" },
	evolveFrom: { ja: "ナックラー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587933,
				tcgplayer: 595789,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [329]
}

export default card