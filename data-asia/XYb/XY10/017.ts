import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "オムスターBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],
	stage: "BREAK",
	evolveFrom: { ja: "オムスター" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あぶないしょくしゅ" },
			effect: { ja: "相手のベンチの「ポケモンEX」を1匹選び、バトルポケモンと入れ替える。この特性は、自分の番に1回使える。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562959,
				tcgplayer: 602901,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562959 },
		},
	],
	rarity: "Double rare",
	dexId: [139],
}

export default card
