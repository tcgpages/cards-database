import { Card } from "../../../interfaces"
import Set from "../BKc"

const card: Card = {
	set: Set,
	name: { ja: "テッシード" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "危険を 察知すると トゲを いっせいに 発射して 反撃。 その すきに 転がって 逃げる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 20,
			cost: ["Metal", "Metal"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605005,
				cardmarket: 569832,
			},
		},
	],
	rarity: "None",
	dexId: [597],
}

export default card
