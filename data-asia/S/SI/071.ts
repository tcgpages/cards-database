import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ラビフット",
		'zh-tw': "騰蹴小將"
	},

	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: {
		ja: "手を 使わずに 木の 枝から 木の実を 摘み取り リフティング。 足技を 磨く 練習。",
		'zh-tw': "會用腳把樹果從樹木上 踢落，用來練習挑球， 藉此鍛鍊自己的腳法。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ボレーキック",
			'zh-tw': "截擊踢"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 60,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ヒバニー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587781,
				tcgplayer: 595603,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [814]
}

export default card