import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "パフュートン",
		'zh-tw': "飄香豚"
	},

	illustrator: "Pani Kobayashi",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: {
		ja: "きめ細かく 艶やかな 肌が 自慢。 尻尾の 先端から 凝縮した 香りを 放つ。",
		'zh-tw': "以自己細緻透亮的肌膚為傲。會從尾巴的前端 釋放出凝縮的香氣。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "フラフラパフューム",
			'zh-tw': "搖晃芬香"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		damage: 30,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "めりこみキック",
			'zh-tw': "陷入踢"
		},

		effect: {
			ja: "コインを1回投げウラなら、このポケモンにも60ダメージ。",
			'zh-tw': "擲1次硬幣若為反面，則這隻寶可夢也受到60點傷害。"
		},

		damage: 160,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "グルトン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721161,
				tcgplayer: 588939,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [916]
}

export default card