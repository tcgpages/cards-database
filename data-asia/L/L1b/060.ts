import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "リングマ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "どんな においも かぎわける。 じめんふかくに うまっている たべものも のこらず みつけだす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメグマ" },

	attacks: [
		{
			name: { ja: "がちんこ" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "クロスチョップ" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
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
				cardmarket: 670053,
				tcgplayer: 608295,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670053,
				tcgplayer: 608366,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [217],
}

export default card
