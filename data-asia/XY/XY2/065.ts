import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "メガガルーラEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Colorless"],
	stage: "MEGA",
	evolveFrom: { ja: "ガルーラEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ガンガンパンチ" },
			damage: "100+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564368,
				tcgplayer: 603362,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564368 },
		},
	],
	rarity: "Double rare",
	dexId: [115],
}

export default card
