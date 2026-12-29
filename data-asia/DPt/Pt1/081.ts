import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ブニャットG" },
	illustrator: "Ryota Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Basic",
	level: 40,

	attacks: [
		{
			name: { ja: "そぎおとす" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手の手札が6枚以上なら、その手札が5枚になるまで、オモテを見ないでカードを選び、トラッシュ。" },
		},
		{
			name: { ja: "ねぶそく" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加し、自分をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678681,
				tcgplayer: 607034,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678681,
				tcgplayer: 607034,
			},
		},
	],
	rarity: "Common",
	dexId: [432],
	suffix: "SP",
}

export default card
