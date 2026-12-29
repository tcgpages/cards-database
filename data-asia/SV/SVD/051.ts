import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "クチート",
		'zh-tw': "大嘴娃"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: {
		ja: "鋼の ツノが 変形して できた 大きな アゴで 相手に がぶりと 噛みつくのだ。",
		'zh-tw': "大嘴娃能用自己那由鋼角變化而成的巨大顎部 將對手一口緊緊咬住。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "いたずらクランチ",
			'zh-tw': "惡作劇嚼碎"
		},

		effect: {
			ja: "このポケモンについている超エネルギーの数×30ダメージ。",
			'zh-tw': "造成這隻寶可夢身上附加的【超】能量的數量×30點傷害。"
		},

		damage: "30×",
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721070,
				tcgplayer: 588891,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [303]
}

export default card