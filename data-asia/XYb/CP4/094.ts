import { Card } from "../../../interfaces"
import Set from "../CP4"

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
			thirdParty: {
				cardmarket: 562773,
				tcgplayer: 605591,
			},
		},
	],
	rarity: "None",
	dexId: [115],
}

export default card
