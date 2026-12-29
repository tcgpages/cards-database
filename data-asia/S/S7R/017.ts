import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "マルヤクデ",
		'zh-tw': "焚焰蚣"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "攻撃的な 性質。 焼けた 体も 危険だが 大きな キバも 鋭いぞ。",
		'zh-tw': "性情極具攻擊性。危險的不只是牠燒燙的身體，大大的獠牙也銳利無比。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "とぐろをまく",
			'zh-tw': "盤蜷"
		},

		effect: {
			ja: "次の自分の番、このポケモンが使うワザの、相手のバトルポケモンへのダメージは「＋90」される。",
			'zh-tw': "在下個自己的回合，這隻寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害「+90」點。"
		},

		damage: 30,
		cost: ["Fire", "Colorless"]
	}, {
		name: {
			ja: "バーニングトレイン",
			'zh-tw': "燃燒列車"
		},

		damage: 120,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ヤクデ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569429 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [851]
}

export default card