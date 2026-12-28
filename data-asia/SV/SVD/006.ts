import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "モクロー",
		'zh-tw': "木木梟"
	},

	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: {
		ja: "狭くて 暗い場所が 落ち着く。 トレーナーの ふところや バッグを 巣の 代わりに することも あるぞ。",
		'zh-tw': "在狹窄陰暗的地方才會感到安穩。有時也會用訓練家的懷抱 或是包包代替巢穴。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "するどいはね",
			'zh-tw': "銳利羽"
		},

		damage: 20,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721014,
				tcgplayer: 588887,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [722]
}

export default card