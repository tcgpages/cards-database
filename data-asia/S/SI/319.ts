import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オノノクス",
		'zh-tw': "雙斧戰龍"
	},

	illustrator: "Uta",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "きりさく",
			'zh-tw': "劈開"
		},

		damage: 60,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ワイルドアックス",
			'zh-tw': "瘋狂斧"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 160,
		cost: ["Fighting", "Metal"]
	}],

	retreat: 2,
	regulationMark: "F",
	description: { ja: "頑丈な 大キバが 自慢。 強度を 保つため 土を 舐めて ミネラルを 補給する。" },
	evolveFrom: { ja: "オノンド" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588029,
				tcgplayer: 595907,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595908 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [612]
}

export default card