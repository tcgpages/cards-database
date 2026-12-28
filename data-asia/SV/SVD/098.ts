import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "バッフロン",
		'zh-tw': "爆炸頭水牛"
	},

	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: {
		ja: "２０匹程度の 群れで 暮らす。 群れを 裏切った バッフロンは なぜか 頭の 毛が 抜ける。",
		'zh-tw': "會組成約２０隻的群體一起生活。不知為何，背叛了群體的 爆炸頭水牛頭上的毛會脫落。"
	},

	stage: "Basic",

	abilities: [{
		type: "Ability",

		name: {
			ja: "アフロガード",
			'zh-tw': "爆炸頭防守"
		},

		effect: {
			ja: "このポケモンが受けるワザのダメージは「-20」される。",
			'zh-tw': "這隻寶可夢受到招式的傷害「-20」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "ダメージラッシュ",
			'zh-tw': "傷害衝刺"
		},

		effect: {
			ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ追加。",
			'zh-tw': "擲硬幣直到出現反面，增加正面出現的次數×30點傷害。"
		},

		damage: "50+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721156,
				tcgplayer: 588937,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [626]
}

export default card