import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "トロッゴン",
		'zh-tw': "大炭車"
	},

	illustrator: "Uta",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊"
		},

		damage: 50,
		cost: ["Colorless", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "ワイルドタックル",
			'zh-tw': "狂野衝撞"
		},

		effect: {
			ja: "このポケモンにも10ダメージ。",
			'zh-tw': "這隻寶可夢也受到10點傷害。"
		},

		damage: 100,
		cost: ["Fighting", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "脚を 高速で 回転させて 時速３０キロで 走る。 摂氏 １０００度の 炎を 噴き出す。" },
	evolveFrom: { ja: "タンドン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587949,
				tcgplayer: 595806,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [838]
}

export default card