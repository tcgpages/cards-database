import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ゲコガシラ",
		'zh-tw': "呱頭蛙"
	},

	illustrator: "Tonji Matsuno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: {
		ja: "身軽さは だれにも 負けない。 ６００メートルを 超える タワーの 天辺まで １分で 登りきる。",
		'zh-tw': "靈巧的動作不會輸給任何人。只需１分鐘就能登上 超過６００公尺高的塔頂。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ひるがえす",
			'zh-tw': "狡兔三窟"
		},

		effect: {
			ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "若希望，將這隻寶可夢與備戰寶可夢互換。"
		},

		damage: 40,
		cost: ["Water", "Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "ケロマツ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721040,
				tcgplayer: 588905,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [657]
}

export default card