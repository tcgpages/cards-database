import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "どんな あいてでも きょうりょくな どくばりで しとめてしまう。 たまに しゅうだんで おそってくる。" },
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },

	attacks: [
		{
			name: { ja: "ダブルニードル" },
			damage: "50×",
			cost: ["Grass"],
			effect: { ja: "コインを2回投げ、オモテ×50ダメージ。" },
		},
		{
			name: { ja: "しびれどく" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。コインを1回投げオモテなら、さらにマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669917,
				tcgplayer: 608005,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669917,
				tcgplayer: 608076,
			},
		},
	],
	rarity: "Rare",
	dexId: [15],
}

export default card
