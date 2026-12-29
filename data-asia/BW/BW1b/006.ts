import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "チュリネ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "水分と 栄養の 豊富な 土を 好むので チュリネの 住む 土地は 作物の 育ちが 良い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マジカルリーフ" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加し、このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569905,
				tcgplayer: 600871,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569905,
				tcgplayer: 600871,
			},
		},
	],
	rarity: "Common",
	dexId: [548],
}

export default card
