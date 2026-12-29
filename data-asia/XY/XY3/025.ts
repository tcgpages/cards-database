import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "アマルス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "１億年前から 氷漬けに なっていた 体の 一部から 復活した 古代の ポケモン。" },
	stage: "RESTORED",
	evolveFrom: { ja: "ヒレの化石" },

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564080,
				tcgplayer: 603440,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564080 },
		},
	],
	rarity: "Common",
	dexId: [698],
}

export default card
