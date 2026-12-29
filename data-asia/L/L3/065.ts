import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "けんきゅうのすえ うみだされた じんこうの ポケモン。きほんてきな どうさしか プログラムされていない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かくばる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "じこさいせい" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個トラッシュし、このポケモンのHPを「40」回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668850,
				tcgplayer: 608441,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668850 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668850 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668850 },
		},
	],
	rarity: "Common",
	dexId: [137],
}

export default card
