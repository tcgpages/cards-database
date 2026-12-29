import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "シェルダー",
		'zh-tw': "大舌貝"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: {
		ja: "硬い 殻は どんな 攻撃も 跳ねかえす。 開いたときに 中を 攻撃されると 弱い。",
		'zh-tw': "堅硬的殼能反彈任何攻擊。如果在殼張開時被攻擊到內部，就會變得十分脆弱。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ベロではたく",
			'zh-tw': "舌擊"
		},

		damage: 10,
		cost: ["Water"]
	}, {
		name: {
			ja: "スプラッシュ",
			'zh-tw': "飛濺"
		},

		damage: 20,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569430 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [90]
}

export default card