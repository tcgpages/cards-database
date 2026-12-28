import { Card } from "../../../interfaces"
import Set from "../SVEM"

const card: Card = {
	set: Set,

	name: {
		ja: "ナッシー",
		'zh-tw': "椰蛋樹"
	},

	illustrator: "Yoriyuki Ikegami",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: {
		ja: "３つの 頭が 一丸となって 撃つ サイコパワーは 強力。 空が 曇ると 動きが 鈍る。",
		'zh-tw': "３顆頭團結一致發出的精神力量威力強大。天氣 變陰時動作就會變得遲緩。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "さいみんはどう",
			'zh-tw': "催眠波動"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		damage: 30,
		cost: ["Psychic", "Colorless"]
	}, {
		name: {
			ja: "サイキックループ",
			'zh-tw': "超能閉環"
		},

		effect: {
			ja: "このポケモンについているエネルギーを2個選び、手札にもどす。",
			'zh-tw': "選擇2個這隻寶可夢身上附加的能量，放回手牌。"
		},

		damage: 160,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "タマタマ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734220,
				tcgplayer: 589000,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [103]
}

export default card