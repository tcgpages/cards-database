import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ハピナス",
		'zh-tw': "幸福蛋"
	},

	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 200,
	types: ["Colorless"],

	description: {
		ja: "弱った ポケモンを 見つけると 自分の タマゴを 分け与え 治るまで 看病を 続ける。",
		'zh-tw': "發現虛弱的寶可夢時就會把自己的蛋分給牠，並且一直照顧對方直到牠痊癒。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "まんたんタマゴ",
			'zh-tw': "全滿蛋"
		},

		effect: {
			ja: "自分のベンチポケモンを1匹選び、HPをすべて回復する。",
			'zh-tw': "選擇自己的1隻備戰寶可夢，將HP全部恢復。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "しねんのずつき",
			'zh-tw': "意念頭錘"
		},

		damage: 100,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "F",
	evolveFrom: { ja: "ラッキー" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576671 },
			languages: ["ja"],
		},
	],
	rarity: "Rare",
	dexId: [242]
}

export default card