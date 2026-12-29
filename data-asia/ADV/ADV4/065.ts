import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ハガネール" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "イワーク" },

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "10+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加する。" },
		},
		{
			name: { ja: "スピンテール" },
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784267,
				tcgplayer: 612850,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784267,
				tcgplayer: 612850,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [208],
}

export default card
