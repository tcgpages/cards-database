import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ブロスターBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "BREAK",
	evolveFrom: { ja: "ブロスター" },

	attacks: [
		{
			name: { ja: "ロックオン" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。次の自分の番、このワザを受けたポケモンが受けるワザのダメージは「+120」される。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562638,
				tcgplayer: 603213,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562638 },
		},
	],
	rarity: "Double rare",
	dexId: [693],
}

export default card
