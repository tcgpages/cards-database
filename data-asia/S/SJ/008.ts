import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "フォクスライ",
		'zh-tw': "狐大盜"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: {
		ja: "狙った 獲物は こっそり マーキング。 においを 辿って 油断 したころ 盗みに 来るぞ。",
		'zh-tw': "會偷偷在看中的獵物身上留下標記，追蹤目標的氣味， 在對方放鬆警戒時偷盜。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "わるだくみ",
			'zh-tw': "詭計"
		},

		effect: {
			ja: "自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。",
			'zh-tw': "從自己的牌庫任意選擇最多2張卡加入手牌。並且重洗牌庫。"
		},

		cost: ["Darkness"]
	}, {
		name: {
			ja: "するどいキバ",
			'zh-tw': "銳利之牙"
		},

		damage: 70,
		cost: ["Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	evolveFrom: { ja: "クスネ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583221,
				tcgplayer: 594207,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [828]
}

export default card