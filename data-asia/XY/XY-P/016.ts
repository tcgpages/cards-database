import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エリキテル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "砂漠で 生活する。 太陽の 光を 浴びて 発電すれば エサを 食べなくても 平気なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "バチバチ" },
			damage: 30,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601921,
				cardmarket: 552779,
			},
		},
	],
	rarity: "Promo",
	dexId: [694],
}

export default card
