import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "パウワウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "水色の 体毛に 覆われた 皮膚は ぶあつくて 丈夫。 零下４０℃ でも 活動できる。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "なきごえ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562482,
				tcgplayer: 606159,
			},
		},
	],
	rarity: "Common",
	dexId: [86],
}

export default card
