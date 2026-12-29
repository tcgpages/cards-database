import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ひとや ポケモンを せなかに のせて うみを わたることが だいすき。 ひとの ことばを りかいできる。" },
	stage: "Basic",
	level: 41,

	attacks: [
		{
			name: { ja: "おしつぶす" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "自分のエネルギー×10ダメージ。" },
		},
		{
			name: { ja: "れいとうビーム" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678472 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678472,
				tcgplayer: 609054,
			},
		},
	],
	rarity: "None",
	dexId: [131],
}

export default card
