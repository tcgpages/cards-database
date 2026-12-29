import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ゼニガメ",
		'zh-tw': "傑尼龜"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: {
		ja: "長い 首を 甲羅のなかに 引っこめるとき 勢いよく 水鉄砲を 発射する。",
		'zh-tw': "當牠把長長的脖子縮回殼裡時，會順勢發射力道強勁的水槍。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "みずでっぽう",
			'zh-tw': "水槍"
		},

		damage: 20,
		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576739 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [7]
}

export default card