import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ペロリーム" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "わずかな においでも かぎわける 敏感な きゅうかくを 活かして パティシエの 手伝いを している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ペロッパフ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "テイスティング" },
			effect: { ja: "自分の山札を1枚引く。このポケモンがバトル場にいるなら、さらに1枚引く。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひかりのはどう" },
			damage: 60,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは相手のポケモンが使うワザの効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564020,
				tcgplayer: 603623,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564020,
				tcgplayer: 603623,
			},
		},
	],
	rarity: "Rare",
	dexId: [685],
}

export default card
