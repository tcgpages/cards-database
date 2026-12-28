import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "なわばりに はいってきた あいてを しゅうだんで こうげき。するどい キバは ボートの そこも かみきる。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "かみきる" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698890,
				tcgplayer: 605895,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698890,
				tcgplayer: 605895,
			},
		},
	],
	rarity: "Common",
	dexId: [318],
}

export default card
