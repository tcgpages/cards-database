import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "テッポウオ",
		'zh-tw': "鐵炮魚"
	},

	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: {
		ja: "吸盤の ように 変化した 背びれで マンタインに くっつき 食べ残しを わけてもらっている。",
		'zh-tw': "會用變成吸盤狀的背鰭 吸附在巨翅飛魚身上， 吃牠平常吃剩下的東西。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "みずでっぽう",
			'zh-tw': "水槍"
		},

		damage: 10,
		cost: ["Water"]
	}, {
		name: {
			ja: "するどいひれ",
			'zh-tw': "銳利鰭"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587799,
				tcgplayer: 595624,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [223]
}

export default card