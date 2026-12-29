import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "イトマル",
		'zh-tw': "圓絲蛛"
	},

	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: {
		ja: "キバの 毒は さほど 強くないが 巣に かかって 動けない 獲物を 弱らせるには 充分。",
		'zh-tw': "牙齒的毒性並不強烈，但用來削弱那些掛在蛛網上 無法動彈的獵物是綽綽有餘。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶらさがる",
			'zh-tw': "垂吊"
		},

		damage: 10,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "チクチクさす",
			'zh-tw': "刺刺痛痛"
		},

		damage: 20,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583211,
				tcgplayer: 594205,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [167]
}

export default card