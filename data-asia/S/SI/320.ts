import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キュレム",
		'zh-tw': "酋雷姆"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "きょくげんれいとう",
			'zh-tw': "極限冰凍"
		},

		effect: {
			ja: "自分の場のポケモンについている水エネルギーを好きなだけトラッシュし、その枚数×60ダメージ。",
			'zh-tw': "將自己的場上寶可夢身上附加的任意數量的【水】能量卡丟棄，造成其張數×60點傷害。"
		},

		damage: "60×",
		cost: ["Water", "Water", "Metal"]
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "強力な 冷凍エネルギーを 体内で 作り出すが 漏れ出した 冷気で 体が 凍っている。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588030,
				tcgplayer: 595909,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [646]
}

export default card