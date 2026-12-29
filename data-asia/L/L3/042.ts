import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "いつも パワフル。 たいりょくが ありあまっているので ひまつぶしに いわをもちあげ さらに つよくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワンツーパンチ" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "マッハストレート" },
			damage: 50,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668827,
				tcgplayer: 608418,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668827 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668827 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668827 },
		},
	],
	rarity: "Common",
	dexId: [66],
}

export default card
