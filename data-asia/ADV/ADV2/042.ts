import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねらってきりさく" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "相手が「ハブネーク」なら、30ダメージを追加する。" },
		},
		{
			name: { ja: "やつざき" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手が進化ポケモンなら、30ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784416,
				tcgplayer: 613584,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784416,
				tcgplayer: 613584,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [335],
}

export default card
