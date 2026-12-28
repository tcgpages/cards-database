import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "メガリザードンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Dragon"],
	stage: "MEGA",
	evolveFrom: { ja: "リザードンEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ワイルドブレイズ" },
			damage: 300,
			cost: ["Fire", "Fire", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から5枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564358,
				tcgplayer: 603335,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564358 },
		},
	],
	rarity: "Double rare",
	dexId: [6],
}

export default card
