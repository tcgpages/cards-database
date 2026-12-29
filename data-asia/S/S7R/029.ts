import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "プラスル",
		'zh-tw': "正電拍拍"
	},

	illustrator: "Megumi Higuchi",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: {
		ja: "電柱から 電気を 吸い取る。 体に ためた 電気を ショートさせて 音を 出す。",
		'zh-tw': "能從電線桿上吸取電力。會透過讓體內儲存的電流短路來發出聲音。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ツインズスパーク",
			'zh-tw': "雙電光"
		},

		effect: {
			ja: "前の自分の番、自分の「マイナン」がワザを使っていたなら、100ダメージ追加。",
			'zh-tw': "在上個自己的回合，若自己的「負電拍拍」使用了招式，則增加100點傷害。"
		},

		damage: "20+",
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569441 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [311]
}

export default card