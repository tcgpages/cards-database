import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "キュウコンBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],
	stage: "BREAK",
	evolveFrom: { ja: "キュウコン" },

	attacks: [
		{
			name: { ja: "ばくえんだま" },
			damage: "10+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュし、トラッシュした枚数×60ダメージを追加。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562472,
				tcgplayer: 606137,
			},
		},
	],
	rarity: "Double rare",
	dexId: [38],
}

export default card
