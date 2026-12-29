import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カバルドン",
		'zh-tw': "河馬獸"
	},

	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ぶちかます",
			'zh-tw': "頭突"
		},

		damage: 120,
		cost: ["Fighting", "Fighting", "Colorless"]
	}, {
		name: {
			ja: "サンドプレス",
			'zh-tw': "沙之壓制"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、トラッシュする。",
			'zh-tw': "選擇2個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 220,
		cost: ["Fighting", "Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "怒らせると かなり 狂暴。 取りこんだ 砂を 噴き出して 砂嵐を 巻き起こす。" },
	evolveFrom: { ja: "ヒポポタス" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587937,
				tcgplayer: 595793,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [450]
}

export default card