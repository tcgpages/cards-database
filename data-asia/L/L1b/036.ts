import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "クロバット" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "あしにも ハネが はったつしたので こうそくで とべるように なったが とまって やすむのは へたになった。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴルバット" },

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ハリケーンウイング" },
			damage: "30×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670029,
				tcgplayer: 608271,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670029,
				tcgplayer: 608342,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [169],
}

export default card
