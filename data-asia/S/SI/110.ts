import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カチコール",
		'zh-tw': "冰寶"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "かいてんアタック",
			'zh-tw': "迴轉攻擊"
		},

		damage: 20,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "極寒の 地域に 生息する。 クレベースの 背中と 自分の 足を 凍りつかせて 固定する。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587820,
				tcgplayer: 595651,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [712]
}

export default card