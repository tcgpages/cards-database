import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },
	level: 38,

	attacks: [
		{
			name: { ja: "でんじは" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "はかいでんぱ" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690533,
				tcgplayer: 609070,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690533,
				tcgplayer: 609070,
			},
		},
	],
	rarity: "None",
	dexId: [82],
}

export default card
