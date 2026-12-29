import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ハハコモリ",
		'zh-tw': "保母蟲"
	},

	illustrator: "kodama",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: {
		ja: "落ち葉が 発酵する 熱で タマゴを 温める。 クルミルに 葉っぱで おくるみを 作る。",
		'zh-tw': "用落葉發酵時產生的熱來幫蛋保溫。會以葉子為蟲寶包做襁褓。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "いやしのわ",
			'zh-tw': "治癒之環"
		},

		effect: {
			ja: "自分のベンチポケモン全員のHPを、すべて回復する。その後、このポケモンと、ついているすべてのカードを、自分の山札にもどして切る。",
			'zh-tw': "將自己的所有備戰寶可夢的HP全部恢復。然後，將這隻寶可夢與附加的卡，全部放回自己的牌庫並重洗。"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "はっぱカッター",
			'zh-tw': "飛葉快刀"
		},

		damage: 120,
		cost: ["Grass", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "クルマユ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570469 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [542]
}

export default card