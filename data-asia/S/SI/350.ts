import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ムーランドV",
		'zh-tw': "長毛狗V"
	},

	illustrator: "MUGENUP",
	category: "Pokemon",
	hp: 210,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "おかわりファング",
			'zh-tw': "再續獠牙"
		},

		effect: {
			ja: "このワザのダメージで、相手のたねポケモンがきぜつしたなら、サイドを1枚多くとる。",
			'zh-tw': "若這個招式的傷害將對手的【基礎】寶可夢【氣絕】，則多獲得1張獎賞卡。"
		},

		damage: 40,
		cost: ["Colorless", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ワイルドタックル",
			'zh-tw': "狂野衝撞"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 200,
		cost: ["Colorless", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588060,
				tcgplayer: 595947,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [508]
}

export default card