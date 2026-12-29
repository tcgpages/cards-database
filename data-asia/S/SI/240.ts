import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "セキタンザン",
		'zh-tw': "巨炭山"
	},

	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "せきたんほう",
			'zh-tw': "煤炭炮"
		},

		effect: {
			ja: "このポケモンについているエネルギーの数ぶんコインを投げ、オモテの数×90ダメージ。",
			'zh-tw': "擲與這隻寶可夢身上附加的能量的數量相同次數的硬幣，造成正面出現的次數×90點傷害。"
		},

		damage: "90×",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ワイルドタックル",
			'zh-tw': "狂野衝撞"
		},

		effect: {
			ja: "このポケモンにも50ダメージ。",
			'zh-tw': "這隻寶可夢也受到50點傷害。"
		},

		damage: 200,
		cost: ["Fighting", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "戦いになると 石炭の 山が 真っ赤に 燃え上がり 火の粉を まき散らして 周囲を 焦がす。" },
	evolveFrom: { ja: "トロッゴン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587950,
				tcgplayer: 595807,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595808 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [839]
}

export default card