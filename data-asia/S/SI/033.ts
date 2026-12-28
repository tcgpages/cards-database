import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ラランテス",
		'zh-tw': "蘭螳花"
	},

	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "リーフドレイン",
			'zh-tw': "綠葉吸取"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		damage: 30,
		cost: ["Grass"]
	}, {
		name: {
			ja: "ソーラーカッター",
			'zh-tw': "日光刀"
		},

		damage: 70,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "舞を 舞うように 敵を 切り裂く。 雅な 姿 から もっとも 艶やかな くさポケモンと 呼ばれる。" },
	evolveFrom: { ja: "カリキリ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587743,
				tcgplayer: 595559,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [754]
}

export default card