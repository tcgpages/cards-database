import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ニャース" },
	illustrator: "Whisker",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "きらきら 光るモノが 大好き。 とくに コインが お気に入りで 拾っては どこかに 隠している。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ネコにこばん" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735234 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [52],
}

export default card
