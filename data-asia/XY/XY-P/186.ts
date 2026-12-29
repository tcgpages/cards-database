import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガクチートEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Fairy"],
	stage: "MEGA",
	evolveFrom: { ja: "クチートEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ツイングラップル" },
			damage: 130,
			cost: ["Fairy", "Fairy", "Fairy"],
			effect: { ja: "コインを2回投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602090,
				cardmarket: 553638,
			},
		},
	],
	rarity: "Promo",
	dexId: [303],
}

export default card
