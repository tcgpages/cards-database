import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ドンメル",
		'zh-tw': "呆火駝"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		ja: "１２００度の マグマを 体内に ためこんでいる。 炎の 技を 使うと コブは 小さく しぼむ。",
		'zh-tw': "體內儲存著１２００度的熔岩。使用火屬性的招式後，駝峰就會縮小。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊"
		},

		damage: 20,
		cost: ["Fire", "Colorless"]
	}, {
		name: {
			ja: "ふみつけ",
			'zh-tw': "踩踏"
		},

		effect: {
			ja: "コインを1回投げオモテなら、50ダメージ追加。",
			'zh-tw': "擲1次硬幣若為正面，則增加50點傷害。"
		},

		damage: "50+",
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576715 },
			languages: ["ja"],
		},
		{
			type: "holo",
			subtype: "peelable-ditto",
			thirdParty: { tcgplayer: 618168 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [322]
}

export default card