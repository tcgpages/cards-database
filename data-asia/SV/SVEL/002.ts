import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "ブーバーン",
		'zh-tw': "鴨嘴炎獸"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: {
		ja: "火山の 火口で 暮らすうちに マグマだまりに 似た 器官を 持つ 火山のような 体に なった。",
		'zh-tw': "長久棲息在火山口，使得牠的身體變得像是一座火山， 甚至擁有類似岩漿庫的器官。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ほのお",
			'zh-tw': "火焰"
		},

		damage: 40,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ボルカニックヒート",
			'zh-tw': "火山高溫"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 170,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "G",
	evolveFrom: { ja: "ブーバー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734197,
				tcgplayer: 588979,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [467]
}

export default card