import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ママンボウ",
		'zh-tw': "保母曼波"
	},

	illustrator: "Shinji Kanda",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "傷ついたり 弱った ポケモンを ヒレで 優しく 抱えながら 特殊な 粘膜で 治すのだ。",
		'zh-tw': "會用魚鰭溫柔地抱住受傷或是虛弱的寶可夢， 並用特殊的黏膜加以治療。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "なみのり",
			'zh-tw': "衝浪"
		},

		damage: 30,
		cost: ["Water", "Colorless"]
	}, {
		name: {
			ja: "アクアスラッシュ",
			'zh-tw': "水流斬"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 120,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 721038 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [594]
}

export default card