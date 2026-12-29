import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },

	attacks: [
		{
			name: { ja: "にらんでかみつく" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ダークチャージ" },
			damage: 50,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分にダメージカウンターを1個のせる。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765733,
				tcgplayer: 609297,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765733 },
		},
	],
	rarity: "Uncommon",
	dexId: [319],
}

export default card
