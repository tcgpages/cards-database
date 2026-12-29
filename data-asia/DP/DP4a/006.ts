import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "りょううでの カマによる こうげきを ふせぐことは ふかのうに ちかい。 その うごきは まるで ニンジャだ。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "れんぞくぎり" },
			damage: "10+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを3回投げる。オモテが1回なら、10ダメージを追加。オモテが2回なら、20ダメージを追加。すべてオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698666,
				tcgplayer: 606790,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698666 },
		},
	],
	rarity: "Common",
	dexId: [123],
}

export default card
