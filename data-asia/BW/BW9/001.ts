import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アメタマ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "水面を 滑るように 歩く。 頭の 先から 甘い においを 出して 獲物を 誘う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あまいかおり" },
			cost: ["Grass"],
			effect: { ja: "自分のポケモンを1匹選び、HPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567513,
				tcgplayer: 602776,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567513,
				tcgplayer: 602776,
			},
		},
	],
	rarity: "Common",
	dexId: [283],
}

export default card
