import { Card } from "../../../interfaces"
import Set from "../SVB"

const card: Card = {
	set: Set,

	name: {
		ja: "メリープ",
		'zh-tw': "咩利羊"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "うしろげり",
			'zh-tw': "後踢"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 30,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "綿毛が こすれ 電気が たまる。 かわいいからと 素手で 触ると バチッと 痺れて 痛いのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692806,
				tcgplayer: 588657,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [179]
}

export default card